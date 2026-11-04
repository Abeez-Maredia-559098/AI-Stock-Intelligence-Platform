import {useEffect, useState} from "react";
import {useAuthenticatedFetch} from "./useAuthenticatedFetch";
import {stockResponse} from "./stockResponse";
import {FORECAST_PERIODS} from "./forecastPeriods";
import "./BacktestDrawdown.css";

type Point = {date: string; drawdown: number; referenceDrawdown: number};
type Curve = {model: string; status: string; reason?: string; maxDrawdown?: number; worstDate?: string; referenceMaxDrawdown?: number; trades?: number; points?: Point[]};
type Report = {runId: string; ticker: string; target: string; status: {state: string; completed: number; total: number; successful?: number; failed?: number}; curves: Curve[]; note: string};
const models = [{key: "hist_gradient_boosting", label: "Gradient Boosting", color: "#3b82f6"}, {key: "ridge", label: "Ridge regression", color: "#eab308"}, {key: "hybrid", label: "Hybrid", color: "#a78bfa"}];
const pct = (value?: number) => value == null ? "—" : `${(value * 100).toFixed(2)}%`;

export default function BacktestDrawdown({runId}: {runId: string}) {
  const apiFetch = useAuthenticatedFetch();
  const [target, setTarget] = useState("open_to_close_15d");
  const [snapshot, setSnapshot] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [inspection, setInspection] = useState<{target: string; date: string} | null>(null);
  const report = snapshot?.runId === runId && snapshot.target === target ? snapshot : null;
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const data = await stockResponse(await apiFetch(`/api/backtests/drawdown?target=${encodeURIComponent(target)}`, {signal: controller.signal})) as Report;
        if (!controller.signal.aborted) {setSnapshot(data); setError(""); if (data.status.state !== "complete" && data.status.state !== "interrupted") timer = setTimeout(() => void poll(), 30000);}
      } catch {if (!controller.signal.aborted) {setError("Drawdowns could not be loaded. Retrying shortly."); timer = setTimeout(() => void poll(), 30000);}}
    }
    void poll();
    return () => {controller.abort(); clearTimeout(timer);};
  }, [apiFetch, target, runId]);
  const curves = report?.curves.filter(curve => curve.status === "ok" && curve.points?.length) ?? [];
  const dates = [...new Set(curves.flatMap(curve => curve.points!.map(point => point.date)))].sort();
  const start = dates.length ? Date.parse(dates[0]) : 0;
  const end = dates.length ? Date.parse(dates[dates.length - 1]) : 1;
  const low = Math.min(-.01, ...curves.flatMap(curve => curve.points!.flatMap(point => [point.drawdown, point.referenceDrawdown])));
  const x = (date: string) => 56 + (Date.parse(date) - start) / (end - start || 1) * 660;
  const y = (drawdown: number) => 30 + drawdown / low * 160;
  const reference = curves.reduce<Curve | null>((longest, curve) => !longest || curve.points!.length > longest.points!.length ? curve : longest, null);
  const inspected = inspection?.target === target && dates.includes(inspection.date) ? inspection.date : dates[dates.length - 1];
  return <section className="backtest-drawdown">
    <header><h4>Backtest portfolio drawdown</h4><label>Forecast period<select value={target} onChange={event => setTarget(event.target.value)}>{FORECAST_PERIODS.filter(period => period.sessions >= 15).map(period => <option key={period.key} value={period.key}>{period.label}</option>)}</select></label></header>
    {error && <p role="alert">{error}</p>}
    {!report ? <p role="status">Loading drawdown results…</p> : <>
      <p role="status">{report.status.state === "complete" ? "Drawdown calculations complete" : report.status.state === "interrupted" ? "Drawdown generation was interrupted; completed curves remain available" : "Building daily drawdown charts"} · {report.status.completed}/{report.status.total} model–period curves</p>
      {!!curves.length && <><div className="backtest-drawdown-legend">{models.map(model => <span key={model.key}><i style={{background: model.color}} />{model.label}</span>)}<span><i style={{background: "#f87171"}} />Apple buy-and-hold</span></div>
        <svg viewBox="0 0 760 240" role="slider" tabIndex={0} aria-label="Inspect daily portfolio drawdowns" aria-valuemin={0} aria-valuemax={dates.length - 1} aria-valuenow={Math.max(0, dates.indexOf(inspected))} aria-valuetext={inspected}
          onPointerMove={event => {const matrix = event.currentTarget.getScreenCTM(); if (!matrix) return; const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()); const date = dates.reduce((nearest, date) => Math.abs(x(date) - point.x) < Math.abs(x(nearest) - point.x) ? date : nearest, dates[0]); setInspection({target, date});}}
          onKeyDown={event => {const index = dates.indexOf(inspected); const next = event.key === "Home" ? 0 : event.key === "End" ? dates.length - 1 : event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : null; if (next !== null) {event.preventDefault(); setInspection({target, date: dates[Math.max(0, Math.min(dates.length - 1, next))]});}}}>
          {[0, .5, 1].map(fraction => <g key={fraction}><line x1="56" x2="716" y1={30 + fraction * 160} y2={30 + fraction * 160} stroke="var(--line)" /><text x="48" y={34 + fraction * 160} textAnchor="end">{pct(low * fraction)}</text></g>)}
          {reference && <polyline points={reference.points!.map(point => `${x(point.date)},${y(point.referenceDrawdown)}`).join(" ")} fill="none" stroke="#f87171" strokeWidth="1.5" strokeDasharray="5 4" />}
          {curves.map(curve => <polyline key={curve.model} points={curve.points!.map(point => `${x(point.date)},${y(point.drawdown)}`).join(" ")} fill="none" stroke={models.find(model => model.key === curve.model)?.color ?? "#fff"} strokeWidth="2" />)}
          {inspected && <line x1={x(inspected)} x2={x(inspected)} y1="30" y2="190" stroke="var(--muted)" strokeDasharray="3 3" />}
          <text x="56" y="220">{dates[0]}</text><text x="716" y="220" textAnchor="end">{dates[dates.length - 1]}</text>
        </svg>
        <p className="risk-caption">{inspected}{curves.map(curve => {const point = curve.points!.find(point => point.date === inspected); return ` · ${models.find(model => model.key === curve.model)?.label}: ${point ? pct(point.drawdown) : "outside test window"}`;}).join("")}</p>
      </>}
      <div className="backtest-drawdown-table"><table><thead><tr><th>Model</th><th>Maximum daily drawdown</th><th>Worst date</th><th>Trades</th></tr></thead><tbody>{models.map(model => {const curve = report.curves.find(curve => curve.model === model.key); return <tr key={model.key}><th>{model.label}</th><td>{curve?.status === "ok" ? pct(curve.maxDrawdown) : curve?.reason ?? "Computing…"}</td><td>{curve?.worstDate ?? "—"}</td><td>{curve?.trades ?? "—"}</td></tr>;})}{reference && <tr><th>Apple buy-and-hold</th><td>{pct(reference.referenceMaxDrawdown)}</td><td colSpan={2}>Reference · same calendar window</td></tr>}</tbody></table></div>
      <p className="risk-caption">{report.note}</p>
    </>}
  </section>;
}
