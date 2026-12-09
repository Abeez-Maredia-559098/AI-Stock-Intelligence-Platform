import { House } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { periodLabel, periodSessions } from "./forecastPeriods";
import SaveForecastPair, { comparisonModels, type SavedRow } from "./SaveForecastPair";
import { matchesPredictionFilter, type ModelFilter, type PredictionFilter, type SessionFilter } from "./predictionFilters";
import { stockResponse } from "./stockResponse";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";

export type OpenForecastDashboard = (
  ticker: string,
  model: (typeof comparisonModels)[number][0],
  period: SavedRow["targetKey"],
) => void;

type PairRow = Omit<SavedRow, "modelType"> & { modelType: string };

type Pair = Map<string, PairRow>;

function firstForecast(pair: Pair) {
  return pair.values().next().value!;
}
const move = new Intl.NumberFormat("en-US", {
  style: "percent",
  signDisplay: "exceptZero",
  maximumFractionDigits: 2,
});
const hasResult = (row?: PairRow) =>
  row?.status === "settled" && typeof row.actualReturn === "number" && Number.isFinite(row.actualReturn);

function forecastWindowKey(row: PairRow) {
  return JSON.stringify([row.ticker, row.targetKey, row.signalDate, row.entryDate, row.exitDate]);
}

function groupPairs(rows: PairRow[]) {
  const groups = new Map<string, Pair>();
  for (const row of rows) {
    if (
      !row.modelType ||
      !row.signalDate || !row.entryDate || !row.exitDate || !periodSessions(row.targetKey)
    ) continue;
    const key = forecastWindowKey(row);
    const pair = groups.get(key) ?? new Map<string, PairRow>();
    if (!pair.has(row.modelType)) pair.set(row.modelType, row);
    groups.set(key, pair);
  }
  return [...groups].sort(([keyA, pairA], [keyB, pairB]) =>
    firstForecast(pairB).signalDate.localeCompare(firstForecast(pairA).signalDate) ||
    keyA.localeCompare(keyB),
  );
}

