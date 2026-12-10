import type { Period } from "./forecastPeriods";
export type PredictionFilter = "all" | "wins" | "losses" | "pending";
export type SessionFilter = "all" | Period;
export type ModelFilter =
  | "all"
  | "ridge"
  | "hist_gradient_boosting"
  | "volatility_calibrated_gradient_boosting"
  | "hybrid"
  | "peer_confirmed_ridge"
  | "pooled_catboost"
  | "self_learning_catboost";
type Outcome = {
  status: string;
  predictedReturn: number;
  actualReturn?: number;
  targetKey?: string;
  modelType?: string;
  ticker?: string;
};
type HistoryPage<T> = { rows: T[]; cursor: string | null; hasMore: boolean };

export function matchesPredictionFilter(
  row: Outcome,
  filter: PredictionFilter,
): boolean {
  if (filter === "all") return true;
  if (filter === "pending") return row.status !== "settled";
  if (
    row.status !== "settled" ||
    !Number.isFinite(row.predictedReturn) ||
    !Number.isFinite(row.actualReturn)
  )
    return false;
  const win = Math.sign(row.predictedReturn) === Math.sign(row.actualReturn!);
  return filter === "wins" ? win : !win;
}

export async function filteredPredictionPage<T extends Outcome>(
  load: (cursor: string | null) => Promise<HistoryPage<T>>,
  filter: PredictionFilter,
  cursor: string | null = null,
  session: SessionFilter = "all",
  model: ModelFilter = "all",
  search = "",
  names: Record<string, string> = {},
): Promise<HistoryPage<T>> {
  const query = search.trim().toLowerCase();
  const seen = new Set<string>();
  while (true) {
    const page = await load(cursor);
    const rows = page.rows.filter(
      (row) =>
        matchesPredictionFilter(row, filter) &&
        (session === "all" || row.targetKey === session) &&
        (model === "all" || row.modelType === model) &&
        (!query ||
          `${row.ticker ?? ""} ${names[row.ticker ?? ""] ?? ""}`
            .toLowerCase()
            .includes(query)),
    );
    if (rows.length || !page.hasMore) return { ...page, rows };
    if (!page.cursor || seen.has(page.cursor))
      throw new Error(
        "Prediction history could not be fully searched. Please refresh.",
      );
    seen.add(page.cursor);
    cursor = page.cursor;
  }
}
