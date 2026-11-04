import {loadStockDirectory} from "./stockDirectoryLoader";
import {StockIdentity} from "./StockIdentity";
import {useEffect, useState} from "react";
import {Search} from "lucide-react";
import {useAuthenticatedFetch} from "./useAuthenticatedFetch";
import {stockResponse} from "./stockResponse";
import {RiskSort} from "./MarketWatch";
import {toggleComparison} from "./indicatorRanking";
import "./InvestmentRiskWatch.css";

type Factor = {id: string; label: string; value: number | null; unit: string; weight: number; risk: number | null; explanation: string};
type Row = {ticker: string; asOf: string; from: string; sessions: number; status: string; coverage: number; score: number | null; level: string; factors: Factor[]; issues?: {code: string; message: string}[]; fullHistoryChecked?: boolean; requiredSessions?: number; windows?: Record<string, Window>};
type Window = Pick<Row, "asOf" | "from" | "sessions" | "status" | "coverage" | "score" | "level" | "issues" | "requiredSessions"> & {factors: Pick<Factor, "id" | "value" | "risk">[]};
type Scan = {version: string; expectedSession: string; updatedAt: string; universe: string[]; processed: number; complete: boolean; rows: Row[]; unavailable: string[]; recoveryAt?: string; recoveryAttempted?: number; recoveryRecovered?: number};
type Payload = {scan: Scan | null; expectedSession: string; version: string};
type Filing = {url?: string; end?: string; filed?: string};
type Financials = {status: string; note: string; sector?: string | null; coverage?: {available: number; total: number; missing: string[]}; observations: {metric: string; label?: string; unit?: string; displayValue?: string | null; value: number; explanation: string; fresh: boolean; flag: boolean; periodEnd: string | null; source: Filing | Filing[]}[]; warnings: string[]};
const value = (factor?: Factor) => factor?.value == null ? "Unknown" : factor.unit === "percent" ? `${(factor.value * 100).toFixed(1)}%` : factor.unit === "usd" ? new Intl.NumberFormat("en-US", {style: "currency", currency: "USD", notation: "compact"}).format(factor.value) : factor.value.toFixed(2);
const metric = (row: Row, id: string) => value(row.factors.find(f => f.id === id));
const tone = (row: Row) => row.score == null ? "unknown" : row.level.toLowerCase();

function FinancialHealth({ticker, session}: {ticker: string; session: string}) {
  const apiFetch = useAuthenticatedFetch();
  const [report, setReport] = useState<Financials | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function load() {
    setBusy(true); setError("");
    try {
      setReport(await stockResponse(await apiFetch(`/api/investment-risk/financials?ticker=${encodeURIComponent(ticker)}&session=${session}`)));
    } catch (reason) {setError(reason instanceof Error ? reason.message : "SEC facts unavailable");}
    finally {setBusy(false);}
  }
  return <section className="investment-financials"><h4>Financial health · SEC filings</h4>
    <p>Separate from the market-risk score. Financial evidence is unknown until loaded.</p>
    <button type="button" disabled={busy} onClick={() => void load()}>{busy ? "Loading SEC financials…" : report ? "Refresh financial health" : "Check financial health"}</button>
    {error && <p role="alert">{error}</p>}
    {report && <>
      {report.coverage && <p>Expanded financial coverage: {report.coverage.available}/{report.coverage.total} groups · Sector: {report.sector ?? "Unknown"}{report.coverage.missing.length > 0 ? ` · Missing or stale: ${report.coverage.missing.join(", ")}` : ""}</p>}
      {!report.observations.length && <p>No supported financial facts were available. This is not evidence of low risk.</p>}
      <ul>{report.observations.map(observation => <li key={observation.metric} data-flag={observation.flag}>
        <strong>{observation.label ?? observation.metric.replaceAll("_", " ")}: {observation.displayValue ?? (observation.unit === "usd" || observation.metric.endsWith("_usd") ? new Intl.NumberFormat("en-US", {style: "currency", currency: "USD", notation: "compact"}).format(observation.value) : observation.unit === "multiple" ? `${observation.value.toFixed(2)}×` : observation.unit === "count" ? observation.value : `${(observation.value * 100).toFixed(1)}%`)}</strong>
        <p>{observation.flag ? "Review this negative financial measure. " : ""}{observation.explanation}</p>
        <small>Period ended {observation.periodEnd ?? "unknown"} · {observation.fresh ? "Within reporting freshness window" : "Stale / context only"}</small>
        {(Array.isArray(observation.source) ? observation.source : [observation.source]).map((source, index) => {
          try {const url = new URL(source.url ?? ""); return url.protocol === "https:" && (url.hostname === "sec.gov" || url.hostname.endsWith(".sec.gov")) ? <p key={index}><a href={url.href} target="_blank" rel="noreferrer">SEC source{source.filed ? ` · Filed ${source.filed}` : ""}</a></p> : null;} catch {return null;}
        })}
      </li>)}</ul>
      <p>{report.note}</p>
      <details><summary>Financial coverage limits</summary><ul>{report.warnings.map((warning, index) => <li key={index}>{warning}</li>)}</ul></details>
    </>}
  </section>;
}

