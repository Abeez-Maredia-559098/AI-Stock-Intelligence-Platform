export const historyRanges = [
  "1D",
  "5D",
  "1M",
  "6M",
  "YTD",
  "1Y",
  "5Y",
  "Max",
] as const;
export type HistoryRange = (typeof historyRanges)[number];
export function filterHistoryRange<T extends { date: string }>(
  rows: T[],
  range: HistoryRange,
): T[] {
  if (!rows.length || range === "Max") return rows;
  // Daily views show closing-price intervals, not intraday prices.
  if (range === "1D" || range === "5D")
    return rows.slice(-(range === "1D" ? 2 : 6));
  const end = new Date(`${rows[rows.length - 1].date}T00:00:00Z`);
  let cutoff: string;
  if (range === "YTD") cutoff = `${end.getUTCFullYear()}-01-01`;
  else {
    const months =
      range === "1M" ? 1 : range === "6M" ? 6 : range === "1Y" ? 12 : 60;
    const day = end.getUTCDate();
    end.setUTCDate(1);
    end.setUTCMonth(end.getUTCMonth() - months);
    const lastDay = new Date(
      Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0),
    ).getUTCDate();
    end.setUTCDate(Math.min(day, lastDay));
    cutoff = end.toISOString().slice(0, 10);
  }
  const filtered = rows.filter((row) => row.date >= cutoff);
  return filtered.length ? filtered : rows.slice(-1);
}
