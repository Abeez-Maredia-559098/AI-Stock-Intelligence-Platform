import { loadStockDirectory } from "./stockDirectoryLoader";
import { StockIdentity } from "./StockIdentity";
import { useEffect, useId, useRef, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
import { rankIndicators, toggleComparison } from "./indicatorRanking";

type Check = {
  id: "volume" | "momentum" | "breakout" | "breakdown";
  status: string;
  value: number | null;
};
type Signal = { status: string; met: number; checks: Check[] };
type Summary = {
  score: number;
  coverage: number;
  stage: string;
  strength: string;
  historySessions?: number;
};
type Stats = {
  samples: number;
  successRate: number | null;
  averageReturn: number | null;
  alignedReturn: number | null;
  afterIllustrativeCosts: number | null;
  worstAlignedReturn: number | null;
};
type Detail = Summary & {
  limitedMetrics?: {
    return5: number | null;
    directionalVolumeRatio: number | null;
    range10: number | null;
  };
  factors: {
    id: string;
    label: string;
    value: number | null;
    weight: number;
    status: string;
  }[];
  validation: {
    horizon: number;
    status: string;
    from: string;
    through: string;
    development: Stats;
    holdout: Stats;
    baseline: Stats;
    folds: Stats[];
  }[];
};
type Enhanced = {
  version: string;
  sector: string | null;
  rise: Detail;
  fall: Detail;
};
type Row = Signal & {
  ticker: string;
  asOf: string;
  coverageNote?: string;
  fall?: Signal;
  enhanced?: { rise: Summary; fall: Summary };
};
type Context = {
  asOf: string;
  reports: {
    agent: string;
    status: string;
    score: number | null;
    summary: string;
    sources: { url: string; label: string; availableAt?: string | null }[];
    evidence: { explanation: string; availableAt?: string | null }[];
  }[];
};
type Scan = {
  expectedSession: string;
  ruleVersion: string;
  updatedAt: string;
  universe: string[];
  processed: number;
  complete: boolean;
  rows: Row[];
  unavailable: string[];
};
type Payload = { scan: Scan | null; expectedSession: string; busy?: boolean };
const labels = {
  volume: "Volume buildup",
  momentum: "5-session momentum",
  breakout: "20-session breakout",
  breakdown: "20-session breakdown",
};
const percent = (value: number | null) =>
  value === null ? "Unavailable" : `${(value * 100).toFixed(1)}%`;
const stageLabels: Record<string, string> = {
  confirmed: "Confirmed setup",
  early: "Early setup",
  no_signal: "No complete setup",
  stale: "Outdated prices",
  incomplete: "Missing data",
  limited_history: "Limited history",
};

export function RiskSort({
  value,
  onChange,
  includeModerate = false,
}: {
  value: string;
  includeModerate?: boolean;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    container.current
      ?.querySelector<HTMLButtonElement>(
        '[role="menuitemradio"][aria-checked="true"]',
      )
      ?.focus();
    const close = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  const options = [{ id: "least", label: "Least risky stocks" }];
  if (includeModerate) options.push({ id: "moderate", label: "Moderate-risk stocks" });
  options.push({ id: "most", label: "Most risky stocks" });
  function choose(order: string) {
    onChange(order);
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div
      className="risk-sort-control"
      ref={container}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <span id={`${id}-label`}>Sort</span>
      <button
        ref={trigger}
        type="button"
        className="risk-sort-trigger"
        data-order={value}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (["ArrowDown", "ArrowUp"].includes(event.key)) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span id={`${id}-value`}>
          {options.find((option) => option.id === value)?.label ?? "Most risky stocks"}
        </span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open && (
        <div
          className="risk-sort-menu"
          role="menu"
          id={`${id}-menu`}
          aria-label="Stock risk order"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
              trigger.current?.focus();
            }
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
              event.preventDefault();
              const options = Array.from(
                event.currentTarget.querySelectorAll<HTMLButtonElement>(
                  "button",
                ),
              );
              const index = options.indexOf(
                document.activeElement as HTMLButtonElement,
              );
              options[
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? options.length - 1
                    : (index +
                        (event.key === "ArrowDown" ? 1 : -1) +
                        options.length) %
                      options.length
              ]?.focus();
            }
          }}
        >
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={value === option.id}
              data-order={option.id}
              onClick={() => choose(option.id)}
            >
              {option.label}
              <span aria-hidden="true">{value === option.id ? "✓" : ""}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function IndicatorRow({
  row,
  companyName,
  direction,
  session,
  index,
  outdated,
  selected: comparisonSelected,
  comparisonFull,
  onCompare,
}: {
  row: Row;
  companyName?: string;
  direction: "rise" | "fall";
  session: string;
  index: number;
  outdated: boolean;
  selected: boolean;
  comparisonFull: boolean;
  onCompare: (ticker: string) => void;
}) {
  const apiFetch = useAuthenticatedFetch();
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Enhanced | null>(null);
  const [error, setError] = useState("");
  const [context, setContext] = useState<Context | null>(null);
  const [contextBusy, setContextBusy] = useState(false);
  const [contextError, setContextError] = useState("");
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    apiFetch(
      `/api/market-watch/indicator?ticker=${encodeURIComponent(row.ticker)}&session=${session}`,
      { signal: controller.signal },
    )
      .then(stockResponse)
      .then((result: { details: Enhanced | null }) => {
        if (!controller.signal.aborted) {
          setDetail(result.details);
          setError(
            result.details
              ? ""
              : "Details are being refreshed. Close and reopen to retry.",
          );
        }
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setError(
            "Indicator details could not be loaded. Close and reopen to retry.",
          );
      });
    return () => controller.abort();
  }, [apiFetch, open, row.ticker, session]);
  async function loadContext() {
    setContextBusy(true);
    setContextError("");
    try {
      setContext(
        (await stockResponse(
          await apiFetch(
            `/api/market-watch/context?ticker=${encodeURIComponent(row.ticker)}&session=${session}`,
          ),
        )) as Context,
      );
    } catch {
      setContextError(
        "SEC evidence could not be loaded. Missing evidence is unknown.",
      );
    } finally {
      setContextBusy(false);
    }
  }
  const summary = row.enhanced?.[direction];
  const selected = detail?.[direction];
  return (
    <li>
      <div className="indicator-card-actions">
        <button
          type="button"
          className="indicator-compare-button"
          aria-pressed={comparisonSelected}
          aria-label={`${comparisonSelected ? "Remove" : "Add"} ${row.ticker} ${comparisonSelected ? "from" : "to"} comparison`}
          title={
            !comparisonSelected && comparisonFull
              ? "Remove a stock from comparison to add another"
              : comparisonSelected
                ? "Remove from comparison"
                : "Add to comparison"
          }
          disabled={!comparisonSelected && comparisonFull}
          onClick={() => onCompare(row.ticker)}
        >
          <span aria-hidden="true">{comparisonSelected ? "✓" : "+"}</span>{" "}
          {comparisonSelected ? "Selected" : "Compare"}
        </button>
      </div>
      <details onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>
          <span className="indicator-company">
            <span>
              {index + 1}.{" "}
              <StockIdentity ticker={row.ticker} name={companyName} />
            </span>
          </span>
          <strong
            className={
              summary?.stage === "confirmed" && !outdated
                ? "checklist-caution"
                : ""
            }
          >
            {summary ? (
              <>
                {summary.stage === "limited_history"
                  ? `${summary.historySessions} sessions`
                  : `${summary.score}/100`}{" "}
                <span className="indicator-stage" data-stage={summary.stage}>
                  <span>{stageLabels[summary.stage] ?? summary.stage}</span>
                </span>
              </>
            ) : (
              `${row.met}/3 · Previous rules`
            )}
          </strong>
        </summary>
        {summary &&
          (summary.stage === "limited_history" ? (
            <p>
              This stock has {summary.historySessions} trading sessions.
              Short-window observations are available below; full scoring begins
              at 26 sessions. It is excluded from standard rankings and
              lowest-fall-pressure results.
            </p>
          ) : (
            <p>
              <strong>
                {summary.strength[0].toUpperCase() + summary.strength.slice(1)}{" "}
                evidence.
              </strong>{" "}
              {summary.coverage} of 100 possible points have available data. The
              score measures supporting evidence, not the chance of a price
              move.
            </p>
          ))}
        {error && <p role="alert">{error}</p>}
        {!selected && !error && open && (
          <p role="status">Loading evidence and historical results…</p>
        )}
        {selected && (
          <>
            <p>
              Sector:{" "}
              {detail?.sector ?? "Unknown; sector comparison unavailable"}
            </p>
            {selected.limitedMetrics && (
              <div className="limited-history-assessment">
                <h3>Limited-history assessment</h3>
                <dl className="indicator-result-grid">
                  <div>
                    <dt>5-session price change</dt>
                    <dd>{percent(selected.limitedMetrics.return5)}</dd>
                  </div>
                  <div>
                    <dt>Directional volume</dt>
                    <dd>
                      {selected.limitedMetrics.directionalVolumeRatio === null
                        ? "Unknown"
                        : `${selected.limitedMetrics.directionalVolumeRatio.toFixed(2)}×`}
                    </dd>
                  </div>
                  <div>
                    <dt>
                      {direction === "rise"
                        ? "Above prior 10-session high"
                        : "Below prior 10-session low"}
                    </dt>
                    <dd>{percent(selected.limitedMetrics.range10)}</dd>
                  </div>
                </dl>
                <p>
                  Volume compares the last three sessions in this direction with
                  the preceding five-session average. Positive range values mean
                  a break beyond the prior ten-session boundary. These shorter
                  windows are observations, not replacements for the full
                  indicator rules or a confirmed signal.
                </p>
              </div>
            )}
            <ul>
              {selected.factors.map((factor) => (
                <li key={factor.id}>
                  <span>
                    {factor.status === "met"
                      ? "✓"
                      : factor.status === "unknown"
                        ? "?"
                        : "—"}{" "}
                    {factor.label}
                  </span>
                  <strong>
                    {factor.value === null
                      ? "Unknown"
                      : ["market", "sector"].includes(factor.id)
                        ? percent(factor.value)
                        : factor.value.toFixed(2)}{" "}
                    · {factor.status === "met" ? factor.weight : 0}/
                    {factor.weight}
                  </strong>
                </li>
              ))}
            </ul>
            <h3>What happened after similar setups?</h3>
            {selected.validation.map((test) => (
              <div className="indicator-validation" key={test.horizon}>
                <strong>After {test.horizon} trading sessions</strong>
                <p>
                  {test.status === "insufficient"
                    ? "Too few examples to draw a reliable conclusion."
                    : "Results from a separate historical test period."}
                </p>
                <dl className="indicator-result-grid">
                  <div>
                    <dt>Setups tested</dt>
                    <dd>{test.holdout.samples}</dd>
                  </div>
                  <div>
                    <dt>Moved in this direction</dt>
                    <dd>{percent(test.holdout.successRate)}</dd>
                  </div>
                  <div>
                    <dt>Average price change</dt>
                    <dd>{percent(test.holdout.averageReturn)}</dd>
                  </div>
                  <div>
                    <dt>Usual direction rate</dt>
                    <dd>{percent(test.baseline.successRate)}</dd>
                  </div>
                </dl>
                <details className="indicator-method">
                  <summary>Test dates and extra statistics</summary>
                  <p>
                    Separate test period: {test.from}–{test.through}. Baseline:{" "}
                    {test.baseline.samples} examples.{" "}
                    {test.holdout.successRate === null
                      ? "Failed signals unavailable."
                      : `${test.holdout.samples - Math.round(test.holdout.successRate * test.holdout.samples)} signals did not move in the indicated direction.`}
                  </p>
                  <p>
                    Direction-aligned return{" "}
                    {percent(test.holdout.alignedReturn)} · after illustrative
                    costs {percent(test.holdout.afterIllustrativeCosts)} · worst
                    aligned return {percent(test.holdout.worstAlignedReturn)}.
                  </p>
                  <p>
                    Development: {test.development.samples} signals,{" "}
                    {percent(test.development.successRate)} correct direction.
                    Test-period halves:{" "}
                    {test.folds
                      .map(
                        (f) =>
                          `${f.samples} signals / ${percent(f.successRate)}`,
                      )
                      .join("; ")}
                    .
                  </p>
                </details>
              </div>
            ))}
            <p>
              Fixed rules; final 30% held out. Non-overlapping close-to-close
              outcomes. Current constituents and sector classifications
              introduce selection bias. Costs assume 10 basis points each side;
              fall results exclude short-borrow costs. SEC context is not used
              in these price-only results.
            </p>
          </>
        )}
        {!summary && (
          <ul>
            {row.checks.map((check) => (
              <li key={check.id}>
                <span>{labels[check.id]}</span>
                <strong>
                  {check.value === null ? "Unknown" : check.value.toFixed(2)}
                </strong>
              </li>
            ))}
          </ul>
        )}
        <h3>SEC financials and announcements</h3>
        <p>
          Context is unknown until loaded. Financial and disclosure evidence is
          separate from the price score.
        </p>
        <button
          type="button"
          disabled={contextBusy}
          onClick={() => void loadContext()}
        >
          {contextBusy
            ? "Loading SEC evidence…"
            : context
              ? "Refresh SEC context"
              : "Load SEC context"}
        </button>
        {contextError && <p role="alert">{contextError}</p>}
        {context && (
          <>
            <p>Evidence cutoff: {new Date(context.asOf).toLocaleString()}</p>
            {context.reports.map((report) => (
              <div key={report.agent}>
                <strong>
                  {report.agent === "fundamental"
                    ? "Financial performance"
                    : "Filed announcements"}
                  :{" "}
                  {report.status !== "ok" || report.score === null
                    ? "Unknown"
                    : report.score > 0.15
                      ? "Positive"
                      : report.score < -0.15
                        ? "Negative"
                        : "Mixed"}
                </strong>
                <p>{report.summary}</p>
                <details className="indicator-method">
                  <summary>Read filing excerpts and sources</summary>
                  {report.evidence.map((e, i) => (
                    <p key={i}>
                      {e.explanation}
                      {e.availableAt ? ` · Available ${e.availableAt}` : ""}
                    </p>
                  ))}
                  <ul>
                    {report.sources
                      .filter((s) => {
                        try {
                          const u = new URL(s.url);
                          return (
                            u.protocol === "https:" &&
                            (u.hostname === "sec.gov" ||
                              u.hostname.endsWith(".sec.gov"))
                          );
                        } catch {
                          return false;
                        }
                      })
                      .map((source) => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noreferrer">
                            {source.label}
                          </a>
                          {source.availableAt
                            ? ` · Available ${source.availableAt}`
                            : ""}
                        </li>
                      ))}
                  </ul>
                </details>
              </div>
            ))}
          </>
        )}
      </details>
    </li>
  );
}

