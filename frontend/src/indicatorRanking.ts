type Rankable = {
  ticker: string;
  met: number;
  enhanced?: {
    rise: { score: number; coverage: number };
    fall: { score: number; coverage: number };
  };
};

export function rankIndicators<T extends Rankable>(
  rows: T[],
  names: Record<string, string>,
  direction: "rise" | "fall",
  order: string,
  search: string,
): T[] {
  return rows
    .filter(
      (row) =>
        row.enhanced?.[direction].coverage === 100 &&
        `${row.ticker} ${names[row.ticker] ?? ""}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        (order === "least"
          ? (a.enhanced?.[direction].score ?? 0) -
            (b.enhanced?.[direction].score ?? 0)
          : (b.enhanced?.[direction].score ?? b.met) -
            (a.enhanced?.[direction].score ?? a.met)) ||
        a.ticker.localeCompare(b.ticker),
    );
}

export function toggleComparison(current: string[], ticker: string): string[] {
  if (current.includes(ticker))
    return current.filter((value) => value !== ticker);
  return current.length < 5 ? [...current, ticker] : current;
}
