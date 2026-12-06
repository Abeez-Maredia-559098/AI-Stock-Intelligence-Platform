export type ConfirmedHybridForecast = {
  ticker: string;
  target_key: string;
  as_of: string;
  predicted_return: number;
  hybrid: {
    ridgeReturn: number;
    boostingReturn: number;
    ridgeWeight: number;
    feedbackSamples: number;
  };
};
type RecordValue = Record<string, unknown>;
function object(value: unknown): RecordValue | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as RecordValue)
    : null;
}
function finite(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function confirmedHybridForecast(
  value: unknown,
  ticker: string,
  target: string,
): ConfirmedHybridForecast {
  const receipt = object(value);
  const row =
    receipt?.saved === true &&
    typeof receipt.recordId === "string" &&
    Array.isArray(receipt.rows)
      ? receipt.rows.map(object).find((r) => r?._id === receipt.recordId)
      : null;
  if (
    !row ||
    row.ticker !== ticker ||
    row.modelType !== "hybrid" ||
    row.targetKey !== target ||
    typeof row.key !== "string"
  )
    throw new Error(
      "The prediction receipt did not identify a saved hybrid forecast for this stock and period. Restart the backend and retry.",
    );
  const hybrid = object(row.hybrid);
  if (
    typeof row.signalDate !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(row.signalDate) ||
    !finite(row.predictedReturn) ||
    !hybrid ||
    !finite(hybrid.ridgeReturn) ||
    !finite(hybrid.boostingReturn) ||
    !finite(hybrid.ridgeWeight) ||
    hybrid.ridgeWeight < 0 ||
    hybrid.ridgeWeight > 1 ||
    !Number.isSafeInteger(hybrid.feedbackSamples) ||
    (hybrid.feedbackSamples as number) < 0 ||
    (hybrid.feedbackSamples as number) > 60 ||
    Math.abs(
      row.predictedReturn -
        hybrid.ridgeWeight * hybrid.ridgeReturn -
        (1 - hybrid.ridgeWeight) * hybrid.boostingReturn,
    ) > 1e-10
  )
    throw new Error(
      "The saved hybrid forecast has incomplete or inconsistent model details. No saved figures were displayed.",
    );
  // Older API versions omit forecast but still return the authenticated readback.
  // If a forecast is supplied, it must agree with that readback; never silently
  // accept an identity or value mismatch.
  if (receipt && receipt.forecast !== undefined) {
    const forecast = object(receipt.forecast);
    const h = object(forecast?.hybrid);
    if (
      !forecast ||
      forecast.ticker !== ticker ||
      forecast.target_key !== target ||
      forecast.as_of !== row.signalDate ||
      forecast.predicted_return !== row.predictedReturn ||
      !h ||
      ["ridgeReturn", "boostingReturn", "ridgeWeight", "feedbackSamples"].some(
        (k) => h[k] !== hybrid[k],
      )
    )
      throw new Error(
        "The forecast response disagreed with the saved database record. Retry after restarting the backend.",
      );
  }
  return {
    ticker,
    target_key: target,
    as_of: row.signalDate,
    predicted_return: row.predictedReturn,
    hybrid: {
      ridgeReturn: hybrid.ridgeReturn,
      boostingReturn: hybrid.boostingReturn,
      ridgeWeight: hybrid.ridgeWeight,
      feedbackSamples: hybrid.feedbackSamples as number,
    },
  };
}