type Group = {level: string; samples: number; sufficient: boolean; averageDrawdown: number | null; loss10Rate: number | null};
type Validation = {historical: {samples: number; excluded: number; conclusion: string; groups: Group[]; laterPeriod: {from: string | null; samples: number; groups: Group[]}; notes: string[]}; prospective: {status: string; issuedSnapshots: number; matureSamples: number; excluded: number; groups: Group[]; note: string}};
function RiskValidation({ticker, session, years}: {ticker: string; session: string; years: number}) {
  const apiFetch = useAuthenticatedFetch();
  const [report, setReport] = useState<Validation | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function load() {
    setBusy(true); setError("");
    try {setReport(await stockResponse(await apiFetch(`/api/investment-risk/validation?ticker=${encodeURIComponent(ticker)}&session=${session}&years=${years}`)));}
    catch (reason) {setError(reason instanceof Error ? reason.message : "Validation unavailable");}
    finally {setBusy(false);}
  }
  return <section className="investment-financials"><h4>Does this score relate to later losses?</h4><p>Fixed-rule retrospective check over disjoint 63-session future windows. This does not validate a market-wide ranking.</p>
    <button type="button" disabled={busy} onClick={() => void load()}>{busy ? "Checking historical evidence…" : "Check score evidence"}</button>
    {error && <p role="alert">{error}</p>}
    {report && <><p>{report.historical.conclusion}</p><p>{report.historical.samples} historical observations · {report.historical.excluded} excluded · Later-period sample: {report.historical.laterPeriod.samples} from {report.historical.laterPeriod.from ?? "unavailable"}</p>
      <div className="indicator-comparison-scroll"><table className="investment-validation"><caption>Later chronological period · observed outcomes, not forecast probabilities</caption><thead><tr><th>Risk band</th><th>Observations</th><th>Average later drawdown</th><th>10%+ drawdown frequency</th><th>Coverage</th></tr></thead><tbody>{report.historical.laterPeriod.groups.map(group => <tr key={group.level}><th>{group.level}</th><td>{group.samples}</td><td>{group.averageDrawdown == null ? "Unknown" : `${(group.averageDrawdown * 100).toFixed(1)}%`}</td><td>{group.loss10Rate == null ? "Unknown" : `${(group.loss10Rate * 100).toFixed(1)}%`}</td><td>{group.sufficient ? "10+ observations" : "Insufficient sample"}</td></tr>)}</tbody></table></div>
      <p>Prospective evidence: {report.prospective.issuedSnapshots} dated snapshots · {report.prospective.matureSamples} completed independent outcomes · {report.prospective.excluded} unavailable outcomes.</p><p>{report.prospective.note}</p>
      <details><summary>Validation limits</summary><ul>{report.historical.notes.map((note, index) => <li key={index}>{note}</li>)}</ul></details>
    </>}
  </section>;
}

