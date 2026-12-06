import { loadStockDirectory } from "./stockDirectoryLoader";
import { StockIdentity } from "./StockIdentity";
import { useEffect, useId, useState } from "react";
import { Info, Search } from "lucide-react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
import { RiskSort } from "./MarketWatch";
import { toggleComparison } from "./indicatorRanking";
import "./InvestmentRiskWatch.css";

type Factor = {
  id: string;
  label: string;
  value: number | null;
  unit: string;
  weight: number;
  risk: number | null;
  explanation: string;
};
type Row = {
  ticker: string;
  asOf: string;
  from: string;
  sessions: number;
  status: string;
  coverage: number;
  score: number | null;
  level: string;
  factors: Factor[];
  issues?: { code: string; message: string }[];
  fullHistoryChecked?: boolean;
  requiredSessions?: number;
  windows?: Record<string, Window>;
};
type Window = Pick<
  Row,
  | "asOf"
  | "from"
  | "sessions"
  | "status"
  | "coverage"
  | "score"
  | "level"
  | "issues"
  | "requiredSessions"
> & { factors: Pick<Factor, "id" | "value" | "risk">[] };
type Scan = {
  version: string;
  expectedSession: string;
  updatedAt: string;
  universe: string[];
  processed: number;
  complete: boolean;
  rows: Row[];
  unavailable: string[];
  recoveryAt?: string;
  recoveryAttempted?: number;
  recoveryRecovered?: number;
};
type Payload = { scan: Scan | null; expectedSession: string; version: string };
type Filing = { url?: string; end?: string; filed?: string };
type Financials = {
  status: string;
  note: string;
  sector?: string | null;
  coverage?: { available: number; total: number; missing: string[] };
  observations: {
    metric: string;
    label?: string;
    unit?: string;
    displayValue?: string | null;
    value: number;
    explanation: string;
    fresh: boolean;
    flag: boolean;
    periodEnd: string | null;
    source: Filing | Filing[];
  }[];
  warnings: string[];
};
const value = (factor?: Factor) =>
  factor?.value == null
    ? "Unknown"
    : factor.unit === "percent"
      ? `${(factor.value * 100).toFixed(1)}%`
      : factor.unit === "usd"
        ? new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            notation: "compact",
          }).format(factor.value)
        : factor.value.toFixed(2);
const metric = (row: Row, id: string) =>
  value(row.factors.find((f) => f.id === id));
const tone = (row: Row) =>
  row.score == null ? "unknown" : row.level.toLowerCase();

const factorHelp: Record<
  string,
  { title: string; meaning: string; example: string; scale: string }
> = {
  volatility: {
    title: "How much daily price changes vary",
    meaning:
      "Compares each closing price with the day before, then measures how different those daily changes are. The result is shown on a yearly scale.",
    example:
      "Calculate each day’s percentage change from the previous close. Use standard deviation to measure how much those daily changes varied, then multiply by √252. A daily standard deviation of 1% gives about 15.9% annualized volatility.",
    scale: "15% or less earns 0 risk points. 60% or more earns 100.",
  },
  drawdown: {
    title: "Biggest drop from an earlier high",
    meaning:
      "Finds the biggest fall from a previous closing-price high in the selected period.",
    example:
      "For each day, calculate 1 − closing price ÷ highest close so far. A fall from $100 to $70 is a 30% drop.",
    scale: "10% or less earns 0 risk points. 60% or more earns 100.",
  },
  tail_loss: {
    title: "Average loss on the worst days",
    meaning:
      "Shows how large the losses were on roughly the worst 5% of market days.",
    example:
      "Find the 5th-percentile daily return, then average returns at or below it. If those returns average −6%, the loss is 6%. If they average a gain, the loss is 0%.",
    scale: "2% or less earns 0 risk points. 8% or more earns 100.",
  },
  liquidity: {
    title: "Typical dollars traded per day",
    meaning:
      "Estimates trading activity. Lower dollar activity adds more risk points.",
    example:
      "Multiply each day's adjusted closing price by shares traded, then take the middle value over the latest 20 market days. $20 × 1 million shares gives $20 million for one day.",
    scale:
      "$100 million or more earns 0 risk points. $1 million or less earns 100. Between them, the scale uses powers of ten, so $10 million earns 50.",
  },
  beta: {
    title: "How strongly it moves with the market",
    meaning:
      "Measures how strongly daily stock returns tend to move with SPY, the S&P 500 benchmark.",
    example:
      "Beta = covariance of stock and SPY daily returns ÷ variance of SPY daily returns. A beta of 1.5 means the stock tended to move about 1.5% for a 1% market move.",
    scale:
      "The score uses beta's size in either direction. An absolute beta of 0.5 or less earns 0 risk points. 2.0 or more earns 100.",
  },
};

