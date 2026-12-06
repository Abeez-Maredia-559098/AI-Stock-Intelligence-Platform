type Holding = { symbol: string; shares: string | number };
type Trade = { action: string; symbol: string; shares: string | number };
const canonical = (symbol: string) =>
  symbol.trim().toUpperCase().replaceAll(".", "-");
const format = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumSignificantDigits: 15 }).format(
    value,
  );

export function availableShares(holdings: Holding[], symbol: string): number {
  return holdings.reduce((total, row) => {
    const shares = Number(row.shares);
    return canonical(row.symbol) === canonical(symbol) &&
      Number.isFinite(shares) &&
      shares > 0
      ? total + shares
      : total;
  }, 0);
}

export function tradeValidation(
  holdings: Holding[],
  trade: Trade,
): string | null {
  const symbol = canonical(trade.symbol);
  const shares =
    typeof trade.shares === "string" && !trade.shares.trim()
      ? NaN
      : Number(trade.shares);
  if (!["BUY", "SELL"].includes(trade.action)) return "Choose BUY or SELL.";
  if (!/^[A-Z][A-Z0-9-]{0,14}$/.test(symbol))
    return "Enter a valid trade symbol, such as AAPL.";
  if (!Number.isFinite(shares) || shares <= 0 || shares > 1_000_000_000)
    return "Enter trade shares greater than zero and no more than 1,000,000,000.";
  if (trade.action === "SELL") {
    const available = availableShares(holdings, symbol);
    if (available === 0)
      return `You do not hold any ${symbol} shares. Add this stock to Holdings before simulating a sale.`;
    if (shares > available)
      return `You hold ${format(available)} ${symbol} shares, so you cannot sell ${format(shares)}. Enter ${format(available)} shares or fewer, or correct the quantity in Holdings above.`;
  }
  return null;
}

export function batchTradeValidation(
  holdings: Holding[],
  trades: Trade[],
): string | null {
  if (!trades.length || trades.length > 100)
    return "Add between 1 and 100 trades.";
  const seen = new Set<string>();
  for (const [index, trade] of trades.entries()) {
    const symbol = canonical(trade.symbol);
    const owned = availableShares(holdings, symbol);
    if (!symbol || (trade.action === "SELL" && owned <= 0))
      return `Trade ${index + 1}: select a stock from your current portfolio.`;
    if (seen.has(symbol))
      return `${symbol} is already selected. Use one trade row per stock.`;
    const issue = tradeValidation(holdings, trade);
    if (issue) return `Trade ${index + 1}: ${issue}`;
    const limit = trade.action === "BUY" ? 1000 : owned;
    if (Number(trade.shares) > limit)
      return `Trade ${index + 1}: the ${trade.action} limit is ${format(limit)} ${symbol} shares.`;
    seen.add(symbol);
  }
  return null;
}