function PairCard({ pair, onSaved, complete, onOpenDashboard, highlighted, outcomeFilter }: {
  pair: Pair;
  onSaved: (row: SavedRow) => void;
  complete: boolean;
  highlighted: boolean;
  outcomeFilter: PredictionFilter;
  onOpenDashboard: OpenForecastDashboard;
}) {
  const card = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (highlighted) card.current?.scrollIntoView({ block: "nearest" });
  }, [highlighted]);
  const row = firstForecast(pair);
  const ready = [...pair.values()].filter(hasResult).length;
  const status = `${ready}/${pair.size} saved results ready`;
  const activeKeys = new Set<string>(comparisonModels.map(([model]) => model));
  const additionalModels = [...pair.keys()].filter((model) => !activeKeys.has(model));
  const rows = [
    ...comparisonModels.map(([model, label]) => ({ model, label, retry: model })),
    ...additionalModels.map((model) => ({
      model,
      label: model === "pooled_catboost" ? "Pooled CatBoost" : model,
      retry: undefined,
    })),
  ].filter(({ model }) => {
    if (outcomeFilter === "all") return true;
    const prediction = pair.get(model);
    return prediction !== undefined && matchesPredictionFilter(prediction, outcomeFilter);
  });
  const retryOpen = complete && row.status === "pending" && row.entryAt > Date.now();
  return (
    <li ref={card} className={highlighted ? "saved-prediction-card forecast-window-highlight" : "saved-prediction-card"}>
      <div className="my-prediction-title">
        <strong>{row.ticker} · {periodLabel(row.targetKey)}</strong>
        <span>{status}</span>
      </div>
      <p className="risk-caption">Signal {row.signalDate} · {row.entryDate} to {row.exitDate}</p>
      <div className="forecast-window-table" role="region" aria-label="Forecast comparison table" tabIndex={0}>
        <table className="peer-benchmarks">
          <thead><tr>
            <th scope="col">Model</th><th scope="col">Forecast</th>
            <th scope="col">Actual</th><th scope="col">Error (pp)</th>
          </tr></thead>
          <tbody>
            {rows.map(({ model, label, retry }) => {
              const prediction = pair.get(model);
              const actual = hasResult(prediction) ? prediction?.actualReturn : undefined;
              const predicted = prediction?.predictedReturn;
              let outcomeClass: string | undefined;
              if (prediction && actual === undefined) {
                outcomeClass = "prediction-pending";
              } else if (actual !== undefined && predicted !== undefined) {
                outcomeClass = Math.sign(predicted) === Math.sign(actual)
                  ? "prediction-win"
                  : "prediction-loss";
              }
              return (
                <tr key={model}>
                  <th scope="row">
                    <span className="forecast-window-model">
                      {label}
                      {retry && (
                        <button
                          type="button"
                          className="forecast-dashboard-shortcut"
                          title="Open Dashboard"
                          aria-label={`Open Dashboard for ${row.ticker} with ${label}`}
                          onClick={() => onOpenDashboard(row.ticker, retry, row.targetKey)}
                        >
                          <House size={15} aria-hidden="true" />
                        </button>
                      )}
                    </span>
                  </th>
                  <td className={outcomeClass}>
                    {predicted === undefined ? (complete ? "Missing" : "Checking…") : move.format(predicted)}
                    {!prediction && retry && retryOpen && (
                      <SaveForecastPair
                        ticker={row.ticker} period={row.targetKey} signalDate={row.signalDate}
                        onSaved={onSaved} missingModel={retry}
                      />
                    )}
                  </td>
                  <td className={outcomeClass}>{actual === undefined ? (prediction ? "Pending" : "—") : move.format(actual)}</td>
                  <td>{actual === undefined || predicted === undefined ? "—" : (100 * Math.abs(predicted - actual)).toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </li>
  );
}

export default function PairedPredictions({
  refreshKey, onSaved, filter, session, model, search, names, onOpenDashboard, highlight,
}: {
  refreshKey: string;
  onSaved: () => void;
  filter: PredictionFilter;
  session: SessionFilter;
  model: ModelFilter;
  search: string;
  highlight?: { ticker: string; period: SavedRow["targetKey"]; signalDate?: string };
  names: Record<string, string>;
  onOpenDashboard: OpenForecastDashboard;
}) {
  const fetcher = useAuthenticatedFetch();
  const [state, setState] = useState<{ key: string; pairs?: [string, Pair][]; complete?: boolean; error?: string } | null>(null);
  const [shown, setShown] = useState(20);
  const [showOtherFor, setShowOtherFor] = useState<PredictionFilter | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      const rows: PairRow[] = [];
      const seen = new Set<string>();
      let cursor = "";
      try {
        while (!signal.aborted) {
          const data = await stockResponse(await fetcher(
            "/api/predictions?cursor=" + encodeURIComponent(cursor), { signal },
          )) as { rows: PairRow[]; hasMore: boolean; cursor: string | null };
          rows.push(...data.rows);
          if (!data.hasMore) break;
          if (!cursor && !signal.aborted) {
            const firstPage = groupPairs(rows);
            setState((current) => current?.pairs?.length
              ? current
              : { key: refreshKey, pairs: firstPage, complete: false });
          }
          if (!data.cursor || seen.has(data.cursor)) throw new Error("Could not read all forecast pages.");
          seen.add(data.cursor);
          cursor = data.cursor;
        }
        if (!signal.aborted) setState({ key: refreshKey, pairs: groupPairs(rows), complete: true });
      } catch (error) {
        if (!signal.aborted) setState((previous) => ({
          key: refreshKey,
          pairs: previous?.pairs,
          complete: previous?.complete,
          error: error instanceof Error ? error.message : "Could not load paired forecasts.",
        }));
      }
    }
    void load();
    return () => controller.abort();
  }, [fetcher, refreshKey]);

  function applySaved(row: SavedRow) {
    const windowKey = forecastWindowKey(row);
    setState((current) => {
      if (!current?.pairs) return current;
      return {
        ...current,
        pairs: current.pairs.map(([key, pair]) => {
          if (key !== windowKey) return [key, pair];
          const updated = new Map(pair);
          updated.set(row.modelType, row);
          return [key, updated];
        }),
      };
    });
    onSaved();
  }

  const refreshing = state?.key !== refreshKey || (!state?.complete && !state?.error);
  const query = search.trim().toLowerCase();
  const pairs = (state?.pairs ?? []).filter(([, pair]) => {
    const first = firstForecast(pair);
    return (session === "all" || first.targetKey === session) &&
      (!query || `${first.ticker} ${names[first.ticker] ?? ""}`.toLowerCase().includes(query)) &&
      [...pair.values()].some((row) =>
        (model === "all" || row.modelType === model) && matchesPredictionFilter(row, filter),
      );
  });
  const highlightIndex = highlight?.signalDate ? pairs.findIndex(([, pair]) => {
    const row = firstForecast(pair);
    return row.ticker === highlight.ticker && row.targetKey === highlight.period &&
      row.signalDate === highlight.signalDate;
  }) : -1;
  const visibleCount = Math.max(shown, highlightIndex + 1);
  return (
    <section aria-label="Compare models by forecast window">
      {filter !== "all" && (
        <label className="historical-event-toggle">
          <input
            type="checkbox"
            checked={showOtherFor === filter}
            onChange={(event) => setShowOtherFor(event.target.checked ? filter : null)}
          />
          Show other outcomes
        </label>
      )}
      {refreshing && !pairs.length && <p role="status">Loading paired forecasts…</p>}
      {!refreshing && state?.error && <p role="alert">{state.error}</p>}
      {!refreshing && !state?.error && !pairs.length && <p>No forecast windows match these filters.</p>}
      <ul className="my-prediction-list forecast-window-list">
        {pairs.slice(0, visibleCount).map(([key, pair], index) => <PairCard key={key} pair={pair} highlighted={index === highlightIndex} outcomeFilter={showOtherFor === filter ? "all" : filter} onSaved={applySaved} onOpenDashboard={onOpenDashboard} complete={state?.complete === true} />)}
      </ul>
      {pairs.length > visibleCount && <button type="button" onClick={() => setShown(visibleCount + 20)}>Show older pairs</button>}
    </section>
  );
}