const factorDiagrams: Record<string, [string, string, string]> = {
  volatility: [
    "Daily price changes",
    "Measure how much they vary × √252",
    "Example: 1% daily variation → 15.9% yearly",
  ],
  drawdown: [
    "Earlier closing high",
    "Compare with the later low",
    "Example: $100 → $70 = 30% drop",
  ],
  tail_loss: [
    "Pick roughly the worst 5% of days",
    "Average their daily returns",
    "Example: −6% average return → 6% loss",
  ],
  liquidity: [
    "Closing price × shares traded",
    "Take the middle value over 20 days",
    "Example: $20 × 1 million = $20M for one day",
  ],
  beta: [
    "Line up daily stock and SPY returns",
    "Compare how strongly they move together",
    "Example: beta 1.5 → about 1.5× the market move",
  ],
};

function PriceCoverageInfo({ row }: { row: Row }) {
  const infoId = useId();
  return (
    <>
      <button
        type="button"
        className="backtest-info-button investment-coverage-button"
        popoverTarget={infoId}
        aria-haspopup="dialog"
        aria-label={row.ticker + " price history coverage"}
      >
        <Info size={16} aria-hidden="true" />
      </button>
      <div
        id={infoId}
        className="chart-info-popup"
        role="dialog"
        aria-label="Price history coverage"
        popover="auto"
      >
        <div className="chart-info-popup-heading">
          <strong>Price history coverage</strong>
          <button
            type="button"
            popoverTarget={infoId}
            popoverTargetAction="hide"
            aria-label="Close price coverage"
          >
            ×
          </button>
        </div>
        <p>
          Prices from {row.from} to {row.asOf}
        </p>
        <p>Required data available · {row.coverage}%</p>
        <p>{row.sessions} completed closing prices</p>
      </div>
    </>
  );
}

function RiskFactorLine({ factor }: { factor: Factor }) {
  const infoId = useId();
  const help = factorHelp[factor.id];
  const title = help?.title ?? factor.label;
  const diagram = factorDiagrams[factor.id];
  const points =
    factor.risk == null
      ? null
      : Number(((factor.risk * factor.weight) / 100).toFixed(2));

  return (
    <li>
      <div className="risk-factor-title">
        <strong>{title}</strong>
        <button
          type="button"
          className="backtest-info-button"
          popoverTarget={infoId}
          aria-haspopup="dialog"
          aria-label={"How to calculate " + title.toLowerCase()}
        >
          <Info size={15} aria-hidden="true" />
        </button>
        <div
          id={infoId}
          className="chart-info-popup"
          role="dialog"
          aria-label={title}
          popover="auto"
        >
          <div className="chart-info-popup-heading">
            <strong>{title}</strong>
            <button
              type="button"
              popoverTarget={infoId}
              popoverTargetAction="hide"
              aria-label="Close indicator details"
            >
              ×
            </button>
          </div>
          {diagram && (
            <svg
              className="metric-picture"
              viewBox="0 0 360 244"
              role="img"
              aria-label={
                diagram.join(". ") +
                ". Measured value " +
                value(factor) +
                (points == null
                  ? ". Risk points unavailable."
                  : ". Adds " + points + " points to the total.")
              }
            >
              <rect
                width="360"
                height="244"
                rx="12"
                className="metric-picture-background"
              />
              <g textAnchor="middle" fill="currentColor">
                <text x="180" y="30" fontSize="14">
                  {diagram[0]}
                </text>
                <text x="180" y="53">
                  ↓
                </text>
                <text x="180" y="75" fontSize="14">
                  {diagram[1]}
                </text>
                <text className="metric-picture-caption" x="180" y="99">
                  {diagram[2]}
                </text>
                <line
                  x1="24"
                  x2="336"
                  y1="116"
                  y2="116"
                  stroke="currentColor"
                  opacity=".24"
                />
                <text x="180" y="141">
                  Measured value · {value(factor)}
                </text>
                {factor.risk != null ? (
                  <>
                    <rect
                      x="34"
                      y="157"
                      width="292"
                      height="10"
                      rx="5"
                      fill="currentColor"
                      opacity=".15"
                    />
                    <rect
                      x="34"
                      y="157"
                      width={(292 * factor.risk) / 100}
                      height="10"
                      rx="5"
                      fill="#629be9"
                    />
                    <text className="metric-picture-caption" x="180" y="190">
                      {factor.risk}/100 indicator risk × {factor.weight}% weight
                    </text>
                    <text x="180" y="219">
                      +{points} points toward the total
                    </text>
                  </>
                ) : (
                  <text className="metric-picture-caption" x="180" y="190">
                    Risk points unavailable
                  </text>
                )}
              </g>
            </svg>
          )}
          <details>
            <summary>Formula and scoring cutoffs</summary>
            <p>{help?.meaning ?? factor.explanation}</p>
            {help && (
              <>
                <p>{help.example}</p>
                <p>{help.scale}</p>
              </>
            )}
          </details>
        </div>
      </div>
      <div className="risk-factor-value">
        <strong>{value(factor)}</strong>
        {points != null && <small>{points} risk points</small>}
      </div>
    </li>
  );
}

