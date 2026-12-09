import { Info } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { stockResponse } from "./stockResponse";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";

type SavedRow = {
  _id?: string;
  exitAt?: number;
  ticker: string;
  modelType: string;
  targetKey: string;
  status: string;
  predictedReturn: number;
  actualReturn?: number;
};

export default function SavedForecastAccuracy({
  ticker,
  modelType,
  targetKey,
  hasHistoricalBenchmark,
  receipt,
  onCompare,
}: {
  ticker: string;
  modelType: string;
  targetKey: string;
  hasHistoricalBenchmark: boolean;
  onCompare: () => void;
  receipt?: { saved?: boolean; recordId?: string; rows: unknown[] };
}) {
  const infoId = useId();
  const fetcher = useAuthenticatedFetch();
  const active = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [scores, setScores] = useState<{
    count: number;
    correct: number;
    totalError: number;
    currentStatus?: string;
  } | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  async function check() {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setBusy(true);
    setError("");
    let cursor = "";
    let count = 0;
    let correct = 0;
    let totalError = 0;
    let currentStatus: string | undefined;
    try {
      while (!controller.signal.aborted) {
        const page = (await stockResponse(
          await fetcher(
            "/api/predictions?cursor=" + encodeURIComponent(cursor),
            { signal: controller.signal },
          ),
        )) as { rows: SavedRow[]; hasMore: boolean; cursor: string | null };

        for (const row of page.rows) {
          if (receipt?.recordId && row._id === receipt.recordId) currentStatus = row.status;
          if (
            row.ticker !== ticker ||
            row.modelType !== modelType ||
            row.targetKey !== targetKey ||
            row.status !== "settled" ||
            typeof row.actualReturn !== "number" ||
            !Number.isFinite(row.actualReturn) ||
            !Number.isFinite(row.predictedReturn)
          )
            continue;
          count += 1;
          if (Math.sign(row.actualReturn) === Math.sign(row.predictedReturn))
            correct += 1;
          totalError += Math.abs(row.actualReturn - row.predictedReturn);
        }
        if (!page.hasMore) break;
        if (!page.cursor || page.cursor === cursor)
          throw new Error("Could not read all saved forecast results.");
        cursor = page.cursor;
      }
      if (!controller.signal.aborted) setScores({ count, correct, totalError, currentStatus });
    } catch {
      if (!controller.signal.aborted)
        setError("Saved forecast results are temporarily unavailable.");
    } finally {
      active.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  const savedRow = receipt?.saved && receipt.recordId
    ? (receipt.rows as SavedRow[]).find((row) => row?._id === receipt.recordId)
    : undefined;
  const closeTime = savedRow?.exitAt;
  // The predictions service waits one hour after the recorded market close.
  const resultTime = savedRow && (scores?.currentStatus ?? savedRow.status) === "pending" &&
    typeof closeTime === "number" && Number.isFinite(closeTime)
    ? new Date(closeTime + 60 * 60 * 1000)
    : null;
  const hasResults = scores != null && scores.count > 0;
  return (
    <section
      className="saved-accuracy"
      aria-label="Accuracy on your saved forecasts"
    >
      <div className="saved-accuracy-heading">
        <h4>Saved forecast accuracy</h4>
        <button
          type="button"
          className="backtest-info-button"
          popoverTarget={infoId}
          aria-haspopup="dialog"
          aria-label="About saved forecast accuracy"
        >
          <Info size={15} aria-hidden="true" />
        </button>
        <div className="saved-accuracy-actions">
          <button type="button" className="saved-accuracy-check" onClick={onCompare}>
            Compare models
          </button>
          <button
            type="button"
            className="saved-accuracy-check"
            disabled={busy}
            onClick={() => void check()}
          >
            {busy ? "Checking…" : scores ? "Refresh results" : "Check results"}
          </button>
        </div>
      </div>
      <div
        id={infoId}
        className="chart-info-popup"
        role="dialog"
        popover="auto"
        aria-label="About saved forecast accuracy"
      >
        <strong>How saved forecasts are scored</strong>
        <svg
          className="metric-picture"
          viewBox="0 0 328 188"
          role="img"
          aria-label="Example with two completed forecasts. The first forecast was up 2% and the stock rose 1%, so the direction matched and the error was 1 percentage point. The second forecast was down 1% and the stock rose 1%, so the direction missed and the error was 2 percentage points. One out of two directions matched, for 50% accuracy. The average error was 1.5 percentage points."
        >
          <rect width="328" height="188" rx="12" className="metric-picture-background" />
          <g fill="currentColor" textAnchor="middle" fontSize="12">
            <text x="164" y="24" fontWeight="600">Example · 2 completed forecasts</text>
            <text x="47" y="55">Forecast</text>
            <text x="119" y="55">Actual</text>
            <text x="199" y="55">Direction</text>
            <text x="281" y="55">Error</text>
            <text x="47" y="81">↑ 2%</text>
            <text x="119" y="81">↑ 1%</text>
            <text x="199" y="81">✓ Match</text>
            <text x="281" y="81">1 pp</text>
            <text x="47" y="105">↓ 1%</text>
            <text x="119" y="105">↑ 1%</text>
            <text x="199" y="105">× Miss</text>
            <text x="281" y="105">2 pp</text>
            <path d="M16 120H312" stroke="currentColor" opacity=".2" />
            <text x="82" y="143" fontWeight="600">1 of 2 correct = 50%</text>
            <text x="241" y="143" fontWeight="600">Average error: 1.5 pp</text>
            <text x="164" y="170">pp = percentage points</text>
          </g>
        </svg>
        <small>
          Counts completed forecasts for this stock, model and period. Model
          versions may differ.
        </small>
      </div>
      <div className="result-metrics saved-accuracy-metrics" aria-live="polite">
        <div>
          <span>Correct direction</span>
          <strong>
            {hasResults
              ? ((100 * scores.correct) / scores.count).toFixed(1) + "%"
              : "—"}
          </strong>
        </div>
        <div>
          <span>Completed forecasts</span>
          <strong>{scores?.count.toLocaleString() ?? "—"}</strong>
        </div>
        <div>
          <span>Average error</span>
          <strong>
            {hasResults
              ? ((100 * scores.totalError) / scores.count).toFixed(2) + " pp"
              : "—"}
          </strong>
        </div>
      </div>
      {(scores?.count === 0 || !hasHistoricalBenchmark) && (
        <p className="risk-caption" role="status">
          {[
            scores?.count === 0 && "No completed forecasts yet",
            !hasHistoricalBenchmark && "No stock-specific historical benchmark available",
          ].filter(Boolean).join(" · ")}
        </p>
      )}
      {resultTime && (
        <p className="risk-caption">
          {resultTime.getTime() > Date.now() ? "Result expected after " : "Result can be checked since "}
          <time dateTime={resultTime.toISOString()}>
            {new Intl.DateTimeFormat(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(resultTime)}
          </time>
          {" (local time). Closing-price updates may take longer."}
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
