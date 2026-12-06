export type TradeActions = ReadonlyMap<string, string>;
export function getTradeActions(
  trades: { symbol: string; action: string }[],
): TradeActions {
  const actions = new Map<string, string>();
  for (const trade of trades) {
    const previous = actions.get(trade.symbol);
    actions.set(
      trade.symbol,
      previous && previous !== trade.action ? "BUY + SELL" : trade.action,
    );
  }
  return actions;
}
