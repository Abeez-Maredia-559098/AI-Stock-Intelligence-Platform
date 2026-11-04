import {Info} from "lucide-react";
import "./HistoricalEvents.css";
import {useEffect, useId, useState} from "react";
import {useAuthenticatedFetch} from "./useAuthenticatedFetch";
import {stockResponse} from "./stockResponse";
import {periodLabel} from "./forecastPeriods";
import BacktestDrawdown from "./BacktestDrawdown";

type Batch = {runId: string; state: string; completed: number; total: number; successful?: number; skipped?: number; failed?: number; updatedAt: string; current?: {ticker: string; model?: string; target?: string; stage: string}};
type Report = {batch: Batch | null; config?: {asOf: string; historyStart: string; notes: string[]; tickers?: string[]}; csv?: string};

export default function HorizonBacktestStatus() {
  const apiFetch = useAuthenticatedFetch();
  const infoId = useId();
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const next = await stockResponse(await apiFetch("/api/backtests/horizons", {signal: controller.signal})) as Report;
        if (!controller.signal.aborted) {setReport(next); setError(""); timer = setTimeout(() => void poll(), 30000);}
      } catch {if (!controller.signal.aborted) {setError("Batch status could not be loaded. Retrying shortly."); timer = setTimeout(() => void poll(), 30000);}}
    }
    void poll();
    return () => {controller.abort(); clearTimeout(timer);};
  }, [apiFetch]);
  async function download() {
    setDownloading(true);
    try {
      const next = await stockResponse(await apiFetch("/api/backtests/horizons?results=true")) as Report;
      if (!next.csv) {setError("No completed backtest results have been exported yet."); return;}
      const url = URL.createObjectURL(new Blob([next.csv], {type: "text/csv;charset=utf-8"}));
      const link = document.createElement("a"); link.href = url; link.download = `backtests-${next.config?.tickers?.length === 1 ? next.config.tickers[0] : "all-stocks"}-${next.batch?.runId ?? "results"}.csv`; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {setError("Results could not be downloaded. Please retry.");}
    finally {setDownloading(false);}
  }
  const batch = report?.batch;
  if (!batch) return error ? <p role="status">{error}</p> : null;
  return <section className="horizon-backtest-status" style={{margin: "24px 0", padding: 20, border: "1px solid var(--line)", borderRadius: 12}}>
    <div className="backtest-status-heading"><h3>{report.config?.tickers?.length === 1 ? report.config.tickers[0] === "AAPL" ? "Apple (AAPL) backtests" : `${report.config.tickers[0]} backtests` : "All-stock backtests"} · All three models</h3><button type="button" className="backtest-info-button" popoverTarget={infoId} aria-haspopup="dialog" aria-label="Backtest information"><Info size={17}/></button></div>
    <div id={infoId} popover="auto" role="dialog" aria-label="Backtest information" className="chart-info-popup"><strong>Backtest information</strong><p className="risk-caption">15 sessions, 1 month, 3 months, 6 months and 1 year. History from {report.config?.historyStart} through {report.config?.asOf}. This background run can take a long time; completed work is saved and can be resumed.</p></div>
    <p role="status">{batch.state.replaceAll("_", " ")} · {batch.completed.toLocaleString()} / {batch.total.toLocaleString()} stock–model–period tests</p>
    <progress value={batch.completed} max={batch.total} aria-label="Backtest progress" style={{width: "100%"}} />
    <p>{batch.successful ?? 0} successful · {batch.skipped ?? 0} insufficient / unavailable · {batch.failed ?? 0} failed</p>
    {batch.current && batch.state === "running" && <p>Testing {batch.current.ticker ?? report.config?.tickers?.[0]}{batch.current.target ? ` · ${periodLabel(batch.current.target)}` : ""}{batch.current.model ? ` · ${batch.current.model === "ridge" ? "Ridge regression" : batch.current.model === "hybrid" ? "Hybrid" : "Gradient Boosting"}` : ""}</p>}
    
    <button type="button" disabled={downloading || !batch.completed} onClick={() => void download()}>{downloading ? "Downloading…" : "Download available results"}</button>
    {error && <p role="alert">{error}</p>}
    {report.config?.tickers?.length === 1 && <BacktestDrawdown runId={batch.runId} />}
    <details><summary>Backtest method and limitations</summary><ul>{report.config?.notes.map(note => <li key={note}>{note}</li>)}</ul><p>Progress updated {new Date(batch.updatedAt).toLocaleString()}. Long-horizon results with few independent trades are flagged in the export.</p></details>
  </section>;
}
