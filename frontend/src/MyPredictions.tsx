import PairedPredictions, { type OpenForecastDashboard } from "./PairedPredictions";
import { Info } from "lucide-react";
import "./HistoricalEvents.css";
import { loadStockDirectory } from "./stockDirectoryLoader";
import { StockIdentity } from "./StockIdentity";
import { FORECAST_PERIODS, periodLabel, type Period } from "./forecastPeriods";
import { useEffect, useId, useRef, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
import "./MyPredictions.css";
import { filteredPredictionPage } from "./predictionFilters";
import type {
  ModelFilter,
  PredictionFilter,
  SessionFilter,
} from "./predictionFilters";

type Prediction = {
  _id: string;
  _creationTime: number;
  ticker: string;
  modelType: string;
  targetKey: string;
  signalDate: string;
  predictedReturn: number;
  status: "pending" | "settled";
  actualReturn?: number;
  exitDate: string;
  modelHash: string;
};
type Page = { rows: Prediction[]; cursor: string | null; hasMore: boolean };
const percent = (value?: number) =>
  value == null || !Number.isFinite(value)
    ? "—"
    : `${value > 0 ? "+" : ""}${(value * 100).toFixed(2)}%`;
const date = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
type Summary = {
  wins: number;
  losses: number;
  pending: number;
  unknown: number;
  total: number;
};

function PredictionCard({
  prediction,
  onChecked,
}: {
  prediction: Prediction;
  onChecked: () => void;
}) {
  const modelInfoId = useId();
  const apiFetch = useAuthenticatedFetch();
  const [result, setResult] = useState<Prediction | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);
  async function check() {
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError("");
    try {
      const data = (await stockResponse(
        await apiFetch(
          `/api/predictions/result?id=${encodeURIComponent(prediction._id)}`,
          { signal: controller.signal },
        ),
      )) as { prediction: Prediction | null };
      if (controller.signal.aborted) return;
      if (!data.prediction)
        throw new Error(
          "This saved prediction could not be found in your account.",
        );
      setResult(data.prediction);
      onChecked();
    } catch (reason) {
      if (!controller.signal.aborted)
        setError(
          reason instanceof Error ? reason.message : "Could not check results.",
        );
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }
  const row = result ?? prediction;
  const settled = row.status === "settled" && Number.isFinite(row.actualReturn);
  const win =
    settled && Math.sign(row.predictedReturn) === Math.sign(row.actualReturn!);
  return (
    <li className="saved-prediction-card">
      <div className="my-prediction-title">
        <h3>
          <StockIdentity ticker={row.ticker} />
        </h3>
        <span>{row.status === "settled" ? "Completed" : "Pending"}</span>
      </div>
      <p>
        {row.modelType === "ridge"
          ? "Ridge regression"
          : row.modelType === "hist_gradient_boosting"
            ? "Gradient Boosting"
            : row.modelType === "volatility_calibrated_gradient_boosting"
              ? "Volatility-calibrated Gradient Boosting"
            : row.modelType === "hybrid"
              ? "Hybrid (experimental)"
              : row.modelType === "peer_confirmed_ridge"
                ? "Peer-confirmed Ridge"
                : row.modelType === "self_learning_catboost"
                  ? "Self-learning CatBoost hybrid"
                  : row.modelType === "pooled_catboost"
                    ? "Pooled CatBoost"
                    : row.modelType}{" "}
        · {periodLabel(row.targetKey)}
      </p>
      <dl>
        <div>
          <dt>Predicted move</dt>
          <dd
            className={
              row.predictedReturn > 0
                ? "positive"
                : row.predictedReturn < 0
                  ? "negative"
                  : ""
            }
          >
            {percent(row.predictedReturn)}
          </dd>
        </div>
        <div>
          <dt>Signal date</dt>
          <dd className="saved-date">{date(row.signalDate)}</dd>
        </div>
      </dl>
      <p>
        Ends {date(row.exitDate)} · Saved{" "}
        {new Date(row._creationTime).toLocaleDateString()}
      </p>
      <button
        type="button"
        className="check-prediction-result"
        disabled={busy}
        onClick={() => void check()}
      >
        {busy ? "Checking…" : result ? "Check results again" : "Check results"}
      </button>
      {error && <p role="alert">{error}</p>}
      {result && (
        <div className="saved-result" aria-live="polite">
          <strong
            className={
              settled ? (win ? "prediction-win" : "prediction-loss") : ""
            }
          >
            {settled
              ? win
                ? "Win — direction matched"
                : "Loss — direction did not match"
              : "Awaiting actual results"}
          </strong>
          <dl>
            <div>
              <dt>Predicted</dt>
              <dd
                className={
                  row.predictedReturn > 0
                    ? "positive"
                    : row.predictedReturn < 0
                      ? "negative"
                      : ""
                }
              >
                {percent(row.predictedReturn)}
              </dd>
            </div>
            <div>
              <dt>Actual</dt>
              <dd
                className={
                  settled && row.actualReturn! > 0
                    ? "positive"
                    : settled && row.actualReturn! < 0
                      ? "negative"
                      : ""
                }
              >
                {settled ? percent(row.actualReturn) : "Pending"}
              </dd>
            </div>
          </dl>
          {!settled && (
            <p>
              Results are collected after the forecast period ends, with at
              least one hour allowed for closing prices. Check again later.
            </p>
          )}
          <p className="my-prediction-created">
            <span>
              Model version {row.modelHash.slice(0, 8)} · Before trading costs.
            </span>
            <button
              type="button"
              className="backtest-info-button model-version-info"
              popoverTarget={modelInfoId}
              aria-haspopup="dialog"
              aria-label="About model versions and trading costs"
            >
              <Info size={16} aria-hidden="true" />
            </button>
          </p>
          <div
            id={modelInfoId}
            popover="auto"
            role="dialog"
            aria-label="About model versions and trading costs"
            className="chart-info-popup"
          >
            <strong>Model version</strong>
            <p>
              This short code identifies the saved trained model used for this
              prediction. It helps distinguish model versions; it is not an
              accuracy or confidence score.
            </p>
            <p>
              Self-learning corrections are tracked separately from this
              trained-model code.
            </p>
            <strong>Before trading costs</strong>
            <p>The displayed result excludes fees and other trading costs.</p>
          </div>
        </div>
      )}
    </li>
  );
}

export default function MyPredictions({
  refreshKey, onOpenDashboard, initialComparison,
}: {
  refreshKey: number;
  onOpenDashboard: OpenForecastDashboard;
  initialComparison?: { ticker: string; period: Period; signalDate?: string };
}) {
  const apiFetch = useAuthenticatedFetch();
  const resultsInfoId = useId();
  const [refresh, setRefresh] = useState(0);
  const [view, setView] = useState<"individual" | "comparison">(initialComparison ? "comparison" : "individual");
  const [filter, setFilter] = useState<PredictionFilter>("all");
  const [session, setSession] = useState<SessionFilter>("all");
  const [model, setModel] = useState<ModelFilter>("all");
  const [stockSearch, setStockSearch] = useState("");
  const [search, setSearch] = useState("");
  const [names, setNames] = useState<Record<string, string>>({});
  const [directoryRevision, setDirectoryRevision] = useState(0);
  const [directoryError, setDirectoryError] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSearch(stockSearch.trim()), 250);
    return () => clearTimeout(timer);
  }, [stockSearch]);
  useEffect(() => {
    const controller = new AbortController();
    loadStockDirectory(apiFetch, controller.signal)
      .then((data: { stocks: { ticker: string; name: string }[] }) => {
        if (!controller.signal.aborted) {
          setNames(
            Object.fromEntries(
              data.stocks.map((row) => [row.ticker, row.name]),
            ),
          );
          setDirectoryRevision((value) => value + 1);
          setDirectoryError(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setDirectoryError(true);
      });
    return () => controller.abort();
  }, [apiFetch, refresh]);
  const summaryKey = `${refreshKey}:${refresh}`;
  const key = JSON.stringify([
    summaryKey,
    filter,
    session,
    model,
    search,
    directoryRevision,
  ]);
  const [snapshot, setSnapshot] = useState<
    (Page & { key: string; error?: string }) | null
  >(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [summaryError, setSummaryError] = useState("");
  const [summaryRefresh, setSummaryRefresh] = useState(0);
  const moreController = useRef<AbortController | null>(null);
  const page = snapshot?.key === key ? snapshot : null;
  useEffect(() => {
    const controller = new AbortController();
    async function loadSummary() {
      const totals = { wins: 0, losses: 0, pending: 0, unknown: 0, total: 0 };
      let cursor: string | null = null;
      const seen = new Set<string>();
      try {
        setSummary(null);
        setSummaryError("");
        while (!controller.signal.aborted) {
          const data = (await stockResponse(
            await apiFetch(
              `/api/predictions/summary${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`,
              { signal: controller.signal },
            ),
          )) as Summary & { isDone: boolean; continueCursor: string };
          for (const field of [
            "wins",
            "losses",
            "pending",
            "unknown",
            "total",
          ] as const)
            totals[field] += data[field];
          if (data.isDone) {
            if (!controller.signal.aborted) setSummary(totals);
            return;
          }
          if (!data.continueCursor || seen.has(data.continueCursor))
            throw new Error("Overall results could not be fully verified.");
          seen.add(data.continueCursor);
          cursor = data.continueCursor;
        }
      } catch {
        if (!controller.signal.aborted)
          setSummaryError(
            "Could not load your overall results. Refresh to retry.",
          );
      }
    }
    void loadSummary();
    return () => controller.abort();
  }, [apiFetch, summaryKey, summaryRefresh]);
  useEffect(() => {
    const controller = new AbortController();
    filteredPredictionPage<Prediction>(
      (cursor) =>
        apiFetch(
          `/api/predictions${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`,
          { signal: controller.signal },
        ).then(stockResponse),
      filter,
      null,
      session,
      model,
      search,
      names,
    )
      .then((data: Page) => {
        if (!controller.signal.aborted) {
          setSnapshot({ ...data, key });
          setLoadingMore(false);
        }
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setSnapshot({
            key,
            rows: [],
            cursor: null,
            hasMore: false,
            error:
              reason instanceof Error
                ? reason.message
                : "Could not load your predictions.",
          });
      });
    return () => {
      controller.abort();
      moreController.current?.abort();
    };
  }, [apiFetch, key, filter, session, model, search, names]);

  async function loadMore() {
    if (!page?.hasMore || !page.cursor || loadingMore) return;
    const controller = new AbortController();
    moreController.current = controller;
    setLoadingMore(true);
    try {
      const next = await filteredPredictionPage<Prediction>(
        (cursor) =>
          apiFetch(
            `/api/predictions?cursor=${encodeURIComponent(cursor ?? "")}`,
            { signal: controller.signal },
          ).then(stockResponse),
        filter,
        page.cursor,
        session,
        model,
        search,
        names,
      );
      if (!controller.signal.aborted)
        setSnapshot((current) =>
          current?.key === key
            ? {
                ...next,
                key,
                rows: [
                  ...new Map(
                    [...current.rows, ...next.rows].map((row) => [
                      row._id,
                      row,
                    ]),
                  ).values(),
                ],
              }
            : current,
        );
    } catch (reason) {
      if (!controller.signal.aborted)
        setSnapshot((current) =>
          current?.key === key
            ? {
                ...current,
                error:
                  reason instanceof Error
                    ? reason.message
                    : "Could not load older predictions.",
              }
            : current,
        );
    } finally {
      if (!controller.signal.aborted) setLoadingMore(false);
    }
  }

  return (
    <section aria-labelledby="my-predictions-heading">
      <header>
        <h2 id="my-predictions-heading">Saved Predictions</h2>
        <div className="position-view-actions">
          <button
            type="button"
            className="backtest-info-button"
            popoverTarget={resultsInfoId}
            aria-haspopup="dialog"
            aria-label="How correct and wrong predictions are counted"
          >
            <Info size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setRefresh((value) => value + 1)}
            aria-label="Refresh your predictions"
          >
            Refresh
          </button>
        </div>
      </header>
      <div
        id={resultsInfoId}
        popover="auto"
        role="dialog"
        aria-label="How correct and wrong predictions are counted"
        className="chart-info-popup"
      >
        <p>All your saved forecasts, with individual result checks.</p>
        <p>
          These counts measure whether the predicted direction matched the
          actual move, across all companies, models, and forecast periods.
          Pending results are excluded.
          {summary?.unknown
            ? ` ${summary.unknown} completed records have unavailable results and are excluded.`
            : ""}
        </p>
      </div>

      <div
        className="prediction-overall"
        role="group"
        aria-label="Filter saved predictions"
      >
        <button
          type="button"
          className="prediction-filter"
          data-filter="wins"
          aria-pressed={filter === "wins"}
          onClick={() => setFilter("wins")}
        >
          <span>Overall corrects</span>
          <strong className="prediction-win">{summary?.wins ?? "—"}</strong>
        </button>
        <button
          type="button"
          className="prediction-filter"
          data-filter="losses"
          aria-pressed={filter === "losses"}
          onClick={() => setFilter("losses")}
        >
          <span>Overall wrongs</span>
          <strong className="prediction-loss">{summary?.losses ?? "—"}</strong>
        </button>
        <button
          type="button"
          className="prediction-filter"
          data-filter="pending"
          aria-pressed={filter === "pending"}
          onClick={() => setFilter("pending")}
        >
          <span>Pending</span>
          <strong className="prediction-pending">
            {summary?.pending ?? "—"}
          </strong>
        </button>
        <button
          type="button"
          className="prediction-filter"
          data-filter="all"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          <span>Total saved</span>
          <strong>{summary?.total ?? "—"}</strong>
        </button>
      </div>
      {!summary && !summaryError && (
        <p role="status">Counting results across your complete history…</p>
      )}
      {summaryError && <p role="alert">{summaryError}</p>}
      <div className="prediction-filter-bar">
        <label className="prediction-session-filter">
          Find a stock
          <input
            type="search"
            placeholder="Company name or stock code"
            value={stockSearch}
            onChange={(event) => setStockSearch(event.target.value)}
          />
        </label>
        <label className="prediction-session-filter">
          Forecast period
          <select
            value={session}
            onChange={(event) =>
              setSession(event.target.value as SessionFilter)
            }
          >
            <option value="all">All sessions</option>
            {FORECAST_PERIODS.map((period) => (
              <option key={period.key} value={period.key}>
                {period.label}
              </option>
            ))}
          </select>
        </label>
        <label className="prediction-session-filter">
          Model
          <select
            value={model}
            onChange={(event) => setModel(event.target.value as ModelFilter)}
          >
            <option value="all">All models</option>
            <option value="peer_confirmed_ridge">Peer-confirmed Ridge</option>
            <option value="self_learning_catboost">
              Self-learning CatBoost hybrid
            </option>
            <option value="ridge">Ridge regression</option>
            <option value="hist_gradient_boosting">Gradient Boosting</option>
          <option value="volatility_calibrated_gradient_boosting">Volatility-calibrated Gradient Boosting</option>
            <option value="hybrid">Hybrid (experimental)</option>
          </select>
        </label>
        <button
          type="button"
          disabled={filter === "all" && session === "all" && model === "all" && !stockSearch && !search}
          onClick={() => {
            setFilter("all");
            setSession("all");
            setModel("all");
            setStockSearch("");
            setSearch("");
          }}
        >
          Reset filters
        </button>
      </div>
      {directoryError && (
        <p role="status">
          Company names could not be loaded. Search by stock code, or refresh to
          retry.
        </p>
      )}
      <div className="prediction-view-switch" role="group" aria-label="Saved prediction view">
        <button type="button" aria-pressed={view === "individual"} onClick={() => setView("individual")}>
          Individual forecasts
        </button>
        <button type="button" aria-pressed={view === "comparison"} onClick={() => setView("comparison")}>
          Compare models
        </button>
      </div>
      <div hidden={view !== "comparison"}>
        <PairedPredictions
          refreshKey={`${summaryKey}:${summaryRefresh}`}
          onSaved={() => setRefresh((value) => value + 1)}
          onOpenDashboard={onOpenDashboard}
          highlight={initialComparison}
          filter={filter} session={session} model={model} search={search} names={names}
        />
      </div>
      <div hidden={view !== "individual"}>
      {!page ? (
        <p role="status">Loading your predictions…</p>
      ) : (
        <>
          {page.error && <p role="alert">{page.error}</p>}
          {!page.error && page.rows.length === 0 && (
            <p>
              {filter === "all" &&
              session === "all" &&
              model === "all" &&
              !search
                ? "Your saved predictions will appear here."
                : "No predictions match these filters."}
            </p>
          )}
          <ol className="my-prediction-list">
            {page.rows.map((row) => (
              <PredictionCard
                key={`${key}:${row._id}`}
                prediction={row}
                onChecked={() => setSummaryRefresh((value) => value + 1)}
              />
            ))}
          </ol>
          {page.hasMore && (
            <button
              className="my-predictions-more"
              type="button"
              disabled={loadingMore}
              onClick={() => void loadMore()}
            >
              {loadingMore ? "Loading…" : "Load older predictions"}
            </button>
          )}
        </>
      )}
      </div>
    </section>
  );
}
