import { useEffect, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
type Performance = {
  ticker: string;
  from: string;
  asOf: string;
  sessions: number;
  totalReturn: number;
  maxDrawdown: number;
  annualizedVolatility: number | null;
  benchmark?: {
    ticker: string;
    from: string;
    asOf: string;
    sessions: number;
    totalReturn: number;
  } | null;
};
const pct = (value: number | null) =>
  value == null
    ? "Unavailable"
    : `${value > 0 ? "+" : ""}${(value * 100).toFixed(2)}%`;
export default function TradeMarketPerformance({
  ticker,
  priceDate,
}: {
  ticker: string;
  priceDate: string;
}) {
  const fetcher = useAuthenticatedFetch();
  const [result, setResult] = useState<{
    ticker: string;
    data?: Performance;
    error?: string;
  } | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetcher(
      `/api/risk?ticker=${encodeURIComponent(ticker)}&years=1&threshold=0.2`,
      { signal: controller.signal },
    )
      .then(stockResponse)
      .then((data: Performance) => {
        if (
          data.ticker !== ticker ||
          ![data.totalReturn, data.maxDrawdown].every(Number.isFinite)
        )
          throw new Error("Market performance could not be verified.");
        if (!controller.signal.aborted) setResult({ ticker, data });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult({
            ticker,
            error:
              "Saved market performance is unavailable. The portfolio-balance review remains available.",
          });
      });
    return () => controller.abort();
  }, [ticker, fetcher]);
  const data = result?.ticker === ticker ? result.data : undefined;
  const market = data?.benchmark;
  const comparable =
    data &&
    market &&
    market.from === data.from &&
    market.asOf === data.asOf &&
    market.sessions === data.sessions &&
    Number.isFinite(market.totalReturn);
  return (
    <section className="trade-market-performance">
      <h4>Stock and market performance</h4>
      {!data ? (
        <p role="status">
          {result?.ticker === ticker && result.error
            ? result.error
            : "Loading saved market performance…"}
        </p>
      ) : (
        <>
          <p className="portfolio-help">
            Trailing year, or available history · {data.from} – {data.asOf} ·{" "}
            {data.sessions} sessions. SPY represents the S&P 500.
          </p>
          {data.asOf !== priceDate && (
            <p className="portfolio-help">
              Market data date differs from the simulation’s saved close (
              {priceDate}).
            </p>
          )}
          <div className="portfolio-decision-metrics">
            <div>
              <span>{ticker} price return</span>
              <strong>{pct(data.totalReturn)}</strong>
            </div>
            <div>
              <span>S&P 500 (SPY) return</span>
              <strong>
                {comparable
                  ? pct(market.totalReturn)
                  : "Unavailable on matching dates"}
              </strong>
            </div>
            <div>
              <span>Return vs. SPY</span>
              <strong>
                {comparable
                  ? `${((data.totalReturn - market.totalReturn) * 100).toFixed(2)} pp`
                  : "Unavailable"}
              </strong>
            </div>
            <div>
              <span>Largest peak-to-trough decline</span>
              <strong>{pct(data.maxDrawdown)}</strong>
            </div>
            <div>
              <span>Annualized volatility</span>
              <strong>{pct(data.annualizedVolatility)}</strong>
            </div>
          </div>
          <p className="portfolio-help">
            Historical price performance excludes dividends and costs. Strong
            past returns do not establish whether buying or selling now is
            favorable. These figures provide context and do not change the
            stock-portfolio balance verdict.
          </p>
        </>
      )}
    </section>
  );
}
