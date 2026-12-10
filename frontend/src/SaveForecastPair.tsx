import { useEffect, useRef, useState } from "react";
import type { Period } from "./forecastPeriods";
import { stockResponse } from "./stockResponse";
import { waitForTraining } from "./trainingJob";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";

export const comparisonModels = [
  ["peer_confirmed_ridge", "Peer-confirmed Ridge"],
  ["self_learning_catboost", "Self-learning CatBoost hybrid"],
  ["hist_gradient_boosting", "Gradient Boosting"],
  ["volatility_calibrated_gradient_boosting", "Volatility-calibrated Gradient Boosting"],
  ["ridge", "Ridge regression"],
  ["hybrid", "Hybrid (experimental)"],
] as const;
type Model = (typeof comparisonModels)[number][0];
export type SavedRow = {
  _id: string;
  ticker: string;
  modelType: Model;
  targetKey: Period;
  signalDate: string;
  entryDate: string;
  entryAt: number;
  predictedReturn: number;
  actualReturn?: number;
  exitDate: string;
  status: string;
};
type Receipt = { saved?: boolean; recordId?: string; rows: unknown[] };
type Progress = { message: string; row?: SavedRow };

export default function SaveForecastPair({ ticker, period, signalDate, onSaved, missingModel, }: {
  ticker: string;
  period: Period;
  signalDate: string;
  onSaved: (row: SavedRow) => void;
  missingModel: Model;
}) {
  const fetcher = useAuthenticatedFetch();
  const request = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<Partial<Record<Model, Progress>>>({});
  useEffect(() => () => request.current?.abort(), []);

  function confirmedRow(receipt: Receipt, model: Model) {
    if (!receipt.saved || !receipt.recordId) return undefined;
    return (receipt.rows as SavedRow[]).find((item) =>
      item._id === receipt.recordId && item.ticker === ticker && item.modelType === model &&
      item.targetKey === period && item.signalDate === signalDate &&
      item.entryDate && item.exitDate,
    );
  }

  function showSaved(model: Model, row: SavedRow) {
    setProgress((current) => ({
      ...current,
      [model]: { row, message: row.status === "settled" ? "Saved · Result available" : "Saved · Pending result" },
    }));
  }

  async function retryForecast() {
    if (request.current) return;
    const controller = new AbortController();
    const { signal } = controller;
    request.current = controller;
    setBusy(true);
    try {
      const model = missingModel;
      setProgress((current) => ({ ...current, [model]: { message: "Preparing forecast…" } }));
      try {
        const load = async () => stockResponse(await fetcher(
          "/api/state?" + new URLSearchParams({ ticker, model_type: model, target_key: period }),
          { signal },
        ));
        let result = await load();
        if (result.forecastNeedsRetraining || (!result.modelReady && !result.forecastError)) {
          await waitForTraining(fetcher, { ticker, model_type: model, target_key: period }, {
            signal,
            onProgress: (job) => {
              if (!signal.aborted) {
                setProgress((current) => ({ ...current, [model]: { message: job.message } }));
              }
            },
          });
          result = await load();
        }
        if (result.ticker !== ticker || result.modelType !== model || result.targetKey !== period) {
          throw new Error("The returned forecast did not match this request.");
        }
        if (!result.forecast) throw new Error(result.forecastError || "Forecast unavailable.");
        if (result.forecast.as_of !== signalDate) {
          throw new Error("The signal date changed. Run Show results again to start a new pair.");
        }
        if (!result.saveForecast) throw new Error("This forecast is outside its recording window or cannot be saved.");
        const receipt = await stockResponse(await fetcher("/api/predictions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ticker, model_type: model, target_key: period, save_forecast: result.saveForecast,
          }),
          signal,
        }));
        const row = confirmedRow(receipt, model);
        if (!row) throw new Error(receipt.message || "The save could not be confirmed.");
        if (signal.aborted) return;
        showSaved(model, row);
        onSaved(row);
      } catch (error) {
        if (signal.aborted) return;
        const message = error instanceof Error ? error.message : "Forecast could not be saved.";
        setProgress((current) => ({ ...current, [model]: { message } }));
      }
    } finally {
      request.current = null;
      if (!signal.aborted) setBusy(false);
    }
  }

  const done = !!progress[missingModel]?.row;
  return (
    <section className="saved-accuracy" aria-label="Save forecasts for model comparison">
      <div className="saved-accuracy-heading">
        <button className="saved-accuracy-check" type="button" disabled={busy || done} onClick={() => void retryForecast()}>
          {busy ? "Saving forecast…" : done ? "Forecast saved" : "Retry missing forecast"}
        </button>
      </div>
      <div aria-live="polite">
        {comparisonModels.map(([model, label]) => progress[model] && (
          <p key={model} className="risk-caption">{label} · {progress[model].message}</p>
        ))}
      </div>
    </section>
  );
}
