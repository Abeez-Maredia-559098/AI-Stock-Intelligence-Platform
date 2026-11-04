import ForecastHistory from "./ForecastHistory";
import {waitForTraining} from "./trainingJob";
import {loadStockDirectory} from "./stockDirectoryLoader";
import {StockIdentity} from "./StockIdentity";
import {FORECAST_PERIODS, periodSessions} from "./forecastPeriods";
import HorizonBacktestStatus from "./HorizonBacktestStatus";
import type {Period} from "./forecastPeriods";
import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CircleAlert,
  Info,
  LoaderCircle,
  Moon,
  Search,
  Sun,
  Bookmark,
  FolderOpen,
  House,
  TriangleAlert,
} from "lucide-react";
import { createRequestGate } from "./requestGate";
import "./App.css";
import { UserButton } from "@clerk/react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse as responseData, stockSearchError } from "./stockResponse";
import { resolveStock, stockMatches } from "./stockSearch";
import type { Stock } from "./stockSearch";
import HistoricalRisk from "./HistoricalRisk";
import ResearchSidebar from "./ResearchSidebar";
import MyPredictions from "./MyPredictions";
import PortfolioPage from "./PortfolioPage";
import {appPageUrl, readAppPage} from "./pageNavigation";
import type {AppPage} from "./pageNavigation";
import AnalysisTeamPanel from "./AnalysisTeamPanel";
import LoadingEstimate from "./LoadingEstimate";
import {measureSearchStep} from "./searchTiming";
import {confirmedHybridForecast} from "./hybridReceipt";

type ModelType = "hist_gradient_boosting" | "ridge" | "hybrid";
const MODEL_LABELS: Record<ModelType, string> = {
  hist_gradient_boosting: "Gradient Boosting",
  ridge: "Ridge regression",
  hybrid: "Hybrid (experimental)",
};
const PERIOD_LABELS = Object.fromEntries(FORECAST_PERIODS.map(period => [period.key, period.label])) as Record<Period, string>;

type TradingResults = {
  trades: number;
  wins: number;
  losses: number;
  win_rate: number | null;
  cumulative_return: number;
};

type StockResults = {
  saveForecast?: string | null;
  processingSeconds?: number;
  ticker: string;
  tickers: string[];
  modelType: ModelType;
  targetKey: Period;
  companyName?: string;
  liveHistory?: {saveStatus?: string; nextRecordingAt?: string | null; nextRecordingBefore?: string | null; saved?: boolean; created?: boolean; recordId?: string; message: string; rows: unknown[]};
  modelReady: boolean;
  artifactIntegrity?: "verified" | "legacy_unverified";
  quote: { close: number; dailyChange: number | null; date: string };
  history: { date: string; close: number }[];
  forecast: { as_of: string; predicted_return: number; hybrid?: {ridgeWeight: number; feedbackSamples: number} } | null;
  forecastError?: string | null;
  forecastNeedsRetraining?: boolean;
  metrics?: {
    evaluation_note?: string;
    development_walk_forward?: {
      trading?: TradingResults;
      mean_absolute_return_error?: number;
      zero_return_baseline_mean_absolute_return_error?: number;
      validation_folds?: { validation_start: string; validation_end: string }[];
    };
  } | null;
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
const percent = (value: number | null | undefined, signed = false) =>
  value == null || !Number.isFinite(value)
    ? "—"
    : `${signed && value > 0 ? "+" : ""}${(value * 100).toFixed(2)}%`;
const date = (value?: string) =>
  value
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(`${value.slice(0, 10)}T12:00:00`))
    : "Not available";