function FinancialHealth({
  ticker,
  session,
}: {
  ticker: string;
  session: string;
}) {
  const apiFetch = useAuthenticatedFetch();
  const [report, setReport] = useState<Financials | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function load() {
    setBusy(true);
    setError("");
    try {
      setReport(
        await stockResponse(
          await apiFetch(
            `/api/investment-risk/financials?ticker=${encodeURIComponent(ticker)}&session=${session}`,
          ),
        ),
      );
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "SEC facts unavailable",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="investment-financials">
      <div className="investment-detail-heading">
        <h4>Financial health · SEC filings</h4>
        <button type="button" disabled={busy} onClick={() => void load()}>
          {busy
            ? "Loading SEC financials…"
            : report
              ? "Refresh financial health"
              : "Check financial health"}
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {report && (
        <>
          {report.coverage && (
            <p>
              Expanded financial coverage: {report.coverage.available}/
              {report.coverage.total} groups · Sector:{" "}
              {report.sector ?? "Unknown"}
              {report.coverage.missing.length > 0
                ? ` · Missing or stale: ${report.coverage.missing.join(", ")}`
                : ""}
            </p>
          )}
          {!report.observations.length && (
            <p>
              No supported financial facts were available. This is not evidence
              of low risk.
            </p>
          )}
          <details className="investment-detail-disclosure">
            <summary>Financial measures, sources and coverage</summary>
            <ul>
              {report.observations.map((observation) => (
                <li key={observation.metric} data-flag={observation.flag}>
                  <strong>
                    {observation.label ??
                      observation.metric.replaceAll("_", " ")}
                    :{" "}
                    {observation.displayValue ??
                      (observation.unit === "usd" ||
                      observation.metric.endsWith("_usd")
                        ? new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "USD",
                            notation: "compact",
                          }).format(observation.value)
                        : observation.unit === "multiple"
                          ? `${observation.value.toFixed(2)}×`
                          : observation.unit === "count"
                            ? observation.value
                            : `${(observation.value * 100).toFixed(1)}%`)}
                  </strong>
                  <p>
                    {observation.flag
                      ? "Review this negative financial measure. "
                      : ""}
                    {observation.explanation}
                  </p>
                  <small>
                    Period ended {observation.periodEnd ?? "unknown"} ·{" "}
                    {observation.fresh
                      ? "Within reporting freshness window"
                      : "Stale / context only"}
                  </small>
                  {(Array.isArray(observation.source)
                    ? observation.source
                    : [observation.source]
                  ).map((source, index) => {
                    try {
                      const url = new URL(source.url ?? "");
                      return url.protocol === "https:" &&
                        (url.hostname === "sec.gov" ||
                          url.hostname.endsWith(".sec.gov")) ? (
                        <p key={index}>
                          <a href={url.href} target="_blank" rel="noreferrer">
                            SEC source
                            {source.filed ? ` · Filed ${source.filed}` : ""}
                          </a>
                        </p>
                      ) : null;
                    } catch {
                      return null;
                    }
                  })}
                </li>
              ))}
            </ul>
            <p>{report.note}</p>
            <details>
              <summary>Financial coverage limits</summary>
              <ul>
                {report.warnings.map((warning, index) => (
                  <li key={index}>{warning}</li>
                ))}
              </ul>
            </details>
          </details>
        </>
      )}
    </section>
  );
}

