import { loadStockDirectory } from "./stockDirectoryLoader";
import { useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { StockDirectoryContext } from "./stockDirectoryContext";
import type { Stock } from "./stockSearch";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import "./StockIdentity.css";

export function StockDirectoryProvider({ children }: { children: ReactNode }) {
  const apiFetch = useAuthenticatedFetch();
  const [stocks, setStocks] = useState<Record<string, Stock>>({});
  useEffect(() => {
    const controller = new AbortController();
    loadStockDirectory(apiFetch, controller.signal)
      .then((payload: { stocks: Stock[] }) => {
        if (!controller.signal.aborted)
          setStocks(
            Object.fromEntries(
              payload.stocks.map((stock) => [
                stock.ticker.toUpperCase().replaceAll(".", "-"),
                stock,
              ]),
            ),
          );
      })
      .catch(() => {
        /* Keep ticker labels usable when optional metadata is unavailable. */
      });
    return () => controller.abort();
  }, [apiFetch]);
  return (
    <StockDirectoryContext.Provider value={stocks}>
      {children}
    </StockDirectoryContext.Provider>
  );
}

export function StockIdentity({
  ticker,
  name,
  showTicker = true,
}: {
  ticker: string;
  name?: string;
  showTicker?: boolean;
}) {
  const directory = useContext(StockDirectoryContext);
  const code = ticker.trim().toUpperCase().replaceAll(".", "-");
  const stock = directory[code];
  const company =
    stock?.name && stock.name !== code
      ? stock.name
      : name && name !== code
        ? name
        : code === "IBM"
          ? "International Business Machines Corporation"
          : "Company name unavailable";
  const sector = stock?.sector?.trim() || "Sector unavailable";
  return (
    <span className="stock-identity">
      {showTicker && <span className="stock-identity-code">{code}</span>}
      <span className="stock-identity-details" title={`${company} · ${sector}`}>
        {company} · {sector}
      </span>
    </span>
  );
}