export default function InvestmentRiskWatch({onSearchStock}: {onSearchStock: (name: string) => void}) {
  const apiFetch = useAuthenticatedFetch();
  const [payload, setPayload] = useState<Payload | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("most");
  const [page, setPage] = useState(0);
  const [years, setYears] = useState(1);
  const [request, setRequest] = useState<{id: number; mode: "restart" | "recover"} | null>(null);
  const [comparison, setComparison] = useState<string[]>([]);
  const [comparisonSort, setComparisonSort] = useState<{id: string; direction: "ascending" | "descending"} | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    const controller = new AbortController();
    loadStockDirectory(apiFetch, controller.signal).then((data: {stocks: {ticker: string; name: string}[]}) => setNames(Object.fromEntries(data.stocks.map(row => [row.ticker, row.name])))).catch(() => {});
    return () => controller.abort();
  }, [apiFetch]);
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let advance = false;
    let first = true;
    const recoveryDue = (data: Payload) => !!data.scan?.complete
      && (data.scan.unavailable.length > 0 || data.scan.rows.some(row => row.status === "stale" || row.status === "incomplete" || row.status === "limited_history" && !row.fullHistoryChecked))
      && (!data.scan.recoveryAt || Date.now() - Date.parse(data.scan.recoveryAt) >= 300000);
    async function poll() {
      try {
        let data = await stockResponse(await apiFetch(advance ? "/api/investment-risk/scan" : "/api/investment-risk", {method: advance ? "POST" : "GET", signal: controller.signal})) as Payload;
        if (!advance && (!data.scan?.complete || data.scan.version !== data.version || data.scan.expectedSession !== data.expectedSession || recoveryDue(data) || first && request)) {
          if (!controller.signal.aborted) setPayload(data);
          data = await stockResponse(await apiFetch(`/api/investment-risk/scan${first && request ? `?${request.mode}=true` : ""}`, {method: "POST", signal: controller.signal})) as Payload;
        }
        first = false;
        advance = !data.scan?.complete || data.scan.expectedSession !== data.expectedSession;
        if (!controller.signal.aborted) {setPayload(data); setError(""); timer = setTimeout(() => void poll(), advance ? 1000 : 60000);}
      } catch (reason) {
        if (!controller.signal.aborted) {setError(reason instanceof Error ? reason.message : "Could not load investment risk"); timer = setTimeout(() => void poll(), 30000);}
      }
    }
    void poll();
    return () => {controller.abort(); clearTimeout(timer);};
  }, [apiFetch, request]);
  const scan = payload?.scan;
  const current = scan?.expectedSession === payload?.expectedSession && scan?.version === payload?.version;
  const matches = (row: Row) => `${row.ticker} ${names[row.ticker] ?? ""}`.toLowerCase().includes(search.trim().toLowerCase());
  const rows = (current ? scan?.rows ?? [] : []).map(row => {
    const window = row.windows?.[String(years)];
    if (!window) return years === 1 ? row : {...row, score: null, coverage: 0, status: "incomplete", level: "Unknown", requiredSessions: years * 252 + 1};
    return {...row, ...window, factors: window.factors.map(factor => ({...row.factors.find(base => base.id === factor.id)!, ...factor}))};
  });
  const ranked = rows.filter(row => row.status === "ready" && row.coverage === 100 && row.score != null && matches(row)).sort((a, b) => (order === "least" ? a.score! - b.score! : b.score! - a.score!) || a.ticker.localeCompare(b.ticker));
  const unknown = rows.filter(row => row.score == null && matches(row));
  const pages = Math.max(1, Math.ceil(ranked.length / 20));
  const currentPage = Math.min(page, pages - 1);
  const selected = comparison.map(ticker => rows.find(row => row.ticker === ticker)).filter((row): row is Row => !!row);
  if (comparisonSort) selected.sort((a, b) => {
    const first = a.factors.find(factor => factor.id === comparisonSort.id)?.value;
    const second = b.factors.find(factor => factor.id === comparisonSort.id)?.value;
    const firstMissing = first == null || !Number.isFinite(first);
    const secondMissing = second == null || !Number.isFinite(second);
    if (firstMissing || secondMissing) return Number(firstMissing) - Number(secondMissing);
    return comparisonSort.direction === "ascending" ? first! - second! : second! - first!;
  });
  const comparisonHeading = (id: string, label: string) => <th key={id} aria-sort={comparisonSort?.id === id ? comparisonSort.direction : "none"}><span className="comparison-sort-heading">{label}<span className="comparison-sort-arrows">{(["ascending", "descending"] as const).map(direction => <button key={direction} type="button" aria-label={`Sort ${label}: ${direction === "ascending" ? "lowest to highest" : "highest to lowest"}`} aria-pressed={comparisonSort?.id === id && comparisonSort.direction === direction} onClick={() => setComparisonSort({id, direction})}>{direction === "ascending" ? "↑" : "↓"}</button>)}</span></span></th>;
  const searchStockButton = (ticker: string) => <button className="investment-search-stock" type="button" aria-label={`Search ${names[ticker] ?? ticker} on dashboard`} title="Search on dashboard" onClick={() => onSearchStock(names[ticker] ?? ticker)}><Search size={16} aria-hidden="true" /></button>;
  return <section className="market-watch investment-risk" aria-label="Investment risk indicators">
    <div className="indicator-control-bar"><div><select className="investment-year-select" aria-label="Risk assessment years" value={years} onChange={event => {setYears(Number(event.target.value)); setPage(0);}}>{[1, 3, 5].map(year => <option key={year} value={year}>{year}-year risk assessment</option>)}</select><p>Market measures and SEC financial health · Fixed rules, not a validated prediction</p></div><div className="indicator-filters">
      <label>Find a stock<input type="search" placeholder="Company name or stock code" value={search} onChange={event => {setSearch(event.target.value); setPage(0);}} /></label>
      <RiskSort value={order} onChange={value => {setOrder(value); setPage(0);}} />
    </div></div>
    <p className="investment-basis">Ranking uses historical market risk: volatility, peak-to-trough losses, worst-day losses, trading liquidity and market sensitivity. Higher scores mean higher measured risk—not a stronger rise or fall signal. Financial health is reviewed separately.</p>
    <details className="indicator-help"><summary>How the risk score works</summary>
      <p>All stocks use the same selected {years * 252}-return window ({years * 252 + 1} completed sessions). Longer windows may reveal older losses. Each measure is mapped to an explicit 0–100 risk scale: volatility 15–60%, maximum drawdown 10–60%, average worst-5%-day loss 2–8%, turnover $100m–$1m (log scale), absolute beta 0.5–2.0. Values beyond the endpoints are capped.</p>
      <p>Weights: volatility 25%, drawdown 25%, tail losses 25%, liquidity 15%, beta 10%. Lower: below 33; Moderate: 33 to below 67; Higher: 67+. These are transparent screening rules, not calibrated probabilities or investment recommendations. Stocks with missing inputs or short histories are not ranked.</p>
      <p>Financial-health facts come from SEC filings, with dates and stale-data labels. The market-risk index does not measure valuation, your portfolio concentration, currency exposure, future bankruptcy probability, or suitability for your goals.</p>
      <p><a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability" target="_blank" rel="noreferrer">SEC: liquidity risk</a> · <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/how-read" target="_blank" rel="noreferrer">SEC: financial statements and risk disclosures</a></p>
    </details>
    {error && <p role="alert">{error}</p>}
    {!scan && !error && <p role="status">Preparing the investment-risk scan…</p>}
    {scan && <div className="indicator-scan-panel"><div className="scan-status-row"><p role="status">{!current ? "Updating previous session" : scan.complete ? "Scan complete" : "Scanning investment risk"} · {scan.processed}/{scan.universe.length} stocks</p><div className="investment-scan-actions">
      {(!scan.complete || scan.unavailable.length > 0 || unknown.some(row => row.status !== "limited_history" || !row.fullHistoryChecked)) && <button type="button" onClick={() => setRequest(previous => ({id: (previous?.id ?? 0) + 1, mode: "recover"}))}>{scan.complete ? "Recover missing data" : "Continue scan"}</button>}
      <button type="button" disabled={!scan.complete} onClick={() => setRequest(previous => ({id: (previous?.id ?? 0) + 1, mode: "restart"}))}>Rescan</button></div></div>
      {!scan.complete && <progress aria-label="Stocks assessed for investment risk" value={scan.processed} max={scan.universe.length} />}
      <p className="indicator-scan-meta">Session {scan.expectedSession} · {scan.unavailable.length} downloads awaiting recovery · {unknown.length} with incomplete risk data{!scan.complete ? ` · ${scan.universe.length - scan.processed} stocks still waiting to be assessed` : ""}</p>
      {scan.recoveryAt && <p className="indicator-scan-meta">Last recovery: {new Date(scan.recoveryAt).toLocaleTimeString()} · {scan.recoveryRecovered ?? 0} restored out of {scan.recoveryAttempted ?? 0} retried. Unresolved gaps retry automatically.</p>}
    </div>}
    <section className="indicator-comparison" aria-label="Compare investment risk"><header><h3>Compare stocks ({comparison.length}/5)</h3>{comparison.length > 0 && <button type="button" onClick={() => setComparison([])}>Clear comparison</button>}</header><p>Select up to five stocks. Selections stay when you search, sort, or change pages.</p>
      {selected.length > 0 && <div className="indicator-comparison-scroll"><table><thead><tr><th>Company / code</th><th>Market risk</th>{comparisonHeading("volatility", "Volatility")}{comparisonHeading("drawdown", "Largest loss")}{comparisonHeading("tail_loss", "Tail loss / day")}{comparisonHeading("liquidity", "Daily turnover")}<th>Beta</th><th>Selection</th></tr></thead><tbody>{selected.map(row => <tr key={row.ticker}><th><div className="investment-company-search"><span><StockIdentity ticker={row.ticker} name={names[row.ticker]}/></span>{searchStockButton(row.ticker)}</div></th><td data-risk={tone(row)}>{row.score == null ? "Unknown" : `${row.score}/100 · ${row.level}`}</td>{["volatility", "drawdown", "tail_loss", "liquidity", "beta"].map(id => <td key={id}>{metric(row, id)}</td>)}<td><button type="button" onClick={() => setComparison(values => toggleComparison(values, row.ticker))}>Remove</button></td></tr>)}</tbody></table></div>}
    </section>
    <p role="status">{ranked.length ? `Showing ${currentPage * 20 + 1}–${Math.min((currentPage + 1) * 20, ranked.length)} of ${ranked.length} ranked stocks` : "No fully covered stocks available yet"}</p>
    <ol className="market-ranking">{ranked.slice(currentPage * 20, (currentPage + 1) * 20).map((row, index) => <li key={`${scan?.expectedSession}:${row.ticker}`} className="investment-card"><div className="investment-card-actions">{searchStockButton(row.ticker)}<button className="investment-compare" type="button" aria-pressed={comparison.includes(row.ticker)} disabled={!comparison.includes(row.ticker) && comparison.length >= 5} onClick={() => setComparison(values => toggleComparison(values, row.ticker))}>{comparison.includes(row.ticker) ? "✓ Selected" : "+ Compare"}</button></div>
      <details><summary><span>{currentPage * 20 + index + 1}. <StockIdentity ticker={row.ticker} name={names[row.ticker]}/></span><strong data-risk={tone(row)}>{row.score}/100 <small>{row.level} market risk</small></strong></summary>
        <p>Window {row.from} – {row.asOf} · Coverage {row.coverage}/100 · {row.sessions} completed closes</p>
        <ul className="investment-factors">{row.factors.map(factor => <li key={factor.id}><div><strong>{factor.label}</strong><p>{factor.explanation}</p></div><div><strong>{value(factor)}</strong><small>{factor.risk == null ? "Unknown" : `${factor.risk}/100 factor risk · ${factor.weight}% weight`}</small></div></li>)}</ul>
        <FinancialHealth key={`${row.ticker}:${row.asOf}`} ticker={row.ticker} session={row.asOf} />
        <RiskValidation key={`${row.ticker}:${row.asOf}:${years}`} ticker={row.ticker} session={row.asOf} years={years} />
      </details></li>)}</ol>
    <div className="indicator-pagination"><button type="button" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>Previous</button><span>Page {currentPage + 1} of {pages} · 20 per page</span><button type="button" disabled={currentPage + 1 >= pages} onClick={() => setPage(currentPage + 1)}>Next</button></div>
    {unknown.length > 0 && <details className="risk-market-details"><summary>Unranked: incomplete or limited history ({unknown.length})</summary><p>Unknown is not low risk. A full, current, gap-free {years}-year window and all five risk measures are required.</p><ul>{unknown.map(row => <li key={row.ticker}><strong><StockIdentity ticker={row.ticker} name={names[row.ticker]}/></strong> · {row.status.replaceAll("_", " ")} · Coverage {row.coverage}/100 · {row.sessions}/{row.requiredSessions ?? years * 252 + 1} closes
      {row.issues?.map(issue => <p key={issue.code}>{issue.message}</p>)}
      {row.status === "limited_history" && row.fullHistoryChecked && <small>Excluded from rankings until enough genuine history exists.</small>}
    </li>)}</ul></details>}
    {!!scan?.unavailable.length && <details className="risk-market-details"><summary>Downloads awaiting recovery ({scan.unavailable.length})</summary><p>Provider downloads failed for these stocks. Only these failures are retried; verified stocks stay available.</p><p>{scan.unavailable.map(ticker => <StockIdentity key={ticker} ticker={ticker}/>)}</p></details>}
  </section>;
}
