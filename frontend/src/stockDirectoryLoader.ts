import type { Stock } from "./stockSearch";

type Directory = { stocks: Stock[] };
const STORAGE_KEY = "northstar-public-stock-directory:v1";
const SNAPSHOT_TTL = 24 * 60 * 60 * 1000;
function validDirectory(data: unknown): data is Directory {
  if (!data || typeof data !== "object" || !("stocks" in data)) return false;
  const stocks = (data as Directory).stocks;
  return (
    Array.isArray(stocks) &&
    stocks.length > 0 &&
    stocks.length <= 10000 &&
    stocks.every(
      (stock) =>
        typeof stock?.ticker === "string" && typeof stock?.name === "string",
    )
  );
}
export function readCachedStockDirectory(
  storage?: Pick<Storage, "getItem">,
  now = Date.now(),
): Directory | undefined {
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(STORAGE_KEY);
    if (!raw || raw.length > 2_000_000) return;
    const saved = JSON.parse(raw);
    if (
      !Number.isFinite(saved.savedAt) ||
      saved.savedAt > now ||
      now - saved.savedAt >= SNAPSHOT_TTL
    )
      return;
    return validDirectory(saved.directory) ? saved.directory : undefined;
  } catch {
    return;
  }
}
function saveDirectory(directory: Directory) {
  try {
    globalThis.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ savedAt: Date.now(), directory }),
    );
  } catch {
    /* Search remains usable when browser storage is unavailable. */
  }
}

type Fetcher = (url: string, options?: RequestInit) => Promise<Response>;

export function createStockDirectoryLoader(ttl = 300_000, now = Date.now) {
  let cached: Directory | undefined;
  let expiresAt = 0;
  let pending: Promise<Directory> | undefined;
  return async function load(
    fetcher: Fetcher,
    signal?: AbortSignal,
  ): Promise<Directory> {
    if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    if (cached && now() < expiresAt) return cached;
    if (!pending) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15_000);
      pending = (async () => {
        try {
          const response = await fetcher("/api/stocks", {
            signal: controller.signal,
          });
          if (!response.ok)
            throw new Error(
              "The company directory is temporarily unavailable. Try a stock code or retry shortly.",
            );
          const data = (await response.json()) as Directory;
          if (
            !Array.isArray(data.stocks) ||
            !data.stocks.every(
              (stock) =>
                typeof stock?.ticker === "string" &&
                typeof stock?.name === "string",
            )
          )
            throw new Error("Invalid company directory.");
          cached = data;
          if (data.stocks.length) saveDirectory(data);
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
      signal.addEventListener("abort", abort, { once: true });
      pending!.then(
        (value) => {
          signal.removeEventListener("abort", abort);
          if (!signal.aborted) resolve(value);
        },
        (error) => {
          signal.removeEventListener("abort", abort);
          reject(error);
        },
      );
    });
  };
}

// The directory contains public company metadata only, never account records.
export const loadStockDirectory = createStockDirectoryLoader();