type Group = {
  level: string;
  samples: number;
  sufficient: boolean;
  averageDrawdown: number | null;
  loss10Rate: number | null;
};
type Validation = {
  historical: {
    samples: number;
    excluded: number;
    conclusion: string;
    groups: Group[];
    laterPeriod: { from: string | null; samples: number; groups: Group[] };
    notes: string[];
  };
  prospective: {
    status: string;
    issuedSnapshots: number;
    matureSamples: number;
    excluded: number;
    groups: Group[];
    note: string;
  };
};
function RiskValidation({
  ticker,
  session,
  years,
}: {
  ticker: string;
  session: string;
  years: number;
}) {
  const apiFetch = useAuthenticatedFetch();
  const [report, setReport] = useState<Validation | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function load() {
    setBusy(true);
    setError("");
    try {
      setReport(
        await stockResponse(
          await apiFetch(
            `/api/investment-risk/validation?ticker=${encodeURIComponent(ticker)}&session=${session}&years=${years}`,
          ),
        ),
      );
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Validation unavailable",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="investment-financials">
      <div className="investment-detail-heading">
        <h4>Does this score relate to later losses?</h4>
        <button type="button" disabled={busy} onClick={() => void load()}>
          {busy ? "Checking historical evidence…" : "Check score evidence"}
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {report && (
        <>
          <p>{report.historical.conclusion}</p>
          <details className="investment-detail-disclosure">
            <summary>Results by risk band and validation limits</summary>
            <p>
              Historical check over separate future windows of 63 market days
              each.
            </p>
            <p>
              {report.historical.samples} historical observations ·{" "}
              {report.historical.excluded} excluded · Later-period sample:{" "}
              {report.historical.laterPeriod.samples} from{" "}
              {report.historical.laterPeriod.from ?? "unavailable"}
            </p>
            <div className="indicator-comparison-scroll">
              <table className="investment-validation">
                <caption>
                  Later chronological period · observed outcomes, not forecast
                  probabilities
                </caption>
                <thead>
                  <tr>
                    <th>Risk band</th>
                    <th>Observations</th>
                    <th>Average later drawdown</th>
                    <th>10%+ drawdown frequency</th>
                    <th>Coverage</th>
                  </tr>
                </thead>
                <tbody>
                  {report.historical.laterPeriod.groups.map((group) => (
                    <tr key={group.level}>
                      <th>{group.level}</th>
                      <td>{group.samples}</td>
                      <td>
                        {group.averageDrawdown == null
                          ? "Unknown"
                          : `${(group.averageDrawdown * 100).toFixed(1)}%`}
                      </td>
                      <td>
                        {group.loss10Rate == null
                          ? "Unknown"
                          : `${(group.loss10Rate * 100).toFixed(1)}%`}
                      </td>
                      <td>
                        {group.sufficient
                          ? "10+ observations"
                          : "Insufficient sample"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Prospective evidence: {report.prospective.issuedSnapshots} dated
              snapshots · {report.prospective.matureSamples} completed
              independent outcomes · {report.prospective.excluded} unavailable
              outcomes.
            </p>
            <p>{report.prospective.note}</p>
            <details>
              <summary>Validation limits</summary>
              <ul>
                {report.historical.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </details>
          </details>
        </>
      )}
    </section>
  );
}

export default function InvestmentRiskWatch({
  onSearchStock,
}: {
  onSearchStock: (name: string) => void;
}) {
  const apiFetch = useAuthenticatedFetch();
  const [payload, setPayload] = useState<Payload | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("most");
  const [page, setPage] = useState(0);
  const [stocksPerPage, setStocksPerPage] = useState(20);
  const [years, setYears] = useState(1);
  const [request, setRequest] = useState<{
    id: number;
    mode: "restart" | "recover";
  } | null>(null);
  const [comparison, setComparison] = useState<string[]>([]);
  const [comparisonSort, setComparisonSort] = useState<{
    id: string;
    direction: "ascending" | "descending";
  } | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    const controller = new AbortController();
    loadStockDirectory(apiFetch, controller.signal)
      .then((data: { stocks: { ticker: string; name: string }[] }) =>
        setNames(
          Object.fromEntries(data.stocks.map((row) => [row.ticker, row.name])),
        ),
      )
      .catch(() => {});
    return () => controller.abort();
  }, [apiFetch]);
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let advance = false;
    let first = true;
    const recoveryDue = (data: Payload) =>
      !!data.scan?.complete &&
      (data.scan.unavailable.length > 0 ||
        data.scan.rows.some(
          (row) =>
            row.status === "stale" ||
            row.status === "incomplete" ||
            (row.status === "limited_history" && !row.fullHistoryChecked),
        )) &&
      (!data.scan.recoveryAt ||
        Date.now() - Date.parse(data.scan.recoveryAt) >= 300000);
    async function poll() {
      try {
        let data = (await stockResponse(
          await apiFetch(
            advance ? "/api/investment-risk/scan" : "/api/investment-risk",
            { method: advance ? "POST" : "GET", signal: controller.signal },
          ),
        )) as Payload;
        if (
          !advance &&
          (!data.scan?.complete ||
            data.scan.version !== data.version ||
            data.scan.expectedSession !== data.expectedSession ||
            recoveryDue(data) ||
            (first && request))
        ) {
          if (!controller.signal.aborted) setPayload(data);
          data = (await stockResponse(
            await apiFetch(
              `/api/investment-risk/scan${first && request ? `?${request.mode}=true` : ""}`,
              { method: "POST", signal: controller.signal },
            ),
          )) as Payload;
        }
        first = false;
        advance =
          !data.scan?.complete ||
          data.scan.expectedSession !== data.expectedSession;
        if (!controller.signal.aborted) {
          setPayload(data);
          setError("");
          timer = setTimeout(() => void poll(), advance ? 1000 : 60000);
        }
      } catch (reason) {
        if (!controller.signal.aborted) {
          setError(
            reason instanceof Error
              ? reason.message
              : "Could not load investment risk",
          );
          timer = setTimeout(() => void poll(), 30000);
        }
      }
    }
    void poll();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [apiFetch, request]);
  const scan = payload?.scan;
  const current =
    scan?.expectedSession === payload?.expectedSession &&
    scan?.version === payload?.version;
  const matches = (row: Row) =>
    `${row.ticker} ${names[row.ticker] ?? ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
  const rows = (current ? (scan?.rows ?? []) : []).map((row) => {
    const window = row.windows?.[String(years)];
    if (!window)
      return years === 1
        ? row
        : {
            ...row,
            score: null,
            coverage: 0,
            status: "incomplete",
            level: "Unknown",
            requiredSessions: years * 252 + 1,
          };
    return {
      ...row,
      ...window,
      factors: window.factors.map((factor) => ({
        ...row.factors.find((base) => base.id === factor.id)!,
        ...factor,
      })),
    };
  });
  const ranked = rows
    .filter(
      (row) =>
        row.status === "ready" &&
        row.coverage === 100 &&
        row.score != null &&
        (order !== "moderate" || row.level === "Moderate") &&
        matches(row),
    )
    .sort(
      (a, b) =>
        (order === "least" ? a.score! - b.score! : b.score! - a.score!) ||
        a.ticker.localeCompare(b.ticker),
    );
  const unknown = rows.filter((row) => row.score == null && matches(row));
  const pages = Math.max(1, Math.ceil(ranked.length / stocksPerPage));
  const currentPage = Math.min(page, pages - 1);
  const selected = comparison
    .map((ticker) => rows.find((row) => row.ticker === ticker))
    .filter((row): row is Row => !!row);
  if (comparisonSort)
    selected.sort((a, b) => {
      const first = a.factors.find(
        (factor) => factor.id === comparisonSort.id,
      )?.value;
      const second = b.factors.find(
        (factor) => factor.id === comparisonSort.id,
      )?.value;
      const firstMissing = first == null || !Number.isFinite(first);
      const secondMissing = second == null || !Number.isFinite(second);
      if (firstMissing || secondMissing)
        return Number(firstMissing) - Number(secondMissing);
      return comparisonSort.direction === "ascending"
        ? first! - second!
        : second! - first!;
    });
  const comparisonHeading = (id: string, label: string) => (
    <th
      key={id}
      aria-sort={comparisonSort?.id === id ? comparisonSort.direction : "none"}
    >
      <span className="comparison-sort-heading">
        {label}
        <span className="comparison-sort-arrows">
          {(["ascending", "descending"] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={`Sort ${label}: ${direction === "ascending" ? "lowest to highest" : "highest to lowest"}`}
              aria-pressed={
                comparisonSort?.id === id &&
                comparisonSort.direction === direction
              }
              onClick={() => setComparisonSort({ id, direction })}
            >
              {direction === "ascending" ? "↑" : "↓"}
            </button>
          ))}
        </span>
      </span>
    </th>
  );
  const searchStockButton = (ticker: string) => (
    <button
      className="investment-search-stock"
      type="button"
      aria-label={`Search ${names[ticker] ?? ticker} on dashboard`}
      title="Search on dashboard"
      onClick={() => onSearchStock(names[ticker] ?? ticker)}
    >
      <Search size={16} aria-hidden="true" />
    </button>
  );
  return (
    <section
      className="market-watch investment-risk"
      aria-label="Investment risk indicators"
    >
      <div className="indicator-control-bar">
        <div>
          <select
            className="investment-year-select"
            aria-label="Risk assessment years"
            value={years}
            onChange={(event) => {
              setYears(Number(event.target.value));
              setPage(0);
            }}
          >
            {[1, 3, 5].map((year) => (
              <option key={year} value={year}>
                Use the last {year} {year === 1 ? "year" : "years"}
              </option>
            ))}
          </select>
          <p>
            Market measures and SEC financial health · Fixed rules, not a
            validated prediction
          </p>
        </div>
        <div className="indicator-filters">
          <label>
            Find a stock
            <input
              type="search"
              placeholder="Company name or stock code"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(0);
              }}
            />
          </label>
          <RiskSort
            includeModerate
            value={order}
            onChange={(value) => {
              setOrder(value);
              setPage(0);
            }}
          />
        </div>
      </div>
      <p className="investment-basis">
        Ranking uses historical market risk: volatility, peak-to-trough losses,
        worst-day losses, trading liquidity and market sensitivity. Higher
        scores mean higher measured risk—not a stronger rise or fall signal.
        Financial health is reviewed separately.
      </p>
      <details className="indicator-help">
        <summary>How the filters and risk rating work</summary>
        <svg className="metric-picture risk-rating-guide" viewBox="0 0 420 406" role="img"
          aria-label={`Choose 1, 3 or 5 years of prices. Current selection uses ${years * 252} returns and ${years * 252 + 1} closes. Longer periods can include older losses. Search by company or stock code and sort by risk. Moderate filters scores from 33 to below 67. Measurements become 0 to 100 points using each indicator's cutoffs. Scores increase in a straight line except trading activity, which uses powers of ten. Multiply by weights of 25, 25, 25, 15 and 10 percent respectively, then add. Lower is below 33, Moderate is 33 to below 67, Higher is 67 and above. Missing required inputs give an Unknown rating.`}>
          <rect width="420" height="406" rx="12" className="metric-picture-background" />
          <g fill="currentColor" fontSize="14">
            <text x="18" y="30">1  Choose past prices</text>
            <text x="18" y="50" className="metric-picture-caption">1, 3 or 5 years · Longer periods can include older losses</text>
            <text x="18" y="68" className="metric-picture-caption">Selected · {years * 252} daily returns · {years * 252 + 1} closing prices</text>

            <text x="18" y="100">2  Find and sort stocks</text>
            <text x="18" y="120" className="metric-picture-caption">Search by name or code · Sort from least or most risky</text>
            <text x="18" y="138" className="metric-picture-caption">Moderate filter → only scores from 33 to below 67</text>

            <text x="18" y="170">3  Turn each measurement into a score</text>
            <text x="18" y="190" className="metric-picture-caption">Measurement → use its cutoffs → indicator score out of 100</text>
            <text x="18" y="208" className="metric-picture-caption">Straight-line scale · Trading activity uses powers of ten</text>
            <text x="18" y="226" className="metric-picture-caption">Open each indicator’s ⓘ to see its cutoffs</text>

            <text x="18" y="258">4  Multiply by each weight and add</text>
            <text x="18" y="278" className="metric-picture-caption">25% price variation · 25% biggest drop · 25% worst days</text>
            <text x="18" y="296" className="metric-picture-caption">15% trading activity · 10% market sensitivity</text>

            <text x="18" y="328">5  Match the total to a rating</text>
            <g textAnchor="middle" fontSize="12">
              <rect x="18" y="340" width="124" height="28" rx="5" fill="#14532d" />
              <rect x="148" y="340" width="124" height="28" rx="5" fill="#574105" />
              <rect x="278" y="340" width="124" height="28" rx="5" fill="#7f1d1d" />
              <text x="80" y="358" fill="#dcfce7">Lower · Below 33</text>
              <text x="210" y="358" fill="#fff2ad">Moderate · 33 to &lt;67</text>
              <text x="340" y="358" fill="#fee2e2">Higher · 67 or more</text>
            </g>
            <text x="18" y="391" className="metric-picture-caption">Missing required data → Unknown</text>
          </g>
        </svg>
        <p>
          Financial-health facts come from SEC filings, with dates and
          stale-data labels. The market-risk index does not measure valuation,
          your portfolio concentration, currency exposure, future bankruptcy
          probability, or suitability for your goals.
        </p>
        <p>
          <a
            href="https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability"
            target="_blank"
            rel="noreferrer"
          >
            SEC: liquidity risk
          </a>{" "}
          ·{" "}
          <a
            href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/how-read"
            target="_blank"
            rel="noreferrer"
          >
            SEC: financial statements and risk disclosures
          </a>
        </p>
      </details>
      {error && <p role="alert">{error}</p>}
      {!scan && !error && (
        <p role="status">Preparing the investment-risk scan…</p>
      )}
      {scan && (
        <div className="indicator-scan-panel">
          <div className="scan-status-row">
            <p role="status">
              {!current
                ? "Updating previous session"
                : scan.complete
                  ? "Scan complete"
                  : "Scanning investment risk"}{" "}
              · {scan.processed}/{scan.universe.length} stocks
            </p>
            <div className="investment-scan-actions">
              {(!scan.complete ||
                scan.unavailable.length > 0 ||
                unknown.some(
                  (row) =>
                    row.status !== "limited_history" || !row.fullHistoryChecked,
                )) && (
                <button
                  type="button"
                  onClick={() =>
                    setRequest((previous) => ({
                      id: (previous?.id ?? 0) + 1,
                      mode: "recover",
                    }))
                  }
                >
                  {scan.complete ? "Recover missing data" : "Continue scan"}
                </button>
              )}
              <button
                type="button"
                disabled={!scan.complete}
                onClick={() =>
                  setRequest((previous) => ({
                    id: (previous?.id ?? 0) + 1,
                    mode: "restart",
                  }))
                }
              >
                Rescan
              </button>
            </div>
          </div>
          {!scan.complete && (
            <progress
              aria-label="Stocks assessed for investment risk"
              value={scan.processed}
              max={scan.universe.length}
            />
          )}
          <p className="indicator-scan-meta">
            Session {scan.expectedSession} · {scan.unavailable.length} downloads
            awaiting recovery · {unknown.length} with incomplete risk data
            {!scan.complete
              ? ` · ${scan.universe.length - scan.processed} stocks still waiting to be assessed`
              : ""}
          </p>
          {scan.recoveryAt && (
            <p className="indicator-scan-meta">
              Last recovery: {new Date(scan.recoveryAt).toLocaleTimeString()} ·{" "}
              {scan.recoveryRecovered ?? 0} restored out of{" "}
              {scan.recoveryAttempted ?? 0} retried. Unresolved gaps retry
              automatically.
            </p>
          )}
        </div>
      )}
      <section
        className="indicator-comparison"
        aria-label="Compare investment risk"
      >
        <header>
          <h3>Compare stocks ({comparison.length}/5)</h3>
          {comparison.length > 0 && (
            <button type="button" onClick={() => setComparison([])}>
              Clear comparison
            </button>
          )}
        </header>
        <p>
          Select up to five stocks. Selections stay when you search, sort, or
          change pages.
        </p>
        {selected.length > 0 && (
          <div className="indicator-comparison-scroll">
            <table>
              <thead>
                <tr>
                  <th>Company / code</th>
                  <th>Market risk</th>
                  {comparisonHeading("volatility", "Volatility")}
                  {comparisonHeading("drawdown", "Largest loss")}
                  {comparisonHeading("tail_loss", "Tail loss / day")}
                  {comparisonHeading("liquidity", "Daily turnover")}
                  <th>Beta</th>
                  <th>Selection</th>
                </tr>
              </thead>
              <tbody>
                {selected.map((row) => (
                  <tr key={row.ticker}>
                    <th>
                      <div className="investment-company-search">
                        <span>
                          <StockIdentity
                            ticker={row.ticker}
                            name={names[row.ticker]}
                          />
                        </span>
                        {searchStockButton(row.ticker)}
                      </div>
                    </th>
                    <td data-risk={tone(row)}>
                      {row.score == null
                        ? "Unknown"
                        : `${row.score}/100 · ${row.level}`}
                    </td>
                    {[
                      "volatility",
                      "drawdown",
                      "tail_loss",
                      "liquidity",
                      "beta",
                    ].map((id) => (
                      <td key={id}>{metric(row, id)}</td>
                    ))}
                    <td>
                      <button
                        type="button"
                        onClick={() =>
                          setComparison((values) =>
                            toggleComparison(values, row.ticker),
                          )
                        }
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <p role="status">
        {ranked.length
          ? `Showing ${currentPage * stocksPerPage + 1}–${Math.min((currentPage + 1) * stocksPerPage, ranked.length)} of ${ranked.length} ranked stocks`
          : "No fully covered stocks available yet"}
      </p>
      <ol className="market-ranking">
        {ranked
          .slice(currentPage * stocksPerPage, (currentPage + 1) * stocksPerPage)
          .map((row, index) => (
            <li
              key={`${scan?.expectedSession}:${row.ticker}`}
              className="investment-card"
            >
              <div className="investment-card-actions">
                <PriceCoverageInfo row={row} />
                {searchStockButton(row.ticker)}
                <button
                  className="investment-compare"
                  type="button"
                  aria-pressed={comparison.includes(row.ticker)}
                  disabled={
                    !comparison.includes(row.ticker) && comparison.length >= 5
                  }
                  onClick={() =>
                    setComparison((values) =>
                      toggleComparison(values, row.ticker),
                    )
                  }
                >
                  {comparison.includes(row.ticker) ? "✓ Selected" : "+ Compare"}
                </button>
              </div>
              <details>
                <summary>
                  <span>
                    {currentPage * stocksPerPage + index + 1}.{" "}
                    <StockIdentity
                      ticker={row.ticker}
                      name={names[row.ticker]}
                    />
                  </span>
                  <strong data-risk={tone(row)}>
                    {row.score}/100 <small>{row.level} market risk</small>
                  </strong>
                </summary>
                <ul className="investment-factors">
                  {row.factors.map((factor) => (
                    <RiskFactorLine key={factor.id} factor={factor} />
                  ))}
                </ul>
                <FinancialHealth
                  key={`${row.ticker}:${row.asOf}`}
                  ticker={row.ticker}
                  session={row.asOf}
                />
                <RiskValidation
                  key={`${row.ticker}:${row.asOf}:${years}`}
                  ticker={row.ticker}
                  session={row.asOf}
                  years={years}
                />
              </details>
            </li>
          ))}
      </ol>
      <div className="indicator-pagination">
        <div className="investment-page-navigation">
          <button
            type="button"
            disabled={currentPage === 0}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </button>
          <span>
            Page {currentPage + 1} of {pages}
          </span>
          <button
            type="button"
            disabled={currentPage + 1 >= pages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
        <label className="investment-page-size">
          Stocks per page
          <select
            value={stocksPerPage}
            onChange={(event) => {
              setStocksPerPage(Number(event.target.value));
              setPage(0);
            }}
          >
            {[10, 20, 50, 100].map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </label>
      </div>
      {order !== "moderate" && unknown.length > 0 && (
        <details className="risk-market-details">
          <summary>
            Unranked: incomplete or limited history ({unknown.length})
          </summary>
          <p>
            Unknown is not low risk. A full, current, gap-free {years}-year
            window and all five risk measures are required.
          </p>
          <ul>
            {unknown.map((row) => (
              <li key={row.ticker}>
                <strong>
                  <StockIdentity ticker={row.ticker} name={names[row.ticker]} />
                </strong>{" "}
                · {row.status.replaceAll("_", " ")} · Coverage {row.coverage}
                /100 · {row.sessions}/{row.requiredSessions ?? years * 252 + 1}{" "}
                closes
                {row.issues?.map((issue) => (
                  <p key={issue.code}>{issue.message}</p>
                ))}
                {row.status === "limited_history" && row.fullHistoryChecked && (
                  <small>
                    Excluded from rankings until enough genuine history exists.
                  </small>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}
      {!!scan?.unavailable.length && (
        <details className="risk-market-details">
          <summary>
            Downloads awaiting recovery ({scan.unavailable.length})
          </summary>
          <p>
            Provider downloads failed for these stocks. Only these failures are
            retried; verified stocks stay available.
          </p>
          <p>
            {scan.unavailable.map((ticker) => (
              <StockIdentity key={ticker} ticker={ticker} />
            ))}
          </p>
        </details>
      )}
    </section>
  );
}
