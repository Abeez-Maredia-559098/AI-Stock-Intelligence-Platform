import SavedForecastAccuracy from "./SavedForecastAccuracy";
import DataStatus from "./DataStatus";
import NotificationsPage from "./NotificationsPage";
import ForecastHistory from "./ForecastHistory";
import { waitForTraining } from "./trainingJob";
import {
  loadStockDirectory,
  readCachedStockDirectory,
} from "./stockDirectoryLoader";
import { StockIdentity } from "./StockIdentity";
import { FORECAST_PERIODS, periodSessions } from "./forecastPeriods";
import type { Period } from "./forecastPeriods";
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
  Bell,
  FolderOpen,
  House,
  TriangleAlert,
} from "lucide-react";
import { createRequestGate } from "./requestGate";
import "./App.css";
import { UserButton } from "@clerk/react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import {
  stockResponse as responseData,
  stockSearchError,
} from "./stockResponse";
import { resolveStock, stockMatches } from "./stockSearch";
import type { Stock } from "./stockSearch";
import HistoricalRisk from "./HistoricalRisk";
import ResearchSidebar from "./ResearchSidebar";
import MyPredictions from "./MyPredictions";
import PortfolioPage from "./PortfolioPage";
import { appPageUrl, readAppPage } from "./pageNavigation";
import type { AppPage } from "./pageNavigation";
import AnalysisTeamPanel from "./AnalysisTeamPanel";
import LoadingEstimate from "./LoadingEstimate";
import { measureSearchStep } from "./searchTiming";
import { confirmedHybridForecast } from "./hybridReceipt";

type ModelType =
  | "hist_gradient_boosting"
  | "volatility_calibrated_gradient_boosting"
  | "ridge"
  | "hybrid"
  | "peer_confirmed_ridge"
  | "self_learning_catboost";
const MODEL_LABELS: Record<ModelType, string> = {
  hist_gradient_boosting: "Gradient Boosting",
  volatility_calibrated_gradient_boosting: "Volatility-calibrated Gradient Boosting",
  ridge: "Ridge regression",
  hybrid: "Hybrid (experimental)",
  peer_confirmed_ridge: "Peer-confirmed Ridge",
  self_learning_catboost: "Self-learning CatBoost hybrid",
};
const PERIOD_LABELS = Object.fromEntries(
  FORECAST_PERIODS.map((period) => [period.key, period.label]),
) as Record<Period, string>;

const calendarDaysBySessions = {
  5: 7,
  15: 21,
  21: 30,
  63: 90,
  126: 180,
  252: 365,
};

type TradingResults = {
  trades: number;
  wins: number;
  losses: number;
  win_rate: number | null;
  cumulative_return: number;
  transaction_cost_bps_per_side?: number;
  entry_threshold_pct?: number;
};