function App({userId}: {userId: string}) {
  const performanceInfoId = useId();
  const hybridInfoId = useId();
  const [riskOpen, setRiskOpen] = useState(false);
  const [pageView, setPageView] = useState<AppPage>(() => readAppPage(window.location.href));
  function navigatePage(page: AppPage) {
    window.history.pushState(null, "", appPageUrl(window.location.href, page));
    setRiskOpen(false);
    setPageView(page);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const navigate = () => {setPageView(readAppPage(window.location.href)); setRiskOpen(false);};
    window.addEventListener("hashchange", navigate);
    window.addEventListener("popstate", navigate);
    return () => {window.removeEventListener("hashchange", navigate); window.removeEventListener("popstate", navigate);};
  }, []);
  const apiFetch = useAuthenticatedFetch();
  const modelStorageKey = `northstar-model:${userId}`;
  const periodStorageKey = `northstar-target:${userId}`;
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      return localStorage.getItem("northstar-theme") === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#000000" : "#f4f6ef");
    try {
      localStorage.setItem("northstar-theme", theme);
    } catch {
      /* Keep the toggle usable when browser storage is unavailable. */
    }
  }, [theme]);

  useEffect(() => {
    const syncTheme = (event: StorageEvent) => {
      if (event.key === "northstar-theme")
        setTheme(event.newValue === "dark" ? "dark" : "light");
    };
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  const [modelType, setModelType] = useState<ModelType>(() => {
    try {
      const saved = localStorage.getItem(modelStorageKey);
      return saved === "ridge" || saved === "hybrid" ? saved : "hist_gradient_boosting";
    } catch {
      return "hist_gradient_boosting";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(modelStorageKey, modelType);
    } catch {
      /* The in-memory selection remains usable. */
    }
  }, [modelType, modelStorageKey]);

  const [period, setPeriod] = useState<Period>(() => {
    try { const saved = localStorage.getItem(periodStorageKey); return FORECAST_PERIODS.find(period => period.key === saved)?.key ?? "open_to_close"; }
    catch { return "open_to_close"; }
  });
  useEffect(() => {
    try { localStorage.setItem(periodStorageKey, period); }
    catch { /* The in-memory selection remains usable. */ }
  }, [period, periodStorageKey]);

  const [query, setQuery] = useState("");
  const recentSearchesKey = `northstar-recent-searches:${userId}`;
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(recentSearchesKey) ?? "[]");
      return Array.isArray(saved) ? [...new Set(saved.filter((ticker): ticker is string => typeof ticker === "string" && /^[A-Z0-9.^-]{1,15}$/.test(ticker)))].slice(0, 5) : [];
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem(recentSearchesKey, JSON.stringify(recentSearches)); }
    catch { /* Recent searches remain available in memory. */ }
  }, [recentSearches, recentSearchesKey]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [result, setResult] = useState<StockResults | null>(null);
  const [activeTab, setActiveTab] = useState<"forecast" | "risk" | "team">("forecast");
  const [riskVisited, setRiskVisited] = useState(false);
  const [predictionsRefresh, setPredictionsRefresh] = useState(0);
  const [saveConfirmationVisible, setSaveConfirmationVisible] = useState(true);
  useEffect(() => {
    if (!result?.liveHistory?.saved || !result.liveHistory.recordId) return;
    const timer = window.setTimeout(() => setSaveConfirmationVisible(false), 5000);
    return () => window.clearTimeout(timer);
  }, [result?.liveHistory]);
  function selectTab(tab: "forecast" | "risk" | "team") {
    setActiveTab(tab);
    if (tab === "risk") setRiskVisited(true);
  }
  const [stocks, setStocks] = useState<Stock[]>([]);
  const matchingStocks = query.trim() ? stockMatches(query, stocks) : stocks;
  const suggestions = matchingStocks.slice(0, 40);
  const [choices, setChoices] = useState<Stock[]>([]);
  const directoryRef = useRef<Promise<Stock[]> | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    directoryRef.current = loadStockDirectory(apiFetch, controller.signal).then((payload: {stocks: Stock[]}) => {
      if (!controller.signal.aborted) setStocks(payload.stocks);
      return payload.stocks;
    }).catch(() => []);
    return () => controller.abort();
  }, [apiFetch]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [loadingStep, setLoadingStep] = useState({key: "find", seconds: 5});
  const [error, setError] = useState("");
  const gateRef = useRef(createRequestGate());
  const controllerRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const gate = gateRef.current;
    return () => {
      gate.select("");
      controllerRef.current?.abort();
    };
  }, []);

  async function search(symbol: string, selectedModel: ModelType = modelType, selectedPeriod: Period = period) {
    if (!symbol.trim()) { inputRef.current?.focus(); return; }
    const processingStarted = performance.now();
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const selection = `${symbol.trim().toUpperCase()}:${selectedModel}:${selectedPeriod}`;
    gateRef.current.select(selection);
    const isCurrent = gateRef.current.begin(selection)!;
    let ticker = symbol.trim().toUpperCase();
    let stage = "find the stock";
    setQuery(symbol);
    setResult(null);
    setActiveTab("forecast");
    setRiskVisited(false);
    setSaveConfirmationVisible(true);
    setChoices([]);
    setError("");
    setBusy(true);
    setLoadingStep({key: "find", seconds: 5});
    setStatus("Finding your stock...");
    const load = async (): Promise<StockResults> => measureSearchStep(`results:${selectedModel}:${selectedPeriod}`, async () => {
      const response = await apiFetch(`/api/state?ticker=${encodeURIComponent(ticker)}&model_type=${selectedModel}&target_key=${selectedPeriod}`, {signal: controller.signal});
      const payload = await responseData(response) as StockResults;
      if (payload.ticker !== ticker || payload.modelType !== selectedModel || payload.targetKey !== selectedPeriod)
        throw new Error("The results did not match your search. Please try again.");
      return payload;
    });
    try {
      const explicitTicker = /^[A-Z][A-Z0-9.-]{0,14}$/.test(symbol.trim());
      const directory = stocks.length ? stocks : explicitTicker ? [] : await directoryRef.current ?? [];
      if (!isCurrent()) return;
      const matches = resolveStock(symbol, directory);
      if (matches.length !== 1) {
        setChoices(matches);
        setError(matches.length ? "Several stocks match that name. Choose one below, or refine your search." : "No matching company found. Try a company name or stock symbol.");
        return;
      }
      ticker = matches[0].ticker;
      setRecentSearches(previous => [ticker, ...previous.filter(item => item !== ticker)].slice(0, 5));
      const companyName = matches[0].name;
      setQuery(ticker);
      stage = "refresh market prices";
      setLoadingStep({key: "prices", seconds: 30});
      setStatus(`Fetching the latest completed prices for ${ticker}...`);
      const refreshed = await measureSearchStep("prices", async () => responseData(await apiFetch("/api/prices/refresh", {
        method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({ticker}), signal: controller.signal,
      })));
      if (!isCurrent()) return;
      stage = "load results";
      setLoadingStep({key: `results:${selectedModel}:${selectedPeriod}`, seconds: 20});
      setStatus(`Generating ${ticker} results using prices through ${date(refreshed.asOf)}...`);
      let payload = await load();
      if (!isCurrent()) return;
      if (payload.forecastNeedsRetraining || !payload.metrics?.development_walk_forward || (!payload.modelReady && !payload.forecastError)) {
        stage = "train the model";
        setLoadingStep({key: `train:${selectedModel}:${selectedPeriod}`, seconds: 180});
        setStatus(`Preparing ${ticker} with ${MODEL_LABELS[selectedModel]} (${PERIOD_LABELS[selectedPeriod]}). This may take a few minutes...`);
        await measureSearchStep(`train:${selectedModel}:${selectedPeriod}`, () => waitForTraining(apiFetch,
          {ticker, model_type: selectedModel, target_key: selectedPeriod},
          {signal: controller.signal, onProgress: job => {if (isCurrent()) setStatus(job.status === "queued" ? `${ticker} is queued for training. Keep this page open to follow progress.` : `Training ${ticker} on the server · ${Math.round(job.elapsedSeconds ?? 0)}s elapsed. Your phone is checking progress.`);}}));
        if (!isCurrent()) return;
        stage = "load results";
        setLoadingStep({key: `results:${selectedModel}:${selectedPeriod}`, seconds: 20});
        setStatus(`Finishing ${ticker} results...`);
        payload = await load();
        if (!payload.metrics?.development_walk_forward) throw new Error("Results could not be prepared. Please try again.");
      }
      if (!isCurrent()) return;
      if (payload.forecast && payload.forecast.as_of !== (refreshed.inputAsOf ?? refreshed.asOf))
        throw new Error("The model could not use the latest completed prices. Please try again shortly.");
      setResult({...payload, companyName});
      setBusy(false);
      setStatus("");
      try {
        const liveHistory = await responseData(await apiFetch("/api/predictions", {
          method: "POST", headers: {"Content-Type": "application/json"},
          body: JSON.stringify({ticker, model_type: selectedModel, target_key: selectedPeriod, save_forecast: payload.saveForecast}), signal: controller.signal,
        }));
        if (selectedModel === "hybrid" && liveHistory.saved) {
          const confirmed = confirmedHybridForecast(liveHistory, ticker, selectedPeriod);
          if (confirmed.as_of !== payload.forecast?.as_of) {
            payload = await load();
            if (!isCurrent()) return;
            if (confirmed.as_of !== payload.forecast?.as_of)
              throw new Error("The saved forecast uses a different market session. Search again to load current results.");
          }
          payload = {...payload, forecast: confirmed};
        }
        if (isCurrent()) {
          setResult({...payload, companyName, liveHistory,
            processingSeconds: liveHistory.saved && liveHistory.recordId ? (performance.now() - processingStarted) / 1000 : undefined});
          if (liveHistory.saved) setPredictionsRefresh(value => value + 1);
        }
      } catch (reason) {
        if (isCurrent()) setResult({...payload, companyName, liveHistory: {
          message: reason instanceof Error ? reason.message : "Live prediction storage is unavailable. No save was confirmed.", rows: [],
        }});
      }
    } catch (reason) {
      if (!isCurrent() || controller.signal.aborted) return;
      setResult(null);
      setError(stockSearchError(reason, ticker, stage));
    } finally {
      if (isCurrent()) { setBusy(false); setStatus(""); }
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!busy) void search(query);
  }

  const validation = result?.metrics?.development_walk_forward;
  const trading = validation?.trading;
  const folds = validation?.validation_folds ?? [];
  const history =
    result?.history.filter((point) => Number.isFinite(point.close)) ?? [];
  const forecast = result?.modelReady ? result.forecast : null;
  const change = result?.quote.dailyChange;
  const forecastMessage = /SEC|fundamental/i.test(result?.forecastError ?? "")
    ? "This model needs company financial data that is currently unavailable. Historical test results are shown below."
    : /history|prices|market data|SPY/i.test(result?.forecastError ?? "")
      ? "The saved price or market data is insufficient for a forecast. Historical test results are shown below."
      : result?.forecastNeedsRetraining
        ? "The saved model is incompatible with this forecast target. Search again to prepare an updated model."
        : "The forecast could not be generated for this model. Historical test results are shown below.";

  const modelControls = (
        <div className="model-choice">
          <div className="selection-field">
            <label htmlFor="stock-model">Model</label>
            <select id="stock-model" value={modelType} disabled={busy} onChange={event => {
              const next = event.target.value as ModelType;
              setModelType(next);
              setError("");
            }}>
              <option value="hist_gradient_boosting">Gradient Boosting</option>
              <option value="ridge">Ridge regression</option>
              <option value="hybrid">Hybrid (experimental)</option>
            </select>
          </div>
          <div className="selection-field">
            <label htmlFor="stock-period">Period</label>
            <select id="stock-period" value={period} disabled={busy} onChange={event => {
              const next = event.target.value as Period;
              setPeriod(next);
              setError("");
            }}>
              {FORECAST_PERIODS.map(period => <option key={period.key} value={period.key}>{period.label}</option>)}
            </select>
          </div>
        </div>
  );

  return (
    <main className="stock-page">
      <div className={`stock-layout${pageView === "predictions" ? " predictions-layout" : pageView === "portfolio" ? " portfolio-layout" : ""}`} inert={riskOpen}>
      <section className="stock-card" aria-label={pageView === "predictions" ? "Your saved predictions" : pageView === "portfolio" ? "Portfolio analysis" : "Stock search"}>
        <header className="search-header">
          <div className="brand-row">
            <UserButton />
            <nav className="header-icon-nav" aria-label="Page navigation">
            <button
              className="theme-toggle"
              type="button"
              aria-label="Dark mode"
              aria-pressed={theme === "dark"}
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              onClick={() =>
                setTheme((current) => (current === "dark" ? "light" : "dark"))
              }
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <a className="theme-toggle home-toggle" href={appPageUrl(window.location.href, "dashboard")} onClick={event => {event.preventDefault(); navigatePage("dashboard");}} aria-label="Go to dashboard" title="Dashboard" aria-current={pageView === "dashboard" ? "page" : undefined}><House size={18} aria-hidden="true" /></a>
            {pageView !== "portfolio" && <a className="theme-toggle portfolio-toggle" href={appPageUrl(window.location.href, "portfolio")} onClick={event => {event.preventDefault(); navigatePage("portfolio");}} aria-label="Open Portfolio" title="Portfolio"><FolderOpen size={18} aria-hidden="true" /></a>}
            {pageView !== "predictions" && <a className="theme-toggle bookmark-toggle" href={appPageUrl(window.location.href, "predictions")} onClick={event => {event.preventDefault(); navigatePage("predictions");}} aria-label="Open Saved Predictions" title="Saved Predictions"><Bookmark size={18} aria-hidden="true" /></a>}
            <button className="theme-toggle risk-indicators-toggle" type="button" aria-label="Open Risk Indicators" title="Risk Indicators" aria-haspopup="dialog" aria-expanded={riskOpen} onClick={() => setRiskOpen(true)}><TriangleAlert size={18} aria-hidden="true" /></button>
            </nav>
          </div>
        </header>

        {pageView === "portfolio" ? <PortfolioPage key={userId} userId={userId} fetcher={apiFetch}/> : pageView === "predictions" ? <div className="my-predictions saved-predictions-page"><MyPredictions key={userId} refreshKey={predictionsRefresh} /></div> : <>
        <form className="stock-search" onSubmit={event => {setSuggestionsOpen(false); submit(event);}} role="search" onBlur={event => {if (!event.currentTarget.contains(event.relatedTarget)) setSuggestionsOpen(false);}}>
          <label className="sr-only" htmlFor="stock-symbol">
            Company name or stock symbol
          </label>
          <Search className="search-icon" size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            id="stock-symbol"
            role="combobox"
            aria-expanded={suggestionsOpen && !busy}
            aria-controls="stock-symbols"
            aria-autocomplete="list"
            aria-activedescendant={suggestionsOpen && activeSuggestion >= 0 ? `stock-option-${activeSuggestion}` : undefined}
            value={query}
            onChange={(event) => {setQuery(event.target.value); setActiveSuggestion(-1); setSuggestionsOpen(true);}}
            onFocus={() => setSuggestionsOpen(true)}
            onKeyDown={event => {
              if (event.key === "Escape") {setSuggestionsOpen(false); setActiveSuggestion(-1);}
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault(); setSuggestionsOpen(true);
                const next = event.key === "ArrowDown" ? Math.min(activeSuggestion + 1, suggestions.length - 1) : Math.max(activeSuggestion - 1, 0);
                setActiveSuggestion(next);
                document.getElementById(`stock-option-${next}`)?.scrollIntoView({block: "nearest"});
              }
              if (event.key === "Enter" && suggestionsOpen && activeSuggestion >= 0 && suggestions[activeSuggestion]) {
                event.preventDefault(); setQuery(suggestions[activeSuggestion].ticker); setSuggestionsOpen(false); setActiveSuggestion(-1);
              }
            }}
            placeholder="Search a company or symbol, e.g. Apple"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            disabled={busy}
            required
          />
          {suggestionsOpen && !busy && <div className="company-dropdown">
            <div className="company-dropdown-heading">{query.trim() ? "Matching companies" : "Browse companies"}<span>Symbol</span></div>
            <div id="stock-symbols" role="listbox" aria-label="Companies" className="company-options">
              {suggestions.map((stock, index) => <div id={`stock-option-${index}`} key={stock.ticker} role="option" aria-selected={activeSuggestion === index} className={`company-option${activeSuggestion === index ? " is-active" : ""}`} onMouseDown={event => event.preventDefault()} onClick={() => {setQuery(stock.ticker); setSuggestionsOpen(false); setActiveSuggestion(-1);}}>
                <StockIdentity ticker={stock.ticker} name={stock.name}/>
              </div>)}
              {!suggestions.length && <p className="company-empty">{stocks.length ? "No companies found. Try a company name or symbol." : "Loading the company directory. You can also enter an exact stock code."}</p>}
              {matchingStocks.length > suggestions.length && <p className="company-empty">Showing the first 40 matches. Keep typing to narrow the list.</p>}
            </div>
          </div>}
          <button
            type="submit"
            aria-label={busy ? "Preparing stock results" : "Show stock results"}
            disabled={busy || !query.trim()}
          >
            {busy ? (
              <LoaderCircle className="spin" size={18} />
            ) : (
              <>
                <span>Show results</span>
                <ArrowUpRight size={17} />
              </>
            )}
          </button>
        </form>
        {!result && modelControls}

        {!result && !busy && !error && (
          <div className="search-examples">
            <span>Recent searches</span>
            {!recentSearches.length && <span>No recent searches yet</span>}
            {recentSearches.map((ticker) => (
              <button
                type="button"
                key={ticker}
                onClick={() => {setQuery(ticker); setSuggestionsOpen(false); setActiveSuggestion(-1); inputRef.current?.focus();}}
              >
                {ticker}
                <ArrowUpRight size={11} />
              </button>
            ))}
          </div>
        )}
        <div aria-live="polite" aria-atomic="true">
          {busy && (
            <div className="search-status" role="status">
              <LoaderCircle className="spin" size={24} />
              <p>{status}</p>
              <LoadingEstimate key={loadingStep.key} stage={loadingStep.key} fallback={loadingStep.seconds} />
            </div>
          )}
        </div>
        {error && (
          <div className="search-error" role="alert">
            <CircleAlert size={18} />
            <p>{error}</p>
          </div>
        )}

        {choices.length > 0 && <ul className="stock-matches" aria-label="Choose a matching stock">
          {choices.slice(0, 8).map(stock => <li key={stock.ticker}><button type="button" onClick={() => void search(stock.ticker)}><StockIdentity ticker={stock.ticker} name={stock.name}/></button></li>)}
        </ul>}
        {result && (
          <div
            className="stock-result"
            key={`${result.ticker}:${result.modelType}:${result.targetKey}`}
          >
            <div className="result-heading">
              <div className="stock-summary-identity">
                
                <div className="stock-summary-copy">
                  <div className="stock-summary-name"><h2>{result.ticker}</h2><StockIdentity ticker={result.ticker} name={result.companyName} showTicker={false}/></div>
                  <p>Saved closing price · {date(result.quote.date)}</p>
                </div>
              </div>
              <div className="stock-price">
                <strong>{money(result.quote.close)}</strong>
                <span
                  className={
                    change != null && change < 0 ? "negative" : "positive"
                  }
                >
                  {change != null &&
                    (change < 0 ? (
                      <ArrowDownRight size={14} />
                    ) : (
                      <ArrowUpRight size={14} />
                    ))}
                  {percent(change, true)} <small>last session</small>
                </span>
              </div>
            </div>

            <div className="result-tabs" role="tablist" aria-label="Stock analysis">
              {(["forecast", "risk", "team"] as const).map(tab => <button key={tab} type="button" role="tab" id={`stock-tab-${tab}`}
                aria-selected={activeTab === tab} aria-controls={`stock-panel-${tab}`} tabIndex={activeTab === tab ? 0 : -1}
                onClick={() => selectTab(tab)} onKeyDown={event => {
                  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                  event.preventDefault();
                  const tabs = ["forecast", "risk", "team"] as const;
                  const next = event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[2] : tabs[(tabs.indexOf(tab) + (event.key === "ArrowLeft" ? 2 : 1)) % tabs.length];
                  selectTab(next);
                  document.getElementById(`stock-tab-${next}`)?.focus();
                }}>{tab === "forecast" ? "Forecast" : tab === "risk" ? "Historical risk" : "Three-agent analysis"}</button>)}
            </div>
            <div className="result-panel" id="stock-panel-forecast" role="tabpanel" aria-labelledby="stock-tab-forecast" hidden={activeTab !== "forecast"} tabIndex={0}>
              {modelControls}
              {(!(result.liveHistory?.saved && result.liveHistory.recordId) || saveConfirmationVisible) &&
                <div className={`save-confirmation${result.liveHistory?.saved && result.liveHistory.recordId ? " save-confirmation-success" : result.liveHistory?.saveStatus === "window_closed" ? " save-confirmation-window" : result.liveHistory ? " save-confirmation-error" : ""}`} role="status" aria-live="polite">
                  <strong>{result.liveHistory?.saved && result.liveHistory.recordId ? result.liveHistory.created ? "Prediction saved to Convex" : "Prediction already saved in Convex" : result.liveHistory?.saveStatus === "window_closed" ? "Live saving window closed" : result.liveHistory ? "Prediction save not confirmed" : "Saving prediction to Convex..."}</strong>
                  <span>{result.liveHistory?.message ?? "Waiting for the database confirmation."}</span>
                </div>}
              {result.liveHistory?.saveStatus === "window_closed" && result.liveHistory.nextRecordingAt && <p className="risk-caption">Next recording window: {new Date(result.liveHistory.nextRecordingAt).toLocaleString()} to {result.liveHistory.nextRecordingBefore ? new Date(result.liveHistory.nextRecordingBefore).toLocaleString() : "the next market open"} (your local time). Updated completed prices must be available. Click Show results during that window.</p>}
              {result.processingSeconds != null && <p className="prediction-processing-time" role="status">Total processing time: <strong>{result.processingSeconds >= 60 ? `${Math.floor(result.processingSeconds / 60)}m ${(result.processingSeconds % 60).toFixed(1)}s` : `${result.processingSeconds.toFixed(1)}s`}</strong> · From Show results to confirmed save</p>}
              <div className="backtest-status-heading"><p className="model-attribution">Results from <strong>{MODEL_LABELS[result.modelType]}</strong></p>{result.modelType === "hybrid" && <button type="button" className="backtest-info-button" popoverTarget={hybridInfoId} aria-haspopup="dialog" aria-label="Hybrid model information"><Info size={17}/></button>}</div>
              {(result.modelType !== modelType || result.targetKey !== period) && <p role="status" className="risk-caption">Selection changed. Click Show results to run the selected model and period.</p>}
              {result.modelType === "hybrid" && <div id={hybridInfoId} popover="auto" role="dialog" aria-label="Hybrid model information" className="chart-info-popup"><strong>Hybrid model information</strong><p className="risk-caption">Experimental · learns blend weights from your settled prediction errors.
                {result.forecast?.hybrid && <> Ridge {(result.forecast.hybrid.ridgeWeight * 100).toFixed(0)}% · Boosting {((1-result.forecast.hybrid.ridgeWeight) * 100).toFixed(0)}% · {result.forecast.hybrid.feedbackSamples} completed feedback outcomes.</>}
              </p></div>}
            {history.length > 1 && <ForecastHistory history={history} ticker={result.ticker}/>}

            <div className="forecast-result">
              <div>
                <span className="result-label">
                  {forecast
                    ? `ESTIMATED ${periodSessions(result.targetKey) ?? ""}-SESSION RETURN`
                    : "FORECAST UNAVAILABLE"}
                </span>
                <p>
                  {`Next open to session ${periodSessions(result.targetKey) ?? "?"} close · Before costs`}
                </p>
              </div>
              <strong
                className={
                  forecast && forecast.predicted_return < 0
                    ? "negative"
                    : "positive"
                }
              >
                {percent(forecast?.predicted_return, true)}
              </strong>
            </div>
            <p className="forecast-date">
              {forecast
                ? `Data through ${date(forecast.as_of)}${forecast.as_of < result.quote.date ? " ? Market inputs delayed" : ""}`
                : forecastMessage}
            </p>

            <section className="model-performance" aria-labelledby="model-performance-title"><div className="backtest-status-heading"><h3 id="model-performance-title">Model performance</h3>{(result.metrics?.evaluation_note || result.modelType === "hybrid") && <button type="button" className="backtest-info-button" popoverTarget={performanceInfoId} aria-haspopup="dialog" aria-label="Model performance information"><Info size={17}/></button>}</div><div id={performanceInfoId} popover="auto" role="dialog" aria-label="Model performance information" className="chart-info-popup"><strong>Model performance information</strong>{result.metrics?.evaluation_note && <p className="risk-caption">{result.metrics.evaluation_note}</p>}{result.modelType === "hybrid" && <p className="risk-caption">Historical tests evaluate the initial blend. Live error learning is not yet validated.</p>}</div>
            <div className="past-heading">
              <h3>{MODEL_LABELS[result.modelType]} test results</h3>
              
              
              <span>{PERIOD_LABELS[result.targetKey]}</span>
            </div>
            <div className="result-metrics">
              <div>
                <span>Win rate</span>
                <strong>{percent(trading?.win_rate)}</strong>
                <small>
                  {trading
                    ? `${trading.wins} wins · ${trading.losses} losses`
                    : "No trade results"}
                </small>
              </div>
              <div>
                <span>Return after costs</span>
                <strong
                  className={
                    trading && trading.cumulative_return < 0 ? "negative" : ""
                  }
                >
                  {percent(trading?.cumulative_return, true)}
                </strong>
                <small>Cumulative over test periods</small>
              </div>
              <div>
                <span>Trades tested</span>
                <strong>{trading?.trades.toLocaleString() ?? "—"}</strong>
                <small>
                  {trading?.trades === 0
                    ? "No entries met the signal rule"
                    : "Out-of-sample trades"}
                </small>
              </div>
              <div>
                <span>Typical prediction error</span>
                <strong>
                  {percent(validation?.mean_absolute_return_error)}
                </strong>
                <small>
                  No-change baseline:{" "}
                  {percent(
                    validation?.zero_return_baseline_mean_absolute_return_error,
                  )}
                </small>
              </div>
            </div>
            {folds.length > 0 && (
              <p className="validation-dates">
                Test dates: {date(folds[0].validation_start)} –{" "}
                {date(folds[folds.length - 1].validation_end)}.
              </p>
            )}
            {result.artifactIntegrity === "legacy_unverified" && (
              <p className="integrity-note">
                <CircleAlert size={15} />
                <span>
                  Older saved report. Its pairing with the model has not been
                  verified.
                </span>
              </p>
            )}
            <p className="result-footnote">
              Historical tests, not live trading performance.
            </p>
            </section>
            <HorizonBacktestStatus />
            </div>
            <div className="result-panel" id="stock-panel-risk" role="tabpanel" aria-labelledby="stock-tab-risk" hidden={activeTab !== "risk"} tabIndex={0}>
              {riskVisited && <HistoricalRisk key={result.ticker} ticker={result.ticker} />}
            </div>
            <div className="result-panel" id="stock-panel-team" role="tabpanel" aria-labelledby="stock-tab-team" hidden={activeTab !== "team"} tabIndex={0}>
              <AnalysisTeamPanel key={result.ticker} ticker={result.ticker} />
            </div>
          </div>
        )}
        </>}
      </section>
      <ResearchSidebar key={userId} open={riskOpen} onOpenChange={setRiskOpen} onDashboard={() => navigatePage("dashboard")} onPortfolio={() => navigatePage("portfolio")} onSavedPredictions={() => navigatePage("predictions")} onSearchStock={name => {controllerRef.current?.abort(); gateRef.current.select(""); setBusy(false); setResult(null); setError(""); setChoices([]); setSuggestionsOpen(false); setQuery(name); navigatePage("dashboard"); requestAnimationFrame(() => inputRef.current?.focus());}} theme={theme} onToggleTheme={() => setTheme(current => current === "dark" ? "light" : "dark")} />
      </div>
    </main>
  );
}

export default App;
