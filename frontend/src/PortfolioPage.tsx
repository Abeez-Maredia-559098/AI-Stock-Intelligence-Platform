import PortfolioDateTime from "./PortfolioDateTime";
import PortfolioSelect from "./PortfolioSelect";
import PortfolioPriceHistory from "./PortfolioPriceHistory";
import type { HoldingHistory } from "./PortfolioPriceHistory";
import PortfolioStockSearch from "./PortfolioStockSearch";
import PositionCharts, { PositionViewControls } from "./PositionCharts";
import PortfolioCharts, { PortfolioAllocation } from "./PortfolioCharts";
import { getTradeActions } from "./tradeActions";
import { StockIdentity } from "./StockIdentity";
import { useContext, useEffect, useId, useRef, useState } from "react";
import { FileUp, FolderOpen, Info, Plus, Trash2 } from "lucide-react";
import "./PortfolioPage.css";
import TradeDecision from "./TradeDecision";
import type { TradeAssessment } from "./TradeDecision";
import { availableShares, batchTradeValidation } from "./portfolioTrade";
import { StockDirectoryContext } from "./stockDirectoryContext";

type Holding = {
  symbol: string;
  shares: string | number;
  avgPrice: string | number;
  purchaseDateTime?: string;
  priceMethod?: string;
};
type Position = Holding & {
  company: string;
  currentPrice: number;
  currentValue: number;
  profitLoss: number;
  returnPct: number | null;
  weightPct: number;
};
export type Analysis = {
  priceHistory?: HoldingHistory[];
  historyMissing?: string[];
  priceDate: string;
  holdings: Position[];
  summary: {
    holdingsCount: number;
    totalValue: number;
    totalCost: number;
    profitLoss: number;
    returnPct: number | null;
    effectiveHoldings: number;
  };
  findings: { severity: string; message: string }[];
  note: string;
};
type TradeRow = { id: number; action: string; symbol: string; shares: string };
type TradeResult = {
  assessment?: TradeAssessment;
  action: string;
  symbol: string;
  shares: number;
  price: number;
  priceDate: string;
  tradeValue: number;
  cashFlow: number;
  realizedProfitLoss: number | null;
};
export type Simulation = {
  before: Analysis;
  after: Analysis;
  trades: TradeResult[];
  summary: {
    tradeCount: number;
    totalBuyValue: number;
    totalSellValue: number;
    netCashFlow: number;
    realizedProfitLoss: number;
  };
  note: string;
};
type Props = {
  userId: string;
  fetcher: (url: string, options?: RequestInit) => Promise<Response>;
};
const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );
const percent = (value: number | null) =>
  value == null ? "—" : `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
const emptyHolding = () => ({
  symbol: "",
  shares: "1",
  avgPrice: "",
  purchaseDateTime: "",
});

export default function PortfolioPage({ userId, fetcher }: Props) {
  const simulationInfoId = useId();
  const tradeHelpId = useId();
  const holdingHelpId = useId();
  const storageKey = `northstar-portfolio:${userId}`;
  const [holdings, setHoldings] = useState<Holding[]>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(storageKey) || "null",
      ) as unknown;
      if (
        Array.isArray(saved) &&
        saved.length > 0 &&
        saved.length <= 100 &&
        saved.every(
          (row) =>
            row &&
            typeof row.symbol === "string" &&
            ["string", "number"].includes(typeof row.shares) &&
            ["string", "number"].includes(typeof row.avgPrice),
        )
      )
        return saved;
    } catch {
      /* A portfolio can still be entered when browser storage is unavailable. */
    }
    return [{ symbol: "AAPL", shares: "10", avgPrice: "200" }];
  });
  const [importedFileName, setImportedFileName] = useState<string>(() => {
    try {
      return localStorage.getItem(`${storageKey}:filename`) || "";
    } catch {
      return "";
    }
  });
  const [trades, setTrades] = useState<TradeRow[]>([
    { id: 1, action: "BUY", symbol: "", shares: "1" },
  ]);
  const nextTradeId = useRef(2);
  const addedTradeRef = useRef<HTMLDivElement | null>(null);
  const scrollToAddedTrade = useRef(false);
  useEffect(() => {
    if (scrollToAddedTrade.current) {
      scrollToAddedTrade.current = false;
      const row = addedTradeRef.current;
      row?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "nearest",
      });
      row
        ?.querySelector<HTMLButtonElement>("button[role=combobox]")
        ?.focus({ preventScroll: true });
    }
  }, [trades.length]);
  const addedHoldingRef = useRef<HTMLDivElement | null>(null);
  const scrollToAddedHolding = useRef(false);
  useEffect(() => {
    if (scrollToAddedHolding.current) {
      scrollToAddedHolding.current = false;
      const row = addedHoldingRef.current;
      row?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "nearest",
      });
      row
        ?.querySelector<HTMLInputElement>("input[role=combobox]")
        ?.focus({ preventScroll: true });
    }
  }, [holdings.length]);
  const stockDirectory = useContext(StockDirectoryContext);
  const portfolioStocks = [
    ...new Set(
      holdings
        .filter(
          (row) =>
            Number(row.shares) > 0 && Number.isFinite(Number(row.shares)),
        )
        .map((row) => row.symbol.trim().toUpperCase().replaceAll(".", "-"))
        .filter((symbol) => /^[A-Z][A-Z0-9-]{0,14}$/.test(symbol)),
    ),
  ];
  function changeTrade(id: number, update: Partial<TradeRow>) {
    setTrades(
      trades.map((row) => {
        if (row.id !== id) return row;
        const next = { ...row, ...update };
        if (
          next.action === "SELL" &&
          next.symbol &&
          availableShares(holdings, next.symbol) <= 0
        ) {
          next.symbol = "";
          next.shares = "1";
        }
        if (next.symbol && next.shares !== "") {
          const limit =
            next.action === "BUY"
              ? 1000
              : availableShares(holdings, next.symbol);
          next.shares = String(
            Math.max(
              Math.min(1, limit),
              Math.min(Number(next.shares) || 1, limit),
            ),
          );
        }
        return next;
      }),
    );
    setSimulation(null);
    setSimulationError("");
  }
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [simulation, setSimulation] = useState<Simulation | null>(null);
  const [simulationChartInside, setSimulationChartInside] = useState(false);
  const [simulationStock, setSimulationStock] = useState<{
    result: Simulation;
    symbol: string;
  } | null>(null);
  const [simulationError, setSimulationError] = useState("");
  const simulationErrorRef = useRef<HTMLParagraphElement | null>(null);
  const simulationHeadingRef = useRef<HTMLHeadingElement | null>(null);
  useEffect(() => {
    if (simulationError)
      simulationErrorRef.current?.scrollIntoView({ block: "nearest" });
    else if (simulation)
      simulationHeadingRef.current?.scrollIntoView({ block: "nearest" });
  }, [simulationError, simulation]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const requestRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      requestRef.current?.abort();
    };
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(holdings));
    } catch {
      /* Storage is optional. */
    }
  }, [holdings, storageKey]);

  function changeHoldings(next: Holding[]) {
    setHoldings(next);
    setTrades((rows) =>
      rows.map((row) => {
        const owned = availableShares(next, row.symbol);
        return row.action === "BUY" || owned > 0
          ? {
              ...row,
              shares: String(
                Math.min(
                  Number(row.shares) || 1,
                  row.action === "BUY" ? 1000 : owned,
                ),
              ),
            }
          : { ...row, symbol: "", shares: "1" };
      }),
    );
    setAnalysis(null);
    setSimulation(null);
    setSimulationError("");
    setError("");
    setMessage("");
  }
  function changeRow(index: number, key: keyof Holding, value: string) {
    changeHoldings(
      holdings.map((row, i) => (i === index ? { ...row, [key]: value } : row)),
    );
  }
  async function request<T>(action: string, body: unknown): Promise<T> {
    if (!mountedRef.current)
      throw new DOMException("Page closed", "AbortError");
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    const response = await fetcher(`/api/portfolio/${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const payload = await response.json();
    if (!response.ok)
      throw new Error(
        payload.error || "Portfolio request could not be completed.",
      );
    if (!mountedRef.current || controller.signal.aborted)
      throw new DOMException("Request cancelled", "AbortError");
    return payload as T;
  }
  async function run(kind: "analyze" | "simulate") {
    setSimulationError("");
    if (kind === "simulate") {
      const issue = batchTradeValidation(holdings, trades);
      if (issue) {
        setSimulation(null);
        setError("");
        setSimulationError(issue);
        return;
      }
    }
    setBusy(kind);
    setError("");
    setMessage("");
    if (kind === "simulate") setSimulation(null);
    else {
      setAnalysis(null);
      setSimulation(null);
    }
    try {
      const pricedHoldings = holdings.map((row) => ({
        ...row,
        priceMethod: row.priceMethod || "actual",
      }));
      if (kind === "analyze") {
        setAnalysis(
          await request<Analysis>(kind, { holdings: pricedHoldings }),
        );
        setMessage("Portfolio analysis completed using saved closing prices.");
      } else
        setSimulation(
          await request<Simulation>(kind, {
            holdings: pricedHoldings,
            trades: trades.map(({ action, symbol, shares }) => ({
              action,
              symbol,
              shares,
            })),
          }),
        );
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === "AbortError")) {
        const message =
          reason instanceof Error
            ? reason.message
            : "Portfolio request failed.";
        if (kind === "simulate") setSimulationError(message);
        else setError(message);
      }
    } finally {
      if (mountedRef.current) setBusy(null);
    }
  }
  async function importFile(file?: File) {
    if (!file) return;
    setError("");
    setMessage("");
    if (!/\.(xlsx|xls|csv)$/i.test(file.name) || file.size > 2 * 1024 * 1024) {
      setError("Choose an .xlsx, .xls or .csv file no larger than 2 MB.");
      return;
    }
    setBusy("import");
    try {
      const content = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("The file could not be read."));
        reader.onload = () => resolve(String(reader.result).split(",")[1]);
        reader.readAsDataURL(file);
      });
      const result = await request<{
        holdings: Holding[];
        rejected: { row: number; reason: string }[];
        importedRows: number;
      }>("import", { fileName: file.name, content });
      changeHoldings(result.holdings);
      setImportedFileName(file.name);
      try {
        localStorage.setItem(`${storageKey}:filename`, file.name);
      } catch {
        /* File metadata storage is optional. */
      }
      setMessage(
        `Loaded ${result.holdings.length} holdings from ${file.name}.${result.rejected.length ? " Skipped rows: " + result.rejected.map((r) => `${r.row} (${r.reason})`).join("; ") : ""}`,
      );
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === "AbortError"))
        setError(reason instanceof Error ? reason.message : "Import failed.");
    } finally {
      if (mountedRef.current) setBusy(null);
    }
  }

  return (
    <div className="portfolio-page">
      <div className="portfolio-title">
        <FolderOpen size={27} aria-hidden="true" />
        <div>
          <p className="portfolio-eyebrow">Portfolio intelligence</p>
          <h1>Portfolio Analysis</h1>
        </div>
      </div>
      <p className="portfolio-description">
        Upload an Excel/CSV portfolio or enter holdings to review value,
        profit/loss, concentration, diversification and hypothetical trades.
      </p>
      <div className="portfolio-file-box">
        <div>
          <h2>Upload Portfolio File</h2>
          {importedFileName && (
            <p className="portfolio-imported-file" role="status">
              Imported file:{" "}
              <strong title={importedFileName}>{importedFileName}</strong>
            </p>
          )}
          <p>Supported: .xlsx, .xls and .csv · up to 2 MB</p>
          <p>
            Expected columns: Symbol, Shares, PriceMethod, PurchaseDateTime,
            ActualPricePaid (optional)
          </p>
          <p>
            Use the first worksheet for Excel files. PriceMethod: actual or
            daily. PurchaseDateTime uses New York time; actual prices are
            optional. Legacy AvgPrice files are supported.
          </p>
        </div>
        <label
          className={`portfolio-secondary-button${busy ? " is-disabled" : ""}`}
        >
          <FileUp size={18} aria-hidden="true" />
          Select Portfolio File
          <input
            aria-label="Select Portfolio File"
            type="file"
            accept=".xlsx,.xls,.csv"
            disabled={!!busy}
            onChange={(event) => {
              void importFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
      </div>
      {error && (
        <p className="portfolio-error" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p
          className={`portfolio-message${message.startsWith("Loaded ") ? " portfolio-import-message" : ""}`}
          role="status"
        >
          {message}
        </p>
      )}
      <section
        className="portfolio-editor"
        aria-labelledby="portfolio-holdings-title"
      >
        <div className="portfolio-section-heading">
          <h2 id="portfolio-holdings-title">Holdings</h2>
          <div className="position-view-actions">
            <button
              type="button"
              className="backtest-info-button"
              popoverTarget={holdingHelpId}
              aria-haspopup="dialog"
              aria-label="Holdings instructions"
            >
              <Info size={17} />
            </button>
            <button
              className="portfolio-primary-button"
              disabled={!!busy || holdings.length >= 100}
              onClick={() => {
                scrollToAddedHolding.current = true;
                changeHoldings([...holdings, emptyHolding()]);
              }}
            >
              <Plus size={16} aria-hidden="true" />
              Add Holding
            </button>
          </div>
        </div>
        <div
          id={holdingHelpId}
          popover="auto"
          role="dialog"
          aria-label="Holdings instructions"
          className="chart-info-popup"
        >
          <strong>Holdings instructions</strong>
          <p className="portfolio-help">
            Up to 100 holdings. Purchase times use New York time. Daily-close
            estimates ignore the purchase time and may be unavailable for
            non-trading dates. Enter an actual price for accurate cost-basis
            calculations. The draft is saved in this browser for your signed-in
            account; files are processed in memory.
          </p>
        </div>
        <div
          className={`portfolio-holdings${holdings.length > 5 ? " is-scrollable" : ""}`}
          tabIndex={holdings.length > 5 ? 0 : undefined}
          role="region"
          aria-label="Portfolio holdings; scroll for additional holdings"
        >
          {holdings.map((row, index) => (
            <div
              className="portfolio-holding-row"
              ref={index === holdings.length - 1 ? addedHoldingRef : undefined}
              key={index}
            >
              <PortfolioStockSearch
                value={row.symbol}
                index={index}
                disabled={!!busy}
                onChange={(symbol) => changeRow(index, "symbol", symbol)}
              />
              <label>
                Shares
                <input
                  aria-label={`Holding ${index + 1} shares`}
                  type="number"
                  min="0.000001"
                  max="1000000000"
                  step="any"
                  disabled={!!busy}
                  value={row.shares}
                  onChange={(e) => changeRow(index, "shares", e.target.value)}
                />
              </label>
              <div className="portfolio-price-entry">
                <label>
                  Purchase price method
                  <PortfolioSelect
                    disabled={!!busy}
                    value={row.priceMethod || "actual"}
                    onChange={(e) =>
                      changeRow(index, "priceMethod", e.target.value)
                    }
                  >
                    <option value="actual">Actual price paid (optional)</option>
                    <option value="daily">Daily-close estimate only</option>
                  </PortfolioSelect>
                </label>
                <label>
                  Purchase date &amp; time (New York)
                  <PortfolioDateTime
                    label={`Holding ${index + 1} purchase date and time`}
                    disabled={!!busy}
                    value={row.purchaseDateTime || ""}
                    onChange={(value) =>
                      changeRow(index, "purchaseDateTime", value)
                    }
                  />
                </label>
                {(row.priceMethod || "actual") === "actual" && (
                  <label>
                    Actual price paid per share (optional)
                    <input
                      type="number"
                      min="0"
                      max="1000000000"
                      step="any"
                      disabled={!!busy}
                      value={row.avgPrice}
                      onChange={(e) =>
                        changeRow(index, "avgPrice", e.target.value)
                      }
                      placeholder="Blank: estimate from daily close"
                    />
                  </label>
                )}
                <small className="portfolio-help">
                  {(row.priceMethod || "actual") === "daily" ||
                  row.avgPrice === ""
                    ? "Estimated from the purchase date’s daily close; time is ignored. Profit/loss will be approximate."
                    : "Uses your entered purchase price."}
                </small>
              </div>
              <button
                className="portfolio-remove-button"
                aria-label={`Remove holding ${index + 1}`}
                disabled={!!busy || holdings.length === 1}
                onClick={() =>
                  changeHoldings(holdings.filter((_, i) => i !== index))
                }
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
        <button
          className="portfolio-primary-button"
          disabled={!!busy}
          onClick={() => void run("analyze")}
        >
          {busy === "analyze" ? "Analyzing…" : "Analyze Portfolio"}
        </button>
      </section>
      {analysis && <PortfolioResults data={analysis} />}
      <section
        className="portfolio-simulator"
        aria-labelledby="portfolio-simulator-title"
      >
        <div className="portfolio-section-heading">
          <h2 id="portfolio-simulator-title">What-If Trade Simulator</h2>
          <div className="position-view-actions">
            <button
              type="button"
              className="backtest-info-button"
              popoverTarget={tradeHelpId}
              aria-haspopup="dialog"
              aria-label="Trade simulator instructions"
            >
              <Info size={17} />
            </button>
            <button
              type="button"
              className="portfolio-secondary-button"
              disabled={
                !!busy ||
                trades.length >=
                  Math.min(100, Object.keys(stockDirectory).length)
              }
              onClick={() => {
                scrollToAddedTrade.current = true;
                setTrades([
                  ...trades,
                  {
                    id: nextTradeId.current++,
                    action: "BUY",
                    symbol: "",
                    shares: "1",
                  },
                ]);
                setSimulation(null);
                setSimulationError("");
              }}
            >
              <Plus size={16} aria-hidden="true" />
              Add Trade
            </button>
          </div>
        </div>
        <div
          id={tradeHelpId}
          popover="auto"
          role="dialog"
          aria-label="Trade simulator instructions"
          className="chart-info-popup"
        >
          <strong>Trade simulator instructions</strong>
          <p>
            BUY any listed S&P 500 stock, or SELL stocks from your holdings.
            Simulate one or more trades together. Your entered holdings stay
            unchanged.
          </p>
          <p id="portfolio-trade-help" className="portfolio-help">
            Each stock can be selected once. Shares start at 1. BUY trades allow
            up to 1,000 shares. SELL trades are limited to the shares you
            currently hold.
          </p>
        </div>

        <div className="portfolio-trade-list">
          {trades.map((trade, index) => {
            const owned = availableShares(holdings, trade.symbol);
            const limit = trade.action === "BUY" ? 1000 : owned;
            return (
              <div
                className="portfolio-trade-row portfolio-basket-row"
                ref={index === trades.length - 1 ? addedTradeRef : undefined}
                key={trade.id}
              >
                <label>
                  Action
                  <PortfolioSelect
                    aria-label={`Trade ${index + 1} action`}
                    disabled={!!busy}
                    value={trade.action}
                    onChange={(e) =>
                      changeTrade(trade.id, { action: e.target.value })
                    }
                  >
                    <option>BUY</option>
                    <option>SELL</option>
                  </PortfolioSelect>
                </label>
                <label>
                  {trade.action === "BUY" ? "S&P 500 stock" : "Portfolio stock"}
                  <PortfolioSelect
                    aria-label={`Trade ${index + 1} portfolio stock`}
                    disabled={
                      !!busy ||
                      (trade.action === "SELL"
                        ? !portfolioStocks.length
                        : !Object.keys(stockDirectory).length)
                    }
                    value={trade.symbol}
                    onChange={(e) =>
                      changeTrade(trade.id, {
                        symbol: e.target.value,
                        shares: String(
                          Math.min(
                            1,
                            trade.action === "BUY"
                              ? 1000
                              : availableShares(holdings, e.target.value),
                          ) || 1,
                        ),
                      })
                    }
                  >
                    <option value="">
                      {trade.action === "BUY"
                        ? "Select an S&P 500 stock"
                        : "Select a portfolio stock"}
                    </option>
                    {(trade.action === "BUY"
                      ? Object.keys(stockDirectory).sort()
                      : portfolioStocks
                    ).map((symbol) => {
                      const company = stockDirectory[symbol];
                      return (
                        <option
                          key={symbol}
                          value={symbol}
                          disabled={trades.some(
                            (row) =>
                              row.id !== trade.id && row.symbol === symbol,
                          )}
                        >
                          {symbol} ·{" "}
                          {company?.name && company.name !== symbol
                            ? company.name
                            : "Company name unavailable"}{" "}
                          · {company?.sector || "Sector unavailable"}
                        </option>
                      );
                    })}
                  </PortfolioSelect>
                </label>
                <label>
                  Shares
                  <input
                    aria-label={`Trade ${index + 1} shares`}
                    aria-describedby={`trade-${trade.id}-limit`}
                    type="number"
                    min={limit > 0 ? Math.min(1, limit) : 1}
                    max={limit || 1}
                    step={limit > 0 && limit < 1 ? "any" : "1"}
                    disabled={!!busy || !trade.symbol}
                    value={trade.shares}
                    onChange={(e) => {
                      const value = e.target.value;
                      changeTrade(trade.id, {
                        shares:
                          value === ""
                            ? ""
                            : String(
                                Math.max(
                                  Math.min(1, limit),
                                  Math.min(Number(value) || 1, limit),
                                ),
                              ),
                      });
                    }}
                  />
                  <small
                    id={`trade-${trade.id}-limit`}
                    className="portfolio-trade-limit"
                  >
                    {trade.symbol
                      ? `Limit: ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(limit)} shares`
                      : "Select a stock first"}
                  </small>
                </label>
                <button
                  type="button"
                  className="portfolio-remove-button"
                  aria-label={`Remove trade ${index + 1}`}
                  disabled={!!busy || trades.length === 1}
                  onClick={() => {
                    setTrades(trades.filter((row) => row.id !== trade.id));
                    setSimulation(null);
                    setSimulationError("");
                  }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
        {!portfolioStocks.length && (
          <p className="portfolio-help">
            Add holdings with a valid symbol and positive shares before
            selecting trades.
          </p>
        )}
        <button
          type="button"
          className="portfolio-primary-button"
          disabled={!!busy || !portfolioStocks.length}
          onClick={() => void run("simulate")}
        >
          {busy === "simulate"
            ? "Simulating…"
            : trades.length > 1
              ? "Simulate Trades"
              : "Simulate Trade"}
        </button>
        {simulationError && (
          <p
            id="portfolio-simulation-error"
            ref={simulationErrorRef}
            className="portfolio-error"
            role="alert"
          >
            {simulationError}
          </p>
        )}
        {simulation && (
          <div className="portfolio-simulation-results" role="status">
            <div className="backtest-status-heading">
              <h3 ref={simulationHeadingRef}>
                Hypothetical portfolio simulation ·{" "}
                {simulation.summary.tradeCount}{" "}
                {simulation.summary.tradeCount === 1 ? "trade" : "trades"}
              </h3>
              <div className="position-view-actions">
                <button
                  type="button"
                  className="portfolio-secondary-button"
                  onClick={(event) => {
                    const section = event.currentTarget.closest(
                      ".portfolio-simulation-results",
                    );
                    if (section)
                      void import("./portfolioPdf")
                        .then((module) =>
                          module.downloadTradeSimulation(simulation, section),
                        )
                        .catch(() =>
                          setSimulationError(
                            "Could not download the simulation PDF. Try again.",
                          ),
                        );
                  }}
                >
                  Download simulation PDF
                </button>
                <button
                  type="button"
                  className="backtest-info-button"
                  popoverTarget={simulationInfoId}
                  aria-haspopup="dialog"
                  aria-label="Simulation information"
                >
                  <Info size={17} />
                </button>
              </div>
            </div>
            <div
              id={simulationInfoId}
              popover="auto"
              role="dialog"
              aria-label="Simulation information"
              className="chart-info-popup"
            >
              <strong>Simulation information</strong>
              <p>{simulation.note}</p>
              <p className="portfolio-help">
                Allocation uses stock value only. Cash, fees and taxes are
                excluded; allocation changes do not measure investment
                performance.
              </p>
            </div>
            <p>
              Common saved close: {simulation.before.priceDate} · Purchases:{" "}
              {money(simulation.summary.totalBuyValue)} ·{" "}
              {simulation.before.summary.holdingsCount ===
              simulation.after.summary.holdingsCount
                ? `${simulation.before.summary.holdingsCount} holdings`
                : `${simulation.before.summary.holdingsCount} holdings before · ${simulation.after.summary.holdingsCount} holdings after`}
            </p>

            <div className="portfolio-metrics portfolio-trade-summary">
              <div>
                <span>Sales</span>
                <strong>{money(simulation.summary.totalSellValue)}</strong>
              </div>
              <div>
                <span>
                  Net cash{" "}
                  {simulation.summary.netCashFlow >= 0
                    ? "received"
                    : "required"}
                </span>
                <strong>
                  {money(Math.abs(simulation.summary.netCashFlow))}
                </strong>
              </div>
              <div>
                <span>Before all trades</span>
                <strong>{money(simulation.before.summary.totalValue)}</strong>
              </div>
              <div>
                <span>After all trades</span>
                <strong>{money(simulation.after.summary.totalValue)}</strong>
              </div>
            </div>
            <div
              className="portfolio-chart-grid"
              onPointerOver={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest(".portfolio-chart-card")
                )
                  setSimulationChartInside(true);
              }}
              onPointerOut={(event) => {
                const card =
                  event.target instanceof Element
                    ? event.target.closest(".portfolio-chart-card")
                    : null;
                if (
                  card &&
                  !(
                    event.relatedTarget instanceof Node &&
                    card.contains(event.relatedTarget)
                  )
                ) {
                  setSimulationStock(null);
                  setSimulationChartInside(false);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setSimulationStock(null);
              }}
            >
              <PortfolioAllocation
                tradeActions={getTradeActions(simulation.trades)}
                title="Allocation before trades"
                active={
                  simulationStock?.result === simulation
                    ? simulationStock.symbol
                    : null
                }
                onSelect={(symbol) =>
                  setSimulationStock({ result: simulation, symbol })
                }
                highlighted={
                  simulationChartInside
                    ? []
                    : simulation.trades.map((trade) => trade.symbol)
                }
                holdings={simulation.before.holdings}
              />
              <PortfolioAllocation
                tradeActions={getTradeActions(simulation.trades)}
                title="Allocation after trades"
                active={
                  simulationStock?.result === simulation
                    ? simulationStock.symbol
                    : null
                }
                onSelect={(symbol) =>
                  setSimulationStock({ result: simulation, symbol })
                }
                highlighted={
                  simulationChartInside
                    ? []
                    : simulation.trades.map((trade) => trade.symbol)
                }
                holdings={[
                  ...simulation.after.holdings,
                  ...simulation.before.holdings
                    .filter(
                      (row) =>
                        simulation.trades.some(
                          (trade) => trade.symbol === row.symbol,
                        ) &&
                        !simulation.after.holdings.some(
                          (after) => after.symbol === row.symbol,
                        ),
                    )
                    .map((row) => ({ ...row, currentValue: 0 })),
                ]}
              />
            </div>

            <div className="portfolio-basket-decisions">
              {simulation.trades.map((trade, index) => (
                <details
                  key={trade.symbol}
                  open={simulation.trades.length === 1}
                >
                  <summary className="trade-review-row">
                    <span className="trade-review-number">{index + 1}</span>
                    <span
                      className="trade-review-action"
                      data-action={trade.action}
                    >
                      {trade.action}
                    </span>
                    <span className="trade-review-stock">
                      <strong>{trade.symbol}</strong>
                      <small>
                        {stockDirectory[trade.symbol]?.name || trade.symbol} ·{" "}
                        {stockDirectory[trade.symbol]?.sector ||
                          "Sector unavailable"}
                      </small>
                    </span>
                    <span className="trade-review-shares">
                      {trade.shares} shares
                    </span>
                    <strong className="trade-review-value">
                      {money(trade.tradeValue)}
                    </strong>
                  </summary>
                  <p>
                    Saved close: {money(trade.price)} · Cash{" "}
                    {trade.cashFlow >= 0 ? "received" : "required"}:{" "}
                    {money(Math.abs(trade.cashFlow))}
                  </p>
                  {trade.realizedProfitLoss != null && (
                    <p>
                      Hypothetical realized profit/loss:{" "}
                      {money(trade.realizedProfitLoss)}
                    </p>
                  )}
                  {trade.assessment && (
                    <TradeDecision
                      assessment={trade.assessment}
                      ticker={trade.symbol}
                    />
                  )}
                </details>
              ))}
            </div>
            <PortfolioResults
              data={simulation.after}
              simulated={simulation.trades}
              title="After all hypothetical trades"
            />
          </div>
        )}
      </section>
    </div>
  );
}

function PortfolioResults({
  data,
  title = "Portfolio Analysis Results",
  simulated = [],
}: {
  data: Analysis;
  title?: string;
  simulated?: TradeResult[];
}) {
  const [view, setView] = useState("chart");
  const [inside, setInside] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const tradeActions = getTradeActions(simulated);
  const highlighted = inside ? [] : [...tradeActions.keys()];
  return (
    <section
      className="portfolio-results"
      onPointerOver={(event) => {
        if (
          event.target instanceof Element &&
          event.target.closest(".portfolio-chart-card")
        )
          setInside(true);
      }}
      onPointerOut={(event) => {
        const card =
          event.target instanceof Element
            ? event.target.closest(".portfolio-chart-card")
            : null;
        if (
          card &&
          !(
            event.relatedTarget instanceof Node &&
            card.contains(event.relatedTarget)
          )
        ) {
          setInside(false);
          setActive(null);
        }
      }}
    >
      <div className="position-view-heading">
        <h2>{title}</h2>
        <div className="position-view-actions">
          {!simulated.length && <PortfolioPdfButton data={data} />}
          <PositionViewControls
            view={view}
            setView={setView}
            note={data.note}
          />
        </div>
      </div>
      <p>Common saved closing date: {data.priceDate}</p>
      {simulated.length > 0 && (
        <ul className="portfolio-trade-summary" aria-label="Simulated trades">
          {simulated.map((trade) => (
            <li key={trade.symbol}>
              <span
                className="portfolio-trade-badge"
                data-action={trade.action}
              >
                {trade.action}
              </span>{" "}
              <strong>{trade.symbol}</strong> · {trade.shares}{" "}
              {trade.shares === 1 ? "share" : "shares"}
            </li>
          ))}
        </ul>
      )}
      <div className="portfolio-metrics">
        {[
          ["Current value", money(data.summary.totalValue)],
          ["Total cost", money(data.summary.totalCost)],
          ["Overall Profit / loss", money(data.summary.profitLoss)],
          ["Overall Return", percent(data.summary.returnPct)],
        ].map(([label, value]) => (
          <div
            key={label}
            data-result={
              label === "Overall Profit / loss"
                ? data.summary.profitLoss > 0
                  ? "gain"
                  : data.summary.profitLoss < 0
                    ? "loss"
                    : undefined
                : label === "Overall Return" && data.summary.returnPct != null
                  ? data.summary.returnPct > 0
                    ? "gain"
                    : data.summary.returnPct < 0
                      ? "loss"
                      : undefined
                  : undefined
            }
          >
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      {data.priceHistory && (
        <div data-pdf-chart-view hidden={view !== "chart"}>
          <PortfolioPriceHistory
            series={data.priceHistory}
            missing={data.historyMissing || []}
          />
        </div>
      )}
      <PortfolioCharts
        tradeActions={tradeActions}
        active={active}
        onSelect={(symbol) => setActive(symbol || null)}
        highlighted={highlighted}
        holdings={data.holdings}
      />
      <PositionCharts
        tradeActions={tradeActions}
        active={active}
        onSelect={setActive}
        highlighted={highlighted}
        holdings={data.holdings}
        view={view}
      >
        <div
          className="portfolio-results-scroll"
          tabIndex={0}
          role="region"
          aria-label={title + " positions"}
        >
          <table>
            <thead>
              <tr>
                <th>Stock</th>
                <th>Shares</th>
                <th>Average price</th>
                <th>Current price</th>
                <th>Current value</th>
                <th>P&amp;L</th>
                <th>Return</th>
                <th>Weight</th>
              </tr>
            </thead>
            <tbody>
              {data.holdings.map((row) => (
                <tr key={row.symbol}>
                  <th scope="row">
                    <StockIdentity ticker={row.symbol} name={row.company} />
                  </th>
                  <td>{row.shares}</td>
                  <td>{money(Number(row.avgPrice))}</td>
                  <td>{money(row.currentPrice)}</td>
                  <td>{money(row.currentValue)}</td>
                  <td>{money(row.profitLoss)}</td>
                  <td>{percent(row.returnPct)}</td>
                  <td>{row.weightPct.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data.holdings.length && (
            <p>No stock holdings remain after this hypothetical trade.</p>
          )}
        </div>
      </PositionCharts>
      <p>Effective holdings: {data.summary.effectiveHoldings.toFixed(2)}</p>
      {data.findings.length > 0 && (
        <ul className="portfolio-findings">
          {data.findings.map((finding, i) => (
            <li key={i}>{finding.message}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

function PortfolioPdfButton({ data }: { data: Analysis }) {
  const [error, setError] = useState("");
  async function download(section: Element) {
    setError("");
    try {
      const { downloadPortfolioAnalysis } = await import("./portfolioPdf");
      await downloadPortfolioAnalysis(data, section);
    } catch {
      setError("Could not download the analysis PDF. Try again.");
    }
  }
  return (
    <>
      <button
        type="button"
        className="portfolio-secondary-button"
        onClick={(event) => {
          const section = event.currentTarget.closest(".portfolio-results");
          if (section) void download(section);
        }}
      >
        Download analysis PDF
      </button>
      {error && <span role="alert">{error}</span>}
    </>
  );
}