type StockResults = {
  usingSavedPrices?: boolean;
  saveForecast?: string | null;
  processingSeconds?: number;
  ticker: string;
  tickers: string[];
  modelType: ModelType;
  targetKey: Period;
  companyName?: string;
  liveHistory?: {
    saveStatus?: string;
    nextRecordingAt?: string | null;
    nextRecordingBefore?: string | null;
    saved?: boolean;
    created?: boolean;
    recordId?: string;
    message: string;
    rows: unknown[];
  };
  modelReady: boolean;
  artifactIntegrity?: "verified" | "legacy_unverified";
  quote: { close: number; dailyChange: number | null; date: string };
  history: { date: string; close: number }[];
  forecast: {
    as_of: string;
    predicted_return: number;
    hybrid?: { ridgeWeight: number; feedbackSamples: number };
    self_learning?: {
      active_version: number;
      event: string;
      completed_sessions: number;
      learning_sessions: number;
      shadow_sessions: number;
      recorded: boolean;
      recording_note?: string | null;
      correction: number;
    };
  } | null;
  forecastError?: string | null;
  forecastNeedsRetraining?: boolean;
  metrics?: {
    evaluation_note?: string;
    retained_rule_version?: string;
    self_learning_version?: string;
    research_benchmarks?: {
      period: string;
      start: string;
      end: string;
      correct: number;
      forecasts: number;
      mae_pp: number;
    }[];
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

const benchmarkMonth = (value: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(
    new Date(`${value}T12:00:00`),
  );

function App({ userId }: { userId: string }) {
  const forecastModelHelpId = useId();
  const forecastStorageHelpId = useId();
  const forecastPeriodHelpId = useId();
  const performanceInfoId = useId();
  const historicalTestsInfoId = useId();
  const learningStatusInfoId = useId();
  const directionAccuracyInfoId = useId();
  const maeInfoId = useId();
  const hybridInfoId = useId();
  const profitableTradesInfoId = useId();
  const simulatedReturnInfoId = useId();
  const simulatedTradesInfoId = useId();
  const forecastErrorInfoId = useId();
  const [riskOpen, setRiskOpen] = useState(false);
  const [pageView, setPageView] = useState<AppPage>(() =>
    readAppPage(window.location.href),
  );
  const [comparisonSelection, setComparisonSelection] = useState<{ ticker: string; period: Period; signalDate?: string }>();
  function navigatePage(page: AppPage, comparison?: { ticker: string; period: Period; signalDate?: string }) {
    setComparisonSelection(comparison);
    window.history.pushState(null, "", appPageUrl(window.location.href, page));
    setRiskOpen(false);
    setPageView(page);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const navigate = () => {
      setComparisonSelection(undefined);
      setPageView(readAppPage(window.location.href));
      setRiskOpen(false);
    };
    window.addEventListener("hashchange", navigate);
    window.addEventListener("popstate", navigate);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("popstate", navigate);
    };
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
      return saved === "ridge" ||
        saved === "hybrid" ||
        saved === "hist_gradient_boosting" ||
        saved === "volatility_calibrated_gradient_boosting" ||
        saved === "peer_confirmed_ridge" ||
        saved === "self_learning_catboost"
        ? saved
        : "peer_confirmed_ridge";
    } catch {
      return "peer_confirmed_ridge";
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
    try {
      const saved = localStorage.getItem(periodStorageKey);
      return (
        FORECAST_PERIODS.find((period) => period.key === saved)?.key ??
        "open_to_close"
      );
    } catch {
      return "open_to_close";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(periodStorageKey, period);
    } catch {
      /* The in-memory selection remains usable. */
    }
  }, [period, periodStorageKey]);

  const [query, setQuery] = useState("");
  const recentSearchesKey = `northstar-recent-searches:${userId}`;
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem(recentSearchesKey) ?? "[]",
      );
      return Array.isArray(saved)
        ? [
            ...new Set(
              saved.filter(
                (ticker): ticker is string =>
                  typeof ticker === "string" &&
                  /^[A-Z0-9.^-]{1,15}$/.test(ticker),
              ),
            ),
          ].slice(0, 5)
        : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(recentSearchesKey, JSON.stringify(recentSearches));
    } catch {
      /* Recent searches remain available in memory. */
    }
  }, [recentSearches, recentSearchesKey]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [companyInitial, setCompanyInitial] = useState("All");
  const [result, setResult] = useState<StockResults | null>(null);
  const [activeTab, setActiveTab] = useState<"forecast" | "risk" | "team">(
    "forecast",
  );
  const [riskVisited, setRiskVisited] = useState(false);
  const [teamVisited, setTeamVisited] = useState(false);
  const [predictionsRefresh, setPredictionsRefresh] = useState(0);
  const [saveConfirmationVisible, setSaveConfirmationVisible] = useState(true);
  useEffect(() => {
    if (!result?.liveHistory?.saved || !result.liveHistory.recordId) return;
    const timer = window.setTimeout(
      () => setSaveConfirmationVisible(false),
      5000,
    );
    return () => window.clearTimeout(timer);
  }, [result?.liveHistory]);
  function selectTab(tab: "forecast" | "risk" | "team") {
    setActiveTab(tab);
    if (tab === "risk") setRiskVisited(true);
    if (tab === "team") setTeamVisited(true);
  }
  const [stocks, setStocks] = useState<Stock[]>(
    () => readCachedStockDirectory()?.stocks ?? [],
  );
  const [directoryError, setDirectoryError] = useState(false);
  const browsingCompanies = !query.trim();
  const matchingStocks = browsingCompanies
    ? companyInitial === "All"
      ? stocks
      : stocks.filter((stock) => stock.name.trim().toUpperCase().startsWith(companyInitial))
    : stockMatches(query, stocks);
  const suggestions = browsingCompanies && companyInitial !== "All"
    ? matchingStocks
    : matchingStocks.slice(0, 40);
  const [choices, setChoices] = useState<Stock[]>([]);
  const directoryRef = useRef<Promise<Stock[]> | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    directoryRef.current = loadStockDirectory(apiFetch, controller.signal)
      .then((payload: { stocks: Stock[] }) => {
        if (!controller.signal.aborted) {
          setStocks(payload.stocks);
          setDirectoryError(false);
        }
        return payload.stocks;
      })
      .catch(() => {
        if (!controller.signal.aborted) setDirectoryError(true);
        return [];
      });
    return () => controller.abort();
  }, [apiFetch]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [loadingStep, setLoadingStep] = useState({ key: "find", seconds: 5 });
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

  async function search(
    symbol: string,
    selectedModel: ModelType = modelType,
    selectedPeriod: Period = period,
  ) {
    if (!symbol.trim()) {
      inputRef.current?.focus();
      return;
    }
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
    setTeamVisited(false);
    setSaveConfirmationVisible(true);
    setChoices([]);
    setError("");
    setBusy(true);
    setLoadingStep({ key: "find", seconds: 5 });
    setStatus("Finding your stock...");
    const load = async (): Promise<StockResults> =>
      measureSearchStep(
        `results:${selectedModel}:${selectedPeriod}`,
        async () => {
          const response = await apiFetch(
            `/api/state?ticker=${encodeURIComponent(ticker)}&model_type=${selectedModel}&target_key=${selectedPeriod}`,
            { signal: controller.signal },
          );
          const payload = (await responseData(response)) as StockResults;
          if (
            payload.ticker !== ticker ||
            payload.modelType !== selectedModel ||
            payload.targetKey !== selectedPeriod
          )
            throw new Error(
              "The results did not match your search. Please try again.",
            );
          return payload;
        },
      );
    try {
      const explicitTicker = /^[A-Z][A-Z0-9.-]{0,14}$/.test(symbol.trim());
      const directory = stocks.length
        ? stocks
        : explicitTicker
          ? []
          : ((await directoryRef.current) ?? []);
      if (!isCurrent()) return;
      const matches = resolveStock(symbol, directory);
      if (matches.length !== 1) {
        setChoices(matches);
        setError(
          matches.length
            ? "Several stocks match that name. Choose one below, or refine your search."
            : "No matching company found. Try a company name or stock symbol.",
        );
        return;
      }
      ticker = matches[0].ticker;
      setRecentSearches((previous) =>
        [ticker, ...previous.filter((item) => item !== ticker)].slice(0, 5),
      );
      const companyName = matches[0].name;
      setQuery(ticker);
      stage = "refresh market prices";
      setLoadingStep({ key: "prices", seconds: 30 });
      setStatus(`Fetching the latest completed prices for ${ticker}...`);
      let refreshed: { asOf: string; inputAsOf?: string };
      try {
        refreshed = await measureSearchStep("prices", async () =>
          responseData(
            await apiFetch("/api/prices/refresh", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ticker, model_type: selectedModel }),
              signal: controller.signal,
            }),
          ),
        );
      } catch (refreshError) {
        if (!isCurrent() || controller.signal.aborted) return;
        setLoadingStep({ key: `results:${selectedModel}:${selectedPeriod}`, seconds: 20 });
        setStatus(`Loading saved data for ${ticker}…`);
        const saved = await load().catch(() => null);
        if (!isCurrent() || controller.signal.aborted) return;
        if (!saved?.forecast || saved.forecastNeedsRetraining) throw refreshError;
        setResult({ ...saved, companyName, usingSavedPrices: true });
        return;
      }
      if (!isCurrent()) return;
      stage = "load results";
      setLoadingStep({
        key: `results:${selectedModel}:${selectedPeriod}`,
        seconds: 20,
      });
      setStatus(
        `Generating ${ticker} results using prices through ${date(refreshed.asOf)}...`,
      );
      let payload = await load();
      if (!isCurrent()) return;
      if (
        payload.forecastNeedsRetraining ||
        !(selectedModel === "peer_confirmed_ridge"
          ? payload.metrics?.retained_rule_version
          : selectedModel === "self_learning_catboost"
            ? payload.metrics?.self_learning_version
            : payload.metrics?.development_walk_forward) ||
        (!payload.modelReady && !payload.forecastError)
      ) {
        stage = "train the model";
        setLoadingStep({
          key: `train:${selectedModel}:${selectedPeriod}`,
          seconds: 180,
        });
        setStatus(
          `Preparing ${ticker} with ${MODEL_LABELS[selectedModel]} (${PERIOD_LABELS[selectedPeriod]}). This may take a few minutes...`,
        );
        await measureSearchStep(
          `train:${selectedModel}:${selectedPeriod}`,
          () =>
            waitForTraining(
              apiFetch,
              { ticker, model_type: selectedModel, target_key: selectedPeriod },
              {
                signal: controller.signal,
                onProgress: (job) => {
                  if (isCurrent())
                    setStatus(
                      job.status === "queued"
                        ? `${ticker} is queued for training. Keep this page open to follow progress.`
                        : `Training ${ticker} on the server · ${Math.round(job.elapsedSeconds ?? 0)}s elapsed.`,
                    );
                },
              },
            ),
        );
        if (!isCurrent()) return;
        stage = "load results";
        setLoadingStep({
          key: `results:${selectedModel}:${selectedPeriod}`,
          seconds: 20,
        });
        setStatus(`Finishing ${ticker} results...`);
        payload = await load();
        if (
          !(selectedModel === "peer_confirmed_ridge"
            ? payload.metrics?.retained_rule_version
            : selectedModel === "self_learning_catboost"
              ? payload.metrics?.self_learning_version
              : payload.metrics?.development_walk_forward)
        )
          throw new Error("Results could not be prepared. Please try again.");
      }
      if (!isCurrent()) return;
      if (
        payload.forecast &&
        payload.forecast.as_of !== (refreshed.inputAsOf ?? refreshed.asOf)
      )
        throw new Error(
          "The model could not use the latest completed prices. Please try again shortly.",
        );
      setResult({ ...payload, companyName });
      setBusy(false);
      setStatus("");
      try {
        const liveHistory = await responseData(
          await apiFetch("/api/predictions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ticker,
              model_type: selectedModel,
              target_key: selectedPeriod,
              save_forecast: payload.saveForecast,
            }),
            signal: controller.signal,
          }),
        );
        if (selectedModel === "hybrid" && liveHistory.saved) {
          const confirmed = confirmedHybridForecast(
            liveHistory,
            ticker,
            selectedPeriod,
          );
          if (confirmed.as_of !== payload.forecast?.as_of) {
            payload = await load();
            if (!isCurrent()) return;
            if (confirmed.as_of !== payload.forecast?.as_of)
              throw new Error(
                "The saved forecast uses a different market session. Search again to load current results.",
              );
          }
          payload = { ...payload, forecast: confirmed };
        }
        if (isCurrent()) {
          setResult({
            ...payload,
            companyName,
            liveHistory,
            processingSeconds:
              liveHistory.saved && liveHistory.recordId
                ? (performance.now() - processingStarted) / 1000
                : undefined,
          });
          if (liveHistory.saved) setPredictionsRefresh((value) => value + 1);
        }
      } catch (reason) {
        if (isCurrent())
          setResult({
            ...payload,
            companyName,
            liveHistory: {
              message:
                reason instanceof Error
                  ? reason.message
                  : "Live prediction storage is unavailable. No save was confirmed.",
              rows: [],
            },
          });
      }
    } catch (reason) {
      if (!isCurrent() || controller.signal.aborted) return;
      setResult(null);
      setError(stockSearchError(reason, ticker, stage));
    } finally {
      if (isCurrent()) {
        setBusy(false);
        setStatus("");
      }
    }
  }

  function openStockDashboard(ticker: string, selectedModel?: ModelType, selectedPeriod?: Period) {
    controllerRef.current?.abort();
    gateRef.current.select("");
    setBusy(false);
    setStatus("");
    setResult(null);
    setError("");
    setChoices([]);
    setSuggestionsOpen(false);
    setQuery(ticker);
    if (selectedModel) setModelType(selectedModel);
    if (selectedPeriod) setPeriod(selectedPeriod);
    navigatePage("dashboard");
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!busy) void search(query);
  }

  const validation = result?.metrics?.development_walk_forward;
  const trading = validation?.trading;
  const testedTrades = trading?.trades;
  const netReturn = trading?.cumulative_return;
  const forecastError = validation?.mean_absolute_return_error;
  const noChangeError =
    validation?.zero_return_baseline_mean_absolute_return_error;
  const largestError = Math.max(forecastError ?? 0, noChangeError ?? 0);
  const formatError = (error: number | null | undefined) =>
    error == null ? "Unavailable" : (error * 100).toFixed(2) + " pp";
  const dollarsAfterTrades =
    netReturn == null
      ? null
      : (100 * (1 + netReturn)).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        });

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
        <span className="forecast-control-label">
          <label htmlFor="stock-model">Forecast model</label>
          <button
            type="button"
            className="backtest-info-button"
            popoverTarget={forecastModelHelpId}
            aria-haspopup="dialog"
            aria-label="About the forecast model"
          >
            <Info size={16} aria-hidden="true" />
          </button>
        </span>
        <select
          id="stock-model"
          value={modelType}
          disabled={busy}
          onChange={(event) => {
            const next = event.target.value as ModelType;
            setModelType(next);
            setError("");
          }}
        >
          <option value="peer_confirmed_ridge">Peer-confirmed Ridge</option>
          <option value="self_learning_catboost">
            Self-learning CatBoost hybrid
          </option>
          <option value="hist_gradient_boosting">Gradient Boosting</option>
          <option value="volatility_calibrated_gradient_boosting">Volatility-calibrated Gradient Boosting</option>
          <option value="ridge">Ridge regression</option>
          <option value="hybrid">Hybrid (experimental)</option>
        </select>
      </div>
      <div className="selection-field">
        <span className="forecast-control-label">
          <label htmlFor="stock-period">Forecast period</label>
          <button
            type="button"
            className="backtest-info-button"
            popoverTarget={forecastPeriodHelpId}
            aria-haspopup="dialog"
            aria-label="About the forecast period"
          >
            <Info size={16} aria-hidden="true" />
          </button>
        </span>
        <select
          id="stock-period"
          value={period}
          disabled={busy}
          onChange={(event) => {
            const next = event.target.value as Period;
            setPeriod(next);
            setError("");
          }}
        >
          {FORECAST_PERIODS.map((period) => (
            <option key={period.key} value={period.key}>
              {period.sessions === 1
                ? "1 day (1 market day)"
                : `~${calendarDaysBySessions[period.sessions]} days (${period.sessions} market days)`}
            </option>
          ))}
        </select>
      </div>
      <div
        id={forecastModelHelpId}
        popover="auto"
        role="dialog"
        aria-label="About the forecast model"
        className="chart-info-popup"
      >
        <div className="chart-info-popup-heading">
          <strong>What is a forecast model?</strong>
          <button
            type="button"
            popoverTarget={forecastModelHelpId}
            popoverTargetAction="hide"
            aria-label="Close model help"
          >
            ×
          </button>
        </div>
        <div className="forecast-help-diagram">
          <div className="forecast-help-flow">
            <span>Past stock data</span><span aria-hidden="true">→</span>
            <span>Model finds patterns</span><span aria-hidden="true">→</span>
            <span>Estimated price move</span>
          </div>
          <p>Example: an estimate of +2% means a $100 opening price would end the forecast period at about $102.</p>
          <div className="forecast-model-examples">
            <details>
              <summary>Peer-confirmed Ridge</summary>
              <div className="forecast-help-flow">
                <span>Adjusted Ridge estimate<br /><strong>+0.10%</strong></span>
                <span aria-hidden="true">→</span>
                <span>Direction and peer checks favor down<br /><strong>−0.60%</strong></span>
              </div>
              <p><strong>Formula:</strong> Keep the adjusted estimate unless both checks pass. When they pass, multiply it by −6.</p>
              <p>Example: −6 × (+0.10%) = −0.60% before any learned correction.</p>
            </details>
            <details>
              <summary>Self-learning CatBoost hybrid</summary>
              <div className="forecast-help-flow">
                <span>Tree estimate + past error adjustments</span>
                <span aria-hidden="true">→</span>
                <span>Two models check direction</span>
              </div>
              <p><strong>Starting estimate:</strong> 10% × tree estimate + 45% × overall adjustment + 55% × stock adjustment.</p>
              <p>Example: 0.10 × 1.00% + 0.45 × 0.10% + 0.55 × 0.10% = <strong>+0.20%</strong>.</p>
              <p><strong>Chance of an up move:</strong> 92.5% × CatBoost probability + 7.5% × logistic probability. If those are 30% and 50%, the blend is 31.5% up, or 68.5% down.</p>
              <p>If that down probability clears the cutoff and the estimate is small enough, the model reverses it: −6 × (+0.20%) = <strong>−1.20%</strong>. The app tests learned corrections on later completed forecasts before using them.</p>
            </details>
            <details>
              <summary>Gradient Boosting</summary>
              <div className="forecast-help-flow">
                <span>Starting estimate<br /><strong>+0.40%</strong></span>
                <span aria-hidden="true">→</span>
                <span>Small tree adjustments<br /><strong>+0.10%, −0.05%</strong></span>
              </div>
              <p><strong>Formula:</strong> Starting estimate + sum of the scaled tree adjustments. Each tree learns from errors left by the earlier trees.</p>
              <p>Example: 0.40% + 0.10% − 0.05% = <strong>+0.45%</strong>.</p>
            </details>
            <details>
              <summary>Volatility-calibrated Gradient Boosting</summary>
              <div className="forecast-help-flow">
                <span>Tree estimate + recent stock history</span><span aria-hidden="true">→</span>
                <span>Adjust using SPY volatility</span>
              </div>
              <p>SPY volatility sets the weights for the tree estimate and the stock’s historical median. In the 13.75th to below the 30th percentile, the app multiplies the estimate by 0.80 and subtracts 0.035 percentage points.</p>
              <p>Example: 0.80 × 0.10% − 0.035% = +0.045% before the direction check. In the 40th to below the 65th percentile, it subtracts 0.055 percentage points from downward forecasts.</p>
              <p>The original research tested next-market-day forecasts on six stocks. Longer periods train on returns for the selected horizon.</p>
            </details>
            <details>
              <summary>Ridge regression</summary>
              <div className="forecast-help-flow">
                <span>Recent price moves and other inputs</span>
                <span aria-hidden="true">→</span>
                <span>Multiply each by its learned weight, then add</span>
              </div>
              <p><strong>Formula:</strong> Starting value + sum of (input × learned weight). Training penalizes large weights.</p>
              <p>Example: if a 2% recent move has weight 0.20 and a −1% market move has weight 0.10, then 0.10% + 0.20 × 2% + 0.10 × (−1%) = <strong>+0.40%</strong>.</p>
            </details>
            <details>
              <summary>Hybrid (experimental)</summary>
              <div className="forecast-help-flow">
                <span>Ridge<br /><strong>+0.20%</strong></span>
                <span aria-hidden="true">+</span>
                <span>Gradient Boosting<br /><strong>+0.60%</strong></span>
              </div>
              <p><strong>Formula:</strong> Ridge share × Ridge estimate + remaining share × Gradient Boosting estimate.</p>
              <p>Example: with a 25% Ridge share, 0.25 × 0.20% + 0.75 × 0.60% = <strong>+0.50%</strong>. The model chooses the share using separate historical examples.</p>
            </details>
          </div>
          <p>These examples use made-up inputs and weights to show the calculation.</p>
        </div>
      </div>
      <div
        id={forecastPeriodHelpId}
        popover="auto"
        role="dialog"
        aria-label="About the forecast period"
        className="chart-info-popup"
      >
        <div className="chart-info-popup-heading">
          <strong>What is a forecast period?</strong>
          <button
            type="button"
            popoverTarget={forecastPeriodHelpId}
            popoverTargetAction="hide"
            aria-label="Close period help"
          >
            ×
          </button>
        </div>
        <div className="forecast-help-diagram">
          <p>A forecast period counts days when the exchange is open. Each open day is one trading session.</p>
          <div className="forecast-help-flow">
            <span>Next market open<br /><strong>Start price</strong></span>
            <span aria-hidden="true">→</span>
            <span>Last market day’s close<br /><strong>End price</strong></span>
          </div>
          <strong>Example after a Friday close</strong>
          <div className="forecast-help-flow">
            <span>Sat &amp; Sun<br />Market closed</span><span aria-hidden="true">→</span>
            <span>Monday<br /><strong>Day 1 if open</strong></span><span aria-hidden="true">→</span>
            <span>Tuesday<br /><strong>Day 2 if open</strong></span>
          </div>
          <div className="forecast-help-flow">
            <span>Monday opens<br /><strong>$100</strong></span>
            <span aria-hidden="true">→</span>
            <span>Tuesday closes<br /><strong>$103</strong></span>
          </div>
          <p><strong>2-market-day example:</strong> (Tuesday close − Monday open) ÷ Monday open × 100 = ($103 − $100) ÷ $100 × 100 = <strong>+3%</strong>.</p>

          <p>If Monday is a market holiday and Tuesday opens, Tuesday becomes Day 1. Use the market-day count in parentheses. The calendar duration is approximate.</p>
        </div>
      </div>
    </div>
  );

  return (
    <main className="stock-page">
      <div
        className={`stock-layout${pageView === "predictions" ? " predictions-layout" : pageView === "portfolio" ? " portfolio-layout" : ""}`}
        inert={riskOpen}
      >
        <section
          className="stock-card"
          aria-label={
            pageView === "predictions"
              ? "Your saved predictions"
              : pageView === "portfolio"
                ? "Portfolio analysis"
                : "Stock search"
          }
        >
          <header className="search-header">
            <div className="brand-row">
              <UserButton />
              <nav className="header-icon-nav" aria-label="Page navigation">
                <DataStatus />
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
                    setTheme((current) =>
                      current === "dark" ? "light" : "dark",
                    )
                  }
                >
                  {theme === "dark" ? (
                    <Sun size={18} aria-hidden="true" />
                  ) : (
                    <Moon size={18} aria-hidden="true" />
                  )}
                </button>
                <a
                  className="theme-toggle home-toggle"
                  href={appPageUrl(window.location.href, "dashboard")}
                  onClick={(event) => {
                    event.preventDefault();
                    navigatePage("dashboard");
                  }}
                  aria-label="Go to dashboard"
                  title="Dashboard"
                  aria-current={pageView === "dashboard" ? "page" : undefined}
                >
                  <House size={18} aria-hidden="true" />
                </a>
                {pageView !== "portfolio" && (
                  <a
                    className="theme-toggle portfolio-toggle"
                    href={appPageUrl(window.location.href, "portfolio")}
                    onClick={(event) => {
                      event.preventDefault();
                      navigatePage("portfolio");
                    }}
                    aria-label="Open Portfolio"
                    title="Portfolio"
                  >
                    <FolderOpen size={18} aria-hidden="true" />
                  </a>
                )}
                {pageView !== "predictions" && (
                  <a
                    className="theme-toggle bookmark-toggle"
                    href={appPageUrl(window.location.href, "predictions")}
                    onClick={(event) => {
                      event.preventDefault();
                      navigatePage("predictions");
                    }}
                    aria-label="Open Saved Predictions"
                    title="Saved Predictions"
                  >
                    <Bookmark size={18} aria-hidden="true" />
                  </a>
                )}
                <button
                  className="theme-toggle risk-indicators-toggle"
                  type="button"
                  aria-label="Open Risk Indicators"
                  title="Risk Indicators"
                  aria-haspopup="dialog"
                  aria-expanded={riskOpen}
                  onClick={() => setRiskOpen(true)}
                >
                  <TriangleAlert size={18} aria-hidden="true" />
                </button>
                {pageView !== "notifications" && (
                  <a
                    className="theme-toggle notification-bell"
                    href={appPageUrl(window.location.href, "notifications")}
                    onClick={(event) => {
                      event.preventDefault();
                      navigatePage("notifications");
                    }}
                    aria-label="Open Notifications"
                    title="Notifications"
                  >
                    <Bell size={18} aria-hidden="true" />
                  </a>
                )}
              </nav>
            </div>
          </header>

          {pageView === "notifications" ? (
            <NotificationsPage key={userId} />
          ) : pageView === "portfolio" ? (
            <PortfolioPage key={userId} userId={userId} fetcher={apiFetch} />
          ) : pageView === "predictions" ? (
            <div className="my-predictions saved-predictions-page">
              <MyPredictions key={userId} refreshKey={predictionsRefresh} onOpenDashboard={openStockDashboard} initialComparison={comparisonSelection} />
            </div>
          ) : (
            <>
              <form
                className="stock-search"
                onSubmit={(event) => {
                  setSuggestionsOpen(false);
                  submit(event);
                }}
                role="search"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget))
                    setSuggestionsOpen(false);
                }}
              >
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
                  aria-activedescendant={
                    suggestionsOpen && activeSuggestion >= 0
                      ? `stock-option-${activeSuggestion}`
                      : undefined
                  }
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveSuggestion(-1);
                    setSuggestionsOpen(true);
                  }}
                  onFocus={() => setSuggestionsOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setSuggestionsOpen(false);
                      setActiveSuggestion(-1);
                    }
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault();
                      setSuggestionsOpen(true);
                      const next =
                        event.key === "ArrowDown"
                          ? Math.min(
                              activeSuggestion + 1,
                              suggestions.length - 1,
                            )
                          : Math.max(activeSuggestion - 1, 0);
                      setActiveSuggestion(next);
                      document
                        .getElementById(`stock-option-${next}`)
                        ?.scrollIntoView({ block: "nearest" });
                    }
                    if (
                      event.key === "Enter" &&
                      suggestionsOpen &&
                      activeSuggestion >= 0 &&
                      suggestions[activeSuggestion]
                    ) {
                      event.preventDefault();
                      setQuery(suggestions[activeSuggestion].ticker);
                      setSuggestionsOpen(false);
                      setActiveSuggestion(-1);
                    }
                  }}
                  placeholder="Search a company or symbol, e.g. Apple"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  disabled={busy}
                  required
                />
                {suggestionsOpen && !busy && (
                  <div className="company-dropdown">
                    <div className="company-dropdown-heading">
                      <span>{browsingCompanies ? "Browse companies" : "Matching companies"}</span>
                      {browsingCompanies && (
                        <div className="company-alphabet" role="group" aria-label="Filter by first letter of company name">
                          {["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((letter) => (
                            <button
                              key={letter}
                              type="button"
                              aria-pressed={companyInitial === letter}
                              onClick={() => {
                                setCompanyInitial(letter);
                                setActiveSuggestion(-1);
                              }}
                            >
                              {letter}
                            </button>
                          ))}
                        </div>
                      )}
                      <span>Symbol</span>
                    </div>
                    <div
                      key={browsingCompanies ? companyInitial : "search"}
                      id="stock-symbols"
                      role="listbox"
                      aria-label="Companies"
                      className="company-options"
                    >
                      {suggestions.map((stock, index) => (
                        <div
                          id={`stock-option-${index}`}
                          key={stock.ticker}
                          role="option"
                          aria-selected={activeSuggestion === index}
                          className={`company-option${activeSuggestion === index ? " is-active" : ""}`}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => {
                            setQuery(stock.ticker);
                            setSuggestionsOpen(false);
                            setActiveSuggestion(-1);
                          }}
                        >
                          <StockIdentity
                            ticker={stock.ticker}
                            name={stock.name}
                          />
                        </div>
                      ))}
                      {!suggestions.length && (
                        <p className="company-empty">
                          {stocks.length
                            ? browsingCompanies && companyInitial !== "All"
                              ? `No company names start with ${companyInitial}.`
                              : "No companies found. Try a company name or symbol."
                            : directoryError
                              ? "Company list could not load. Enter an exact stock code or refresh to retry."
                              : "Loading the company directory. You can also enter an exact stock code."}
                        </p>
                      )}
                      {matchingStocks.length > suggestions.length && (
                        <p className="company-empty">
                          Showing the first 40 matches. Keep typing to narrow
                          the list.
                        </p>
                      )}
                    </div>
                  </div>
                )}
                <button
                  type="submit"
                  aria-label={
                    busy ? "Preparing stock results" : "Show stock results"
                  }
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
                  {!recentSearches.length && (
                    <span>No recent searches yet</span>
                  )}
                  {recentSearches.map((ticker) => (
                    <button
                      type="button"
                      key={ticker}
                      onClick={() => {
                        setQuery(ticker);
                        setSuggestionsOpen(false);
                        setActiveSuggestion(-1);
                        inputRef.current?.focus();
                      }}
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
                    <LoadingEstimate
                      key={loadingStep.key}
                      stage={loadingStep.key}
                      fallback={loadingStep.seconds}
                    />
                  </div>
                )}
              </div>
              {error && (
                <div className="search-error" role="alert">
                  <CircleAlert size={18} />
                  <p>{error}</p>
                </div>
              )}

              {choices.length > 0 && (
                <ul
                  className="stock-matches"
                  aria-label="Choose a matching stock"
                >
                  {choices.slice(0, 8).map((stock) => (
                    <li key={stock.ticker}>
                      <button
                        type="button"
                        onClick={() => void search(stock.ticker)}
                      >
                        <StockIdentity
                          ticker={stock.ticker}
                          name={stock.name}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {result && (
                <div
                  className="stock-result"
                  key={`${result.ticker}:${result.modelType}:${result.targetKey}`}
                >
                  <div className="result-heading">
                    <div className="stock-summary-identity">
                      <div className="stock-summary-copy">
                        <div className="stock-summary-name">
                          <h2>{result.ticker}</h2>
                          <StockIdentity
                            ticker={result.ticker}
                            name={result.companyName}
                            showTicker={false}
                          />
                        </div>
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

                  <div
                    className="result-tabs"
                    role="tablist"
                    aria-label="Stock analysis"
                  >
                    {(["forecast", "risk", "team"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        id={`stock-tab-${tab}`}
                        aria-selected={activeTab === tab}
                        aria-controls={`stock-panel-${tab}`}
                        tabIndex={activeTab === tab ? 0 : -1}
                        onClick={() => selectTab(tab)}
                        onKeyDown={(event) => {
                          if (
                            ![
                              "ArrowLeft",
                              "ArrowRight",
                              "Home",
                              "End",
                            ].includes(event.key)
                          )
                            return;
                          event.preventDefault();
                          const tabs = ["forecast", "risk", "team"] as const;
                          const next =
                            event.key === "Home"
                              ? tabs[0]
                              : event.key === "End"
                                ? tabs[2]
                                : tabs[
                                    (tabs.indexOf(tab) +
                                      (event.key === "ArrowLeft" ? 2 : 1)) %
                                      tabs.length
                                  ];
                          selectTab(next);
                          document.getElementById(`stock-tab-${next}`)?.focus();
                        }}
                      >
                        {tab === "forecast"
                          ? "Forecast"
                          : tab === "risk"
                            ? "Historical risk"
                            : "Stock review"}
                      </button>
                    ))}
                  </div>
                  <div
                    className="result-panel"
                    id="stock-panel-forecast"
                    role="tabpanel"
                    aria-labelledby="stock-tab-forecast"
                    hidden={activeTab !== "forecast"}
                    tabIndex={0}
                  >
                    {modelControls}
                    {(!(
                      result.liveHistory?.saved && result.liveHistory.recordId
                    ) ||
                      saveConfirmationVisible) && (
                      <div
                        className={`save-confirmation${result.liveHistory?.saved && result.liveHistory.recordId ? " save-confirmation-success" : result.liveHistory?.saveStatus === "window_closed" ? " save-confirmation-window" : result.liveHistory ? " save-confirmation-error" : ""}`}
                        role="status"
                        aria-live="polite"
                      >
                        <div className="backtest-status-heading">
                          <strong>
                            {result.liveHistory?.saved &&
                            result.liveHistory.recordId
                              ? result.liveHistory.created
                                ? "Prediction saved to Convex"
                                : "Prediction already saved in Convex"
                              : result.liveHistory?.saveStatus === "window_closed"
                                ? "Live saving window closed"
                                : result.liveHistory
                                  ? "Prediction save not confirmed"
                                  : "Saving prediction to Convex..."}
                          </strong>
                          <button type="button" className="backtest-info-button"
                            popoverTarget={forecastStorageHelpId} aria-haspopup="dialog"
                            aria-label="How saved forecasts are stored">
                            <Info size={16} aria-hidden="true" />
                          </button>
                        </div>
                        <span>
                          {result.liveHistory?.message ??
                            "Waiting for the database confirmation."}
                        </span>
                      </div>
                    )}
                    <div id={forecastStorageHelpId} className="chart-info-popup"
                      popover="auto" role="dialog"
                      aria-label="Where your saved forecasts go">
                      <div className="chart-info-popup-heading">
                        <strong>Where your saved forecasts go</strong>
                        <button type="button" popoverTarget={forecastStorageHelpId}
                          popoverTargetAction="hide" aria-label="Close saved forecast help">×</button>
                      </div>
                      <div className="forecast-help-diagram">
                        <svg className="metric-picture" viewBox="0 0 328 166" role="img"
                          aria-label="Your forecast goes to the app server. It checks the saving window and sends the record to Convex Cloud, linked to your signed-in account.">
                          <rect width="328" height="166" rx="12" className="metric-picture-background" />
                          <g fill="currentColor" textAnchor="middle">
                            <text x="164" y="24">1. You run a forecast</text>
                            <text x="164" y="43" className="metric-picture-caption">Example · AAPL, 5 market days, +0.48%</text>
                            <text x="164" y="64">↓</text>
                            <text x="164" y="85">2. The app checks the saving window</text>
                            <text x="164" y="106">↓</text>
                            <text x="164" y="128">3. Convex Cloud stores the record</text>
                            <text x="164" y="148" className="metric-picture-caption">Linked to your signed-in account</text>
                          </g>
                        </svg>
                        <p><strong>Where it lives.</strong> Convex is the app’s online database. It stores details such as the stock, model, forecast period, estimate, and actual result when available. Sign in with the same account to see them in <strong>Saved predictions</strong>.</p>
                        <p><strong>Who can see it.</strong> The app checks your sign-in and retrieves records linked to your account. Convex encrypts stored data. Authorized project administrators can access the database.</p>
                        <p><strong>If the saving window is closed.</strong> The app skips saving this forecast. Your existing saved records remain available.</p>
                        <p><a href="https://docs.convex.dev/production/state" target="_blank" rel="noopener noreferrer">Convex data protection ↗</a></p>
                      </div>
                    </div>

                    {result.liveHistory?.saveStatus === "window_closed" &&
                      result.liveHistory.nextRecordingAt && (
                        <p className="risk-caption">
                          Next recording window:{" "}
                          {new Date(
                            result.liveHistory.nextRecordingAt,
                          ).toLocaleString()}{" "}
                          to{" "}
                          {result.liveHistory.nextRecordingBefore
                            ? new Date(
                                result.liveHistory.nextRecordingBefore,
                              ).toLocaleString()
                            : "the next market open"}{" "}
                          (your local time). Updated completed prices must be
                          available. Click Show results during that window.
                        </p>
                      )}
                    {result.processingSeconds != null && (
                      <p className="prediction-processing-time" role="status">
                        Total processing time:{" "}
                        <strong>
                          {result.processingSeconds >= 60
                            ? `${Math.floor(result.processingSeconds / 60)}m ${(result.processingSeconds % 60).toFixed(1)}s`
                            : `${result.processingSeconds.toFixed(1)}s`}
                        </strong>{" "}
                        · From Show results to confirmed save
                      </p>
                    )}
                    <div className="backtest-status-heading">
                      <p className="model-attribution">
                        Results from{" "}
                        <strong>{MODEL_LABELS[result.modelType]}</strong>
                      </p>
                      {result.modelType === "hybrid" && (
                        <button
                          type="button"
                          className="backtest-info-button"
                          popoverTarget={hybridInfoId}
                          aria-haspopup="dialog"
                          aria-label="Hybrid model information"
                        >
                          <Info size={17} />
                        </button>
                      )}
                    </div>
                    {(result.modelType !== modelType ||
                      result.targetKey !== period) && (
                      <p role="status" className="risk-caption">
                        Selection changed. Click Show results to run the
                        selected model and period.
                      </p>
                    )}
                    {result.modelType === "hybrid" && (
                      <div
                        id={hybridInfoId}
                        popover="auto"
                        role="dialog"
                        aria-label="Hybrid model information"
                        className="chart-info-popup"
                      >
                        <strong>Hybrid model information</strong>
                        <p className="risk-caption">
                          Experimental · learns blend weights from your settled
                          prediction errors.
                          {result.forecast?.hybrid && (
                            <>
                              {" "}
                              Ridge{" "}
                              {(
                                result.forecast.hybrid.ridgeWeight * 100
                              ).toFixed(0)}
                              % · Boosting{" "}
                              {(
                                (1 - result.forecast.hybrid.ridgeWeight) *
                                100
                              ).toFixed(0)}
                              % · {result.forecast.hybrid.feedbackSamples}{" "}
                              completed feedback outcomes.
                            </>
                          )}
                        </p>
                      </div>
                    )}
                    {history.length > 1 && (
                      <ForecastHistory
                        sector={stocks.find((stock) => stock.ticker === result.ticker)?.sector}
                        history={history}
                        ticker={result.ticker}
                      />
                    )}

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
                    {result.usingSavedPrices && (
                      <p className="risk-caption" role="status">
                        Price refresh failed. Showing a forecast based on saved prices. Run Show results again to retry the refresh.
                      </p>
                    )}

                    <section
                      className="model-performance"
                      aria-labelledby="model-performance-title"
                    >
                      <div className="backtest-status-heading">
                        <h3 id="model-performance-title">
                          Historical performance
                        </h3>
                        {(result.metrics?.evaluation_note ||
                          result.modelType === "hybrid") && (
                          <button
                            type="button"
                            className="backtest-info-button"
                            popoverTarget={performanceInfoId}
                            aria-haspopup="dialog"
                            aria-label="Historical performance information"
                          >
                            <Info size={17} />
                          </button>
                        )}
                      </div>
                      <div
                        id={performanceInfoId}
                        popover="auto"
                        role="dialog"
                        aria-label="Historical performance information"
                        className="chart-info-popup"
                      >
                        <strong>Historical performance information</strong>
                        {result.modelType === "self_learning_catboost" &&
                        result.metrics?.evaluation_note ? (
                          <>
                            <svg
                              className="metric-picture"
                              viewBox="0 0 328 211"
                              role="img"
                              aria-label="How CatBoost learns from past forecasts. Use 20 completed market sessions to propose a correction. Test it on 20 later sessions. Use the correction only if it gets the direction right more often and lowers average error."
                            >
                              <rect width="328" height="211" rx="12" className="metric-picture-background" />
                              <g fill="currentColor" textAnchor="middle">
                                <text x="164" y="29">Learn from 20 completed sessions</text>
                                <text x="164" y="47" className="metric-picture-caption">Compare forecasts with what actually happened</text>
                                <text x="164" y="69" aria-hidden="true">↓</text>
                                <text x="164" y="93">Test on 20 later sessions</text>
                                <text x="164" y="111" className="metric-picture-caption">Compare the proposed correction with the current one</text>
                                <text x="164" y="133" aria-hidden="true">↓</text>
                                <text x="164" y="158">Use the correction only if both improve</text>
                                <text x="164" y="181" className="metric-picture-caption">✓ More correct directions</text>
                                <text x="164" y="198" className="metric-picture-caption">✓ Smaller average forecast errors</text>
                              </g>
                            </svg>
                            {result.metrics.evaluation_note.includes("No fresh stock-specific validation") && (
                              <small>No new test results are available for this stock.</small>
                            )}
                          </>
                        ) : result.metrics?.evaluation_note && (
                          <p className="risk-caption">
                            {result.metrics.evaluation_note}
                          </p>
                        )}
                        {result.modelType === "hybrid" && (
                          <p className="risk-caption">
                            Historical tests evaluate the initial blend. Live
                            error learning is not yet validated.
                          </p>
                        )}
                      </div>
                      <div className="past-heading">
                        <h3>{MODEL_LABELS[result.modelType]} test results</h3>

                        <span>{PERIOD_LABELS[result.targetKey]}</span>
                      </div>
                      {(result.modelType === "peer_confirmed_ridge" ||
                        result.modelType === "self_learning_catboost") && (
                        <div>
                          <SavedForecastAccuracy
                            key={result.ticker + ":" + result.modelType + ":" + result.targetKey}
                            ticker={result.ticker}
                            modelType={result.modelType}
                            targetKey={result.targetKey}
                            receipt={result.liveHistory}
                            onCompare={() => navigatePage("predictions", { ticker: result.ticker, period: result.targetKey, signalDate: result.forecast?.as_of })}
                            hasHistoricalBenchmark={!!result.metrics?.research_benchmarks?.length}
                          />
                          {!!result.metrics?.research_benchmarks?.length && (
                            <>
                              <table className="peer-benchmarks">
                                <thead>
                                  <tr>
                                    <th scope="col">
                                      <span className="historical-test-label">
                                        Historical test{" "}
                                        <button
                                          type="button"
                                          className="backtest-info-button"
                                          popoverTarget={historicalTestsInfoId}
                                          aria-haspopup="dialog"
                                          aria-label="Why there are two historical tests"
                                        >
                                          <Info size={16} aria-hidden="true" />
                                        </button>
                                      </span>
                                    </th>
                                    <th scope="col">
                                      <span className="historical-test-label">
                                        Correct direction{" "}
                                        <button
                                          type="button"
                                          className="backtest-info-button"
                                          popoverTarget={
                                            directionAccuracyInfoId
                                          }
                                          aria-haspopup="dialog"
                                          aria-label="How direction accuracy is calculated"
                                        >
                                          <Info size={16} aria-hidden="true" />
                                        </button>
                                      </span>
                                      <small>Higher is better</small>
                                    </th>
                                    <th scope="col">
                                      <span className="historical-test-label">
                                        Average error{" "}
                                        <button
                                          type="button"
                                          className="backtest-info-button"
                                          popoverTarget={maeInfoId}
                                          aria-haspopup="dialog"
                                          aria-label="How average error is calculated"
                                        >
                                          <Info size={16} aria-hidden="true" />
                                        </button>
                                      </span>
                                      <small>
                                        Percentage points · Lower is better
                                      </small>
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {result.metrics.research_benchmarks.map(
                                    (row, index) => (
                                      <tr key={row.period}>
                                        <td>
                                          <strong>
                                            Historical test {index + 1}
                                          </strong>
                                          <small
                                            title={`${date(row.start)} – ${date(row.end)}`}
                                          >
                                            {benchmarkMonth(row.start)} –{" "}
                                            {benchmarkMonth(row.end)}
                                          </small>
                                        </td>
                                        <td>
                                          <strong>
                                            {percent(
                                              row.correct / row.forecasts,
                                            )}
                                          </strong>
                                          <small>
                                            {row.correct.toLocaleString(
                                              "en-US",
                                            )}{" "}
                                            of{" "}
                                            {row.forecasts.toLocaleString(
                                              "en-US",
                                            )}{" "}
                                            correct
                                          </small>
                                        </td>
                                        <td>
                                          <strong
                                            title={`Exact MAE: ${row.mae_pp.toFixed(6)} percentage points`}
                                          >
                                            {row.mae_pp.toFixed(2)}
                                          </strong>
                                        </td>
                                      </tr>
                                    ),
                                  )}
                                </tbody>
                              </table>
                              <div
                                id={historicalTestsInfoId}
                                popover="auto"
                                role="dialog"
                                aria-label="Why there are two historical tests"
                                className="chart-info-popup"
                              >
                                <strong>Why two historical tests?</strong>
                                <p>
                                  These are two historical testing windows used
                                  during model development to check predictions
                                  at different times. Historical test 1 is the
                                  older window; Historical test 2 is the more
                                  recent window.
                                </p>
                                <p>
                                  The dates show when predictions were tested.
                                  They are separate from your selected forecast
                                  duration, such as 1 trading session or 1
                                  month.
                                </p>
                                <p>
                                  The tests used different evaluation procedures
                                  and were repeatedly used during development.
                                  These research figures do not represent the
                                  selected stock's individual accuracy or
                                  current self-learning performance.
                                </p>
                              </div>
                              <div
                                id={directionAccuracyInfoId}
                                popover="auto"
                                role="dialog"
                                aria-label="How direction accuracy is calculated"
                                className="chart-info-popup"
                              >
                                <strong>Direction accuracy</strong>
                                <p>
                                  Did the model predict up or down correctly?
                                </p>
                                <p>
                                  <b>
                                    Correct directions ÷ completed predictions ×
                                    100
                                  </b>
                                </p>
                                <p>
                                  Example: 60 correct directions out of 100
                                  predictions gives 60% accuracy. Predicting +2%
                                  when the actual move is +0.5% counts as
                                  correct because both are positive.
                                </p>
                                <p>
                                  <b>Higher is better.</b> Pending predictions
                                  and unavailable actual results are excluded.
                                  An unchanged move matches only another
                                  unchanged move.
                                </p>
                              </div>
                              <div
                                id={maeInfoId}
                                popover="auto"
                                role="dialog"
                                aria-label="How average error is calculated"
                                className="chart-info-popup"
                              >
                                <strong>Average error (MAE)</strong>
                                <p>How far off was the predicted move?</p>
                                <p>
                                  <b>
                                    Sum of absolute prediction errors ÷
                                    completed predictions
                                  </b>
                                </p>
                                <p>
                                  Example: predicted +2%, actual +0.5% gives an
                                  error of 1.5 percentage points. Errors of 1.5,
                                  0.5 and 1.0 percentage points give an MAE of
                                  1.0 percentage point.
                                </p>
                                <p>
                                  <b>Lower is better.</b> Errors are measured in
                                  percentage points. Pending predictions and
                                  unavailable actual results are excluded.
                                </p>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                      <div
                        className="result-metrics"
                        hidden={
                          result.modelType === "peer_confirmed_ridge" ||
                          result.modelType === "self_learning_catboost"
                        }
                      >
                        <div>
                          <span className="metric-label">
                            Trades that made money{" "}
                            <button
                              type="button"
                              className="backtest-info-button"
                              popoverTarget={profitableTradesInfoId}
                              aria-haspopup="dialog"
                              aria-label="How profitable trades are calculated"
                            >
                              <Info size={16} aria-hidden="true" />
                            </button>
                          </span>
                          <strong>{percent(trading?.win_rate)}</strong>
                          <small>
                            {trading
                              ? `${trading.wins} made money · ${trading.losses} lost money`
                              : "No trade results"}
                          </small>
                        </div>
                        <div>
                          <span className="metric-label">
                            Overall gain or loss{" "}
                            <button
                              type="button"
                              className="backtest-info-button"
                              popoverTarget={simulatedReturnInfoId}
                              aria-haspopup="dialog"
                              aria-label="How simulated return is calculated"
                            >
                              <Info size={16} aria-hidden="true" />
                            </button>
                          </span>
                          <strong
                            className={
                              trading && trading.cumulative_return < 0
                                ? "negative"
                                : ""
                            }
                          >
                            {percent(trading?.cumulative_return, true)}
                          </strong>
                          <small>Across all practice trades, after costs</small>
                        </div>
                        <div>
                          <span className="metric-label">
                            Trades tested{" "}
                            <button
                              type="button"
                              className="backtest-info-button"
                              popoverTarget={simulatedTradesInfoId}
                              aria-haspopup="dialog"
                              aria-label="How simulated trades are counted"
                            >
                              <Info size={16} aria-hidden="true" />
                            </button>
                          </span>
                          <strong>
                            {trading?.trades.toLocaleString() ?? "—"}
                          </strong>
                          <small>
                            {trading?.trades === 0
                              ? "The model found no trades to make"
                              : trading
                                ? "Practice trades using past prices"
                                : "No trade results"}
                          </small>
                        </div>
                        <div>
                          <span className="metric-label">
                            How far off forecasts were{" "}
                            <button
                              type="button"
                              className="backtest-info-button"
                              popoverTarget={forecastErrorInfoId}
                              aria-haspopup="dialog"
                              aria-label="How average forecast error and its baseline are calculated"
                            >
                              <Info size={16} aria-hidden="true" />
                            </button>
                          </span>
                          <strong>
                            {validation?.mean_absolute_return_error != null
                              ? `${(validation.mean_absolute_return_error * 100).toFixed(2)} pp`
                              : "—"}
                          </strong>
                        </div>
                      </div>
                      <div
                        id={profitableTradesInfoId}
                        popover="auto"
                        role="dialog"
                        aria-label="How profitable trades are calculated"
                        className="chart-info-popup"
                      >
                        <strong>Trades that made money</strong>
                        {trading && testedTrades != null && testedTrades > 0 ? (
                          <svg
                            className="metric-picture"
                            viewBox="0 0 328 158"
                            role="img"
                            aria-label={` ${trading.wins} of ${testedTrades} trades made money after costs. ${percent(trading.win_rate)} were profitable.`}
                          >
                            <rect
                              width="328"
                              height="158"
                              rx="12"
                              className="metric-picture-background"
                            />
                            <g textAnchor="middle" fill="currentColor">
                              <rect
                                x="24"
                                y="43"
                                width="280"
                                height="20"
                                rx="10"
                                className="metric-picture-background"
                              />
                              <rect
                                x="24"
                                y="43"
                                width={(280 * trading.wins) / testedTrades}
                                height="20"
                                rx="10"
                                fill="#38b98b"
                              />
                              <text x="164" y="96">
                                {trading.wins.toLocaleString()} of{" "}
                                {testedTrades.toLocaleString()} made money
                              </text>
                              <text
                                className="metric-picture-caption"
                                x="164"
                                y="126"
                              >
                                {percent(trading.win_rate)} profitable after
                                costs
                              </text>
                            </g>
                          </svg>
                        ) : (
                          <p>No completed practice trades to show.</p>
                        )}
                      </div>
                      <div
                        id={simulatedReturnInfoId}
                        popover="auto"
                        role="dialog"
                        aria-label="How simulated return is calculated"
                        className="chart-info-popup"
                      >
                        <strong>Overall gain or loss</strong>
                        {dollarsAfterTrades != null ? (
                          <svg
                            className="metric-picture"
                            viewBox="0 0 328 158"
                            role="img"
                            aria-label={`A hypothetical $100 would end at ${dollarsAfterTrades}, a ${percent(netReturn, true)} change after costs.`}
                          >
                            <rect
                              width="328"
                              height="158"
                              rx="12"
                              className="metric-picture-background"
                            />
                            <g textAnchor="middle" fill="currentColor">
                              <text
                                className="metric-picture-caption"
                                x="80"
                                y="43"
                              >
                                Starting amount
                              </text>
                              <text
                                className="metric-picture-caption"
                                x="248"
                                y="43"
                              >
                                Ending amount
                              </text>
                              <text x="80" y="77">
                                $100.00
                              </text>
                              <text x="164" y="77">
                                →
                              </text>
                              <text x="248" y="77">
                                {dollarsAfterTrades}
                              </text>
                              <text x="164" y="119">
                                {percent(netReturn, true)} after costs
                              </text>
                            </g>
                          </svg>
                        ) : (
                          <p>No practice trading return to show.</p>
                        )}
                      </div>
                      <div
                        id={simulatedTradesInfoId}
                        popover="auto"
                        role="dialog"
                        aria-label="How simulated trades are counted"
                        className="chart-info-popup"
                      >
                        <strong>Trades tested</strong>
                        {testedTrades != null ? (
                          <svg
                            className="metric-picture"
                            viewBox="0 0 328 192"
                            role="img"
                            aria-label={`Each past forecast was checked. For example, if the minimum gain after costs were 0.5%, an expected gain after costs of 0.6% would count and 0.4% would be skipped. In this test, ${testedTrades} forecasts passed the rule and each counted as one practice trade.`}
                          >
                            <rect width="328" height="192" rx="12" className="metric-picture-background" />
                            <g textAnchor="middle" fill="currentColor" className="metric-picture-caption">
                              <text x="164" y="27">Check each past forecast</text>
                              <text x="164" y="51">Example minimum: 0.5% after costs</text>
                              <text x="88" y="80">0.6% after costs</text>
                              <text x="240" y="80">0.4% after costs</text>
                              <text x="88" y="103" fontWeight="700">✓ Count it</text>
                              <text x="240" y="103" fontWeight="700">× Skip it</text>
                              <path d="M24 120H304" stroke="currentColor" opacity=".2" />
                              <text x="164" y="145">Actual test · {testedTrades.toLocaleString()} forecasts qualified</text>
                              <text x="164" y="171" fontWeight="700">
                                {testedTrades.toLocaleString()} practice {testedTrades === 1 ? "trade" : "trades"}
                              </text>
                            </g>
                          </svg>
                        ) : (
                          <p>No practice trading results to show.</p>
                        )}
                      </div>
                      <div
                        id={forecastErrorInfoId}
                        popover="auto"
                        role="dialog"
                        aria-label="How average forecast error and its baseline are calculated"
                        className="chart-info-popup"
                      >
                        <strong>How far off forecasts were</strong>
                        {forecastError != null || noChangeError != null ? (
                          <svg
                            className="metric-picture"
                            viewBox="0 0 328 158"
                            role="img"
                            aria-label={`${MODEL_LABELS[result.modelType]} average forecast miss: ${formatError(forecastError)}. Predicting no change: ${formatError(noChangeError)}. Lower is better.`}
                          >
                            <rect
                              width="328"
                              height="158"
                              rx="12"
                              className="metric-picture-background"
                            />
                            <g textAnchor="middle" fill="currentColor">
                              <text
                                className="metric-picture-caption"
                                x="24"
                                y="32"
                                textAnchor="start"
                              >
                                {MODEL_LABELS[result.modelType]}
                              </text>
                              <text
                                className="metric-picture-caption"
                                x="304"
                                y="32"
                                textAnchor="end"
                              >
                                {formatError(forecastError)}
                              </text>
                              {forecastError != null && (
                                <rect
                                  x="24"
                                  y="41"
                                  width={
                                    largestError > 0
                                      ? (280 * forecastError) / largestError
                                      : 0
                                  }
                                  height="13"
                                  rx="6"
                                  fill="#629be9"
                                />
                              )}
                              <text
                                className="metric-picture-caption"
                                x="24"
                                y="84"
                                textAnchor="start"
                              >
                                Predicting no change
                              </text>
                              <text
                                className="metric-picture-caption"
                                x="304"
                                y="84"
                                textAnchor="end"
                              >
                                {formatError(noChangeError)}
                              </text>
                              {noChangeError != null && (
                                <rect
                                  x="24"
                                  y="93"
                                  width={
                                    largestError > 0
                                      ? (280 * noChangeError) / largestError
                                      : 0
                                  }
                                  height="13"
                                  rx="6"
                                  fill="currentColor"
                                  opacity=".5"
                                />
                              )}
                              <text
                                className="metric-picture-caption"
                                x="164"
                                y="137"
                              >
                                Average miss in percentage points · lower is
                                better
                              </text>
                            </g>
                          </svg>
                        ) : (
                          <p>No forecast errors to show.</p>
                        )}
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
                            Older saved report. Its pairing with the model has
                            not been verified.
                          </span>
                        </p>
                      )}
                      <p className="result-footnote">
                        Historical tests, not live trading performance.
                      </p>
                    </section>
                    {(result.modelType === "self_learning_catboost" ||
                      result.modelType === "peer_confirmed_ridge") &&
                      result.forecast?.self_learning && (
                        <section
                          className="model-performance learning-progress"
                          aria-labelledby="learning-progress-title"
                        >
                          <h3 id="learning-progress-title">
                            Learning progress
                          </h3>
                          <div
                            className="result-metrics learning-status-metrics"
                            aria-live="polite"
                          >
                            <div>
                              <span className="learning-status-label">
                                Learning status{" "}
                                <button
                                  type="button"
                                  className="backtest-info-button"
                                  popoverTarget={learningStatusInfoId}
                                  aria-haspopup="dialog"
                                  aria-label="How learning corrections are accepted"
                                >
                                  <Info size={16} aria-hidden="true" />
                                </button>
                              </span>
                              <strong>
                                {(
                                  {
                                    collecting_completed_predictions:
                                      "Collecting completed forecasts",
                                    candidate_created:
                                      "Correction ready for testing",
                                    shadow_testing: "Testing correction",
                                    promoted: "Correction accepted",
                                    rejected: "Previous correction retained",
                                  } as Record<string, string>
                                )[result.forecast.self_learning.event] ??
                                  "Collecting completed forecasts"}
                              </strong>
                            </div>
                            <div>
                              <span>Active correction</span>
                              <strong>
                                Version{" "}
                                {result.forecast.self_learning.active_version}
                              </strong>
                            </div>
                            <div>
                              <span>Completed sessions</span>
                              <strong>
                                {
                                  result.forecast.self_learning
                                    .completed_sessions
                                }
                              </strong>
                            </div>
                            <div>
                              <span>Learning / testing progress</span>
                              <strong>
                                {
                                  result.forecast.self_learning
                                    .learning_sessions
                                }
                                /20 ·{" "}
                                {result.forecast.self_learning.shadow_sessions}
                                /20
                              </strong>
                            </div>
                          </div>
                          <div
                            id={learningStatusInfoId}
                            popover="auto"
                            role="dialog"
                            aria-label="How learning corrections are accepted"
                            className="chart-info-popup"
                          >
                            <strong>Learning corrections</strong>
                            <p>
                              Corrections are accepted only when both
                              directional accuracy and MAE improve on later
                              forecasts. Updates run when this model is checked
                              with refreshed saved prices.
                            </p>
                          </div>
                          {result.forecast.self_learning.recording_note && (
                            <p className="risk-caption">
                              {result.forecast.self_learning.recording_note}
                            </p>
                          )}
                        </section>
                      )}
                  </div>
                  <div
                    className="result-panel"
                    id="stock-panel-risk"
                    role="tabpanel"
                    aria-labelledby="stock-tab-risk"
                    hidden={activeTab !== "risk"}
                    tabIndex={0}
                  >
                    {riskVisited && (
                      <HistoricalRisk
                        sector={stocks.find((stock) => stock.ticker === result.ticker)?.sector}
                        priceHistory={history}
                        key={result.ticker}
                        ticker={result.ticker}
                      />
                    )}
                  </div>
                  <div
                    className="result-panel"
                    id="stock-panel-team"
                    role="tabpanel"
                    aria-labelledby="stock-tab-team"
                    hidden={activeTab !== "team"}
                    tabIndex={0}
                  >
                    {teamVisited && (
                      <AnalysisTeamPanel key={result.ticker} ticker={result.ticker} />
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </section>
        <ResearchSidebar
          key={userId}
          open={riskOpen}
          onOpenChange={setRiskOpen}
          onDashboard={() => navigatePage("dashboard")}
          onPortfolio={() => navigatePage("portfolio")}
          onSavedPredictions={() => navigatePage("predictions")}
          onNotifications={() => navigatePage("notifications")}
          onSearchStock={openStockDashboard}
          theme={theme}
          onToggleTheme={() =>
            setTheme((current) => (current === "dark" ? "light" : "dark"))
          }
        />
      </div>
    </main>
  );
}

export default App;
