import type {Stock} from "./stockSearch";

type Directory = {stocks: Stock[]};
type Fetcher = (url: string, options?: RequestInit) => Promise<Response>;

export function createStockDirectoryLoader(ttl = 300_000, now = Date.now) {
  let cached: Directory | undefined;
  let expiresAt = 0;
  let pending: Promise<Directory> | undefined;
  return async function load(fetcher: Fetcher, signal?: AbortSignal): Promise<Directory> {
    if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    if (cached && now() < expiresAt) return cached;
    if (!pending) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15_000);
      pending = (async () => {
        try {
          const response = await fetcher("/api/stocks", {signal: controller.signal});
          if (!response.ok) throw new Error("The company directory is temporarily unavailable. Try a stock code or retry shortly.");
          const data = await response.json() as Directory;
          if (!Array.isArray(data.stocks) || !data.stocks.every(stock => typeof stock.ticker === "string" && typeof stock.name === "string")) throw new Error("Invalid company directory.");
          cached = data;
          expiresAt = now() + ttl;
          return data;
        } finally {
          clearTimeout(timeout);
          pending = undefined;
        }
      })();
    }
    // Cancelling one view must not abort the shared request for other views.
    if (!signal) return pending;
    return new Promise((resolve, reject) => {
      const abort = () => reject(new DOMException("Cancelled", "AbortError"));
      signal.addEventListener("abort", abort, {once: true});
      pending!.then(value => { signal.removeEventListener("abort", abort); if (!signal.aborted) resolve(value); }, error => { signal.removeEventListener("abort", abort); reject(error); });
    });
  };
}

// The directory contains public company metadata only, never account records.
export const loadStockDirectory = createStockDirectoryLoader();