export default function MarketWatch() {
  const apiFetch = useAuthenticatedFetch();
  const [payload, setPayload] = useState<Payload | null>(null);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const limit = 20;
  const [restart, setRestart] = useState(false);
  const [direction, setDirection] = useState<"rise" | "fall">("rise");
  const [order, setOrder] = useState("most");
  const [comparison, setComparison] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [companyNames, setCompanyNames] = useState<Record<string, string>>({});
  const scanComplete = payload?.scan?.complete ?? false;
  useEffect(() => {
    const controller = new AbortController();
    loadStockDirectory(apiFetch, controller.signal)
      .then((result: { stocks: { ticker: string; name: string }[] }) => {
        if (!controller.signal.aborted)
          setCompanyNames(
            Object.fromEntries(
              result.stocks.map((stock) => [stock.ticker, stock.name]),
            ),
          );
      })
      .catch(() => {
        /* Names are optional; keep scanning if the directory is unavailable. */
      });
    return () => controller.abort();
  }, [apiFetch, scanComplete]);
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let continuingScan = false;
    async function poll(first: boolean) {
      try {
        // A scan response already contains progress; avoid a duplicate GET per batch.
        let data = (await stockResponse(
          await apiFetch(
            continuingScan ? "/api/market-watch/scan" : "/api/market-watch",
            {
              method: continuingScan ? "POST" : "GET",
              signal: controller.signal,
            },
          ),
        )) as Payload;
        if (!controller.signal.aborted) {
          setPayload(data);
          setError("");
        }
        if (
          !continuingScan &&
          (!data.scan?.complete ||
            data.scan.ruleVersion !== "risk_indicators_v2" ||
            data.scan.expectedSession !== data.expectedSession ||
            (first && restart))
        ) {
          data = (await stockResponse(
            await apiFetch(
              `/api/market-watch/scan${first && restart ? "?restart=true" : ""}`,
              { method: "POST", signal: controller.signal },
            ),
          )) as Payload;
          if (!controller.signal.aborted) setPayload(data);
        }
        continuingScan =
          !data.scan?.complete ||
          data.scan.expectedSession !== data.expectedSession;
        if (!controller.signal.aborted)
          timer = setTimeout(
            () => void poll(false),
            data.scan?.complete ? 60000 : 1000,
          );
      } catch (reason) {
        if (!controller.signal.aborted) {
          setError(
            reason instanceof Error
              ? reason.message
              : "Could not load the market checklist.",
          );
          timer = setTimeout(() => void poll(false), 30000);
        }
      }
    }
    void poll(true);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [apiFetch, refresh, restart]);
  const scan = payload?.scan;
  const outdated = !!scan && scan.expectedSession !== payload?.expectedSession;
  const rows =
    scan?.rows.flatMap((row) =>
      direction === "rise" ? [row] : row.fall ? [{ ...row, ...row.fall }] : [],
    ) ?? [];
  const eligible = rows.filter((row) =>
    row.enhanced
      ? !["stale", "incomplete", "limited_history"].includes(
          row.enhanced[direction].stage,
        )
      : ["watch", "no_signal"].includes(row.status),
  );
  const limitedRows = rows.filter(
    (row) =>
      row.enhanced?.[direction].stage === "limited_history" &&
      `${row.ticker} ${companyNames[row.ticker] ?? ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const ranked = rankIndicators(
    eligible,
    companyNames,
    direction,
    order,
    search,
  );
  const pages = Math.max(1, Math.ceil(ranked.length / limit));
  const currentPage = Math.min(page, pages - 1);
  const excluded =
    (scan?.rows.length ?? 0) -
    eligible.length +
    (scan?.unavailable.length ?? 0);
  return (
    <section className="market-watch" aria-label="Risk Indicators">
      <div className="indicator-control-bar">
        <div
          className="indicator-directions"
          role="group"
          aria-label="Indicator direction"
        >
          <button
            type="button"
            aria-pressed={direction === "rise"}
            onClick={() => {
              setDirection("rise");
              setPage(0);
            }}
          >
            Rise Indicators
          </button>
          <button
            type="button"
            aria-pressed={direction === "fall"}
            onClick={() => {
              setDirection("fall");
              setPage(0);
            }}
          >
            Fall Indicators
          </button>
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
            value={order}
            onChange={(value) => {
              setOrder(value);
              setPage(0);
            }}
          />
        </div>
      </div>
      <details className="indicator-help">
        <summary>How to read these indicators</summary>
        <p>
          Risk sorting orders the selected {direction} indicator score: least =
          lower score, most = higher score. Only fully covered stocks are
          ranked. This measures directional evidence, not overall investment
          safety.
        </p>
        <div className="indicator-guide">
          <div>
            <strong>1. Compare the score</strong>
            <p>
              Higher scores mean more evidence supports this direction. They are
              not probabilities.
            </p>
          </div>
          <div>
            <strong>2. Check the setup</strong>
            <p>
              Early means the conditions hold today. Confirmed means they also
              held yesterday.
            </p>
          </div>
          <div>
            <strong>3. Review the evidence</strong>
            <p>
              Expand a stock for its checks, historical examples, and SEC
              financial context.
            </p>
          </div>
        </div>
      </details>
      {error && (
        <p role="alert">
          {error}{" "}
          <button
            type="button"
            onClick={() => {
              setRestart(false);
              setRefresh((n) => n + 1);
            }}
          >
            Retry
          </button>
        </p>
      )}
      {!payload && !error && <p role="status">Loading market scan…</p>}
      {payload && !scan && <p role="status">Starting the S&P 500 scan…</p>}
      {scan && (
        <div className="indicator-scan-panel">
          <div className="scan-status-row">
            <p role="status">
              {outdated
                ? "Previous session · updating"
                : scan.complete
                  ? "Scan complete"
                  : "Scanning"}{" "}
              · {scan.processed}/{scan.universe.length} stocks
            </p>
            <button
              type="button"
              disabled={!scan.complete || outdated}
              onClick={() => {
                setRestart(true);
                setRefresh((n) => n + 1);
              }}
            >
              Rescan
            </button>
          </div>
          {!scan.complete && (
            <progress
              aria-label="Stocks scanned"
              value={scan.processed}
              max={scan.universe.length}
            />
          )}
          <p className="indicator-scan-meta">
            Session {scan.expectedSession} · Updated{" "}
            {new Date(scan.updatedAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
            <br />
            {scan.rows.length} stocks with downloaded prices ·{" "}
            {scan.unavailable.length} download failures ·{" "}
            {excluded - scan.unavailable.length} with limited history or data
          </p>
        </div>
      )}
      <section className="indicator-comparison" aria-label="Compare stocks">
        <header>
          <h3>Compare stocks ({comparison.length}/5)</h3>
          {comparison.length > 0 && (
            <button type="button" onClick={() => setComparison([])}>
              Clear comparison
            </button>
          )}
        </header>
        <p>
          Select Compare on up to five stock cards. Selections stay when you
          switch indicators, search, or change pages.
        </p>
        {comparison.length === 5 && (
          <p role="status">
            Five-stock limit reached. Remove a stock to select another.
          </p>
        )}
        {comparison.length > 0 && (
          <div className="indicator-comparison-scroll">
            <table>
              <caption>
                Current scan · Rise and fall evidence side by side
              </caption>
              <thead>
                <tr>
                  <th scope="col">Company / code</th>
                  <th scope="col" className="comparison-rise">
                    Rise score
                  </th>
                  <th scope="col" className="comparison-fall">
                    Fall score
                  </th>
                  <th scope="col" className="comparison-rise">
                    Rise setup
                  </th>
                  <th scope="col" className="comparison-fall">
                    Fall setup
                  </th>
                  <th scope="col">Coverage</th>
                  <th scope="col">Selection</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((ticker) => {
                  const stock = scan?.rows.find((row) => row.ticker === ticker);
                  const rise = stock?.enhanced?.rise,
                    fall = stock?.enhanced?.fall;
                  const score = (value?: Summary) =>
                    !value
                      ? "Awaiting data"
                      : value.stage === "limited_history"
                        ? "Limited history"
                        : `${value.score}/100`;
                  return (
                    <tr key={ticker}>
                      <th scope="row">
                        <StockIdentity
                          ticker={ticker}
                          name={companyNames[ticker]}
                        />
                      </th>
                      <td
                        className={
                          rise?.stage === "confirmed"
                            ? "comparison-confirmed-setup"
                            : rise?.stage === "early"
                              ? "comparison-early-setup"
                              : rise?.stage === "no_signal"
                                ? "comparison-no-setup"
                                : ""
                        }
                      >
                        {score(rise)}
                      </td>
                      <td
                        className={
                          fall?.stage === "confirmed"
                            ? "comparison-confirmed-setup"
                            : fall?.stage === "early"
                              ? "comparison-early-setup"
                              : fall?.stage === "no_signal"
                                ? "comparison-no-setup"
                                : ""
                        }
                      >
                        {score(fall)}
                      </td>
                      <td
                        className={
                          rise?.stage === "no_signal"
                            ? "comparison-no-setup"
                            : rise?.stage === "early"
                              ? "comparison-early-setup"
                              : rise?.stage === "confirmed"
                                ? "comparison-confirmed-setup"
                                : "comparison-rise"
                        }
                      >
                        {rise ? stageLabels[rise.stage] : "Awaiting data"}
                      </td>
                      <td
                        className={
                          fall?.stage === "no_signal"
                            ? "comparison-no-setup"
                            : fall?.stage === "early"
                              ? "comparison-early-setup"
                              : fall?.stage === "confirmed"
                                ? "comparison-confirmed-setup"
                                : "comparison-fall"
                        }
                      >
                        {fall ? stageLabels[fall.stage] : "Awaiting data"}
                      </td>
                      <td>
                        {rise && fall ? (
                          <>
                            <span className="comparison-rise">
                              Rise {rise.coverage}/100
                            </span>{" "}
                            ·{" "}
                            <span className="comparison-fall">
                              Fall {fall.coverage}/100
                            </span>
                          </>
                        ) : (
                          "Unknown"
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          aria-label={`Remove ${ticker} from comparison`}
                          onClick={() =>
                            setComparison((values) =>
                              toggleComparison(values, ticker),
                            )
                          }
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      {scan && (
        <>
          {!ranked.length && (
            <p>
              {scan.complete
                ? "No stocks met a check in the available data."
                : "Rankings appear as stocks are checked."}
            </p>
          )}
          <p role="status">
            {ranked.length
              ? `Showing ${currentPage * limit + 1}–${Math.min((currentPage + 1) * limit, ranked.length)} of ${ranked.length} matching stocks`
              : "No matching stocks"}
          </p>
          <ol className="market-ranking">
            {ranked
              .slice(currentPage * limit, (currentPage + 1) * limit)
              .map((row, index) => (
                <IndicatorRow
                  key={`${scan.expectedSession}:${row.ticker}`}
                  row={row}
                  companyName={companyNames[row.ticker]}
                  direction={direction}
                  session={scan.expectedSession}
                  index={currentPage * limit + index}
                  outdated={outdated}
                  selected={comparison.includes(row.ticker)}
                  comparisonFull={comparison.length >= 5}
                  onCompare={(ticker) =>
                    setComparison((values) => toggleComparison(values, ticker))
                  }
                />
              ))}
          </ol>
          <div className="indicator-pagination">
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
          {limitedRows.length > 0 && (
            <section aria-label="Limited-history stocks">
              <h3>Limited-history stocks ({limitedRows.length})</h3>
              <p>
                These stocks have a separate short-window assessment while their
                trading history grows. They are not included in the ranking
                above.
              </p>
              <ol className="market-ranking">
                {limitedRows.map((row, index) => (
                  <IndicatorRow
                    key={`limited:${scan.expectedSession}:${row.ticker}`}
                    row={row}
                    companyName={companyNames[row.ticker]}
                    direction={direction}
                    session={scan.expectedSession}
                    index={index}
                    outdated={outdated}
                    selected={comparison.includes(row.ticker)}
                    comparisonFull={comparison.length >= 5}
                    onCompare={(ticker) =>
                      setComparison((values) =>
                        toggleComparison(values, ticker),
                      )
                    }
                  />
                ))}
              </ol>
            </section>
          )}
          {excluded > 0 && (
            <details className="checklist-rules">
              <summary>Coverage details ({excluded})</summary>
              <p>
                {rows
                  .filter((row) =>
                    row.enhanced
                      ? ["stale", "incomplete", "limited_history"].includes(
                          row.enhanced[direction].stage,
                        )
                      : !["watch", "no_signal"].includes(row.status),
                  )
                  .map(
                    (row) =>
                      `${row.ticker}: ${row.coverageNote ?? `${row.status}; not enough usable history for all checks`} (${row.asOf})`,
                  )
                  .join(" · ")}
              </p>
              {scan.unavailable.length > 0 && (
                <p>Price refresh failed: {scan.unavailable.join(", ")}</p>
              )}
            </details>
          )}
        </>
      )}
      <details className="checklist-rules">
        <summary>Checklist rules</summary>
        <p>
          Directional volume ≥ 1.5× the preceding 20-session average, with
          closes near daily highs/lows (20 points). Five-session momentum ≥ one
          volatility unit (20). Breakout/breakdown ≥ 0.2 daily volatility units
          (20). Outperformance/underperformance against SPY and sector (15
          each). All three core conditions also met on the preceding session
          (10).
        </p>
        <p>
          Two consecutive core setups are confirmed; a first setup is early.
          Missing inputs remain unknown and lower coverage. A high score without
          confirmation is not a confirmed signal.
        </p>
        <p>
          Discovery only. Use Historical risk → Inclines to examine dated
          evidence and subsequent falls. These checks do not assess
          manipulation.
        </p>
      </details>
    </section>
  );
}
