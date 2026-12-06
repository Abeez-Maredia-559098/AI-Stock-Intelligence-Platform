import DataSourceInfo from "./DataSourceInfo";
import {
  loadStockDirectory,
  readCachedStockDirectory,
} from "./stockDirectoryLoader";
import { dataStatusIndicator } from "./dataStatusIndicator";
import { Info } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import "./DataStatus.css";
type UpdateJob = {
  skippedFresh?: number;
  parallelStocks?: number;
  etaSeconds?: number | null;
  status: string;
  failedCount?: number;
  ticker?: string;
  source?: string;
  failedSource?: string;
  failedTicker?: string;
  completed?: number;
  total?: number;
  message?: string;
  historyWarning?: string;
  lastSuccess?: { at: string; ticker: string; source: string } | null;
  steps?: {
    name: string;
    ticker?: string;
    cached?: boolean;
    status: string;
    error?: string;
  }[];
};
type Status = {
  allCurrent?: boolean;
  checkedAt: string;
  sources: {
    name: string;
    state: string;
    detail: string;
    updatedAt?: string | null;
  }[];
  note: string;
};
export default function DataStatus() {
  const fetcher = useAuthenticatedFetch(),
    id = useId();
  const [showUpdateInfo, setShowUpdateInfo] = useState(false);
  const updateInfoId = useId();
  const [data, setData] = useState<Status | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [planning, setPlanning] = useState(false);
  const [updateMode, setUpdateMode] = useState<"automatic" | "manual" | null>(
    null,
  );
  const [savingMode, setSavingMode] = useState(false);
  const [modeError, setModeError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetcher("/api/data-update/settings", {
          signal: controller.signal,
        });
        if (!response.ok)
          throw new Error(
            "Could not load update mode. Automatic updates have not been started.",
          );
        const payload = await response.json();
        if (!controller.signal.aborted) {
          setUpdateMode(payload.mode === "manual" ? "manual" : "automatic");
          setModeError("");
        }
      } catch (reason) {
        if (!controller.signal.aborted)
          setModeError(
            reason instanceof Error
              ? reason.message
              : "Could not load update mode.",
          );
      }
    };
    void load();
    window.addEventListener("data-update-mode-changed", load);
    return () => {
      controller.abort();
      window.removeEventListener("data-update-mode-changed", load);
    };
  }, [fetcher, refresh]);
  async function changeMode(mode: "automatic" | "manual") {
    setSavingMode(true);
    try {
      const response = await fetcher("/api/data-update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mode", mode }),
      });
      if (!response.ok)
        throw new Error(
          "Could not save update mode. Your previous setting remains active.",
        );
      setUpdateMode(mode);
      setPlanning(false);
      setModeError("");
      window.dispatchEvent(new Event("data-update-mode-changed"));
    } catch (reason) {
      setModeError(
        reason instanceof Error
          ? reason.message
          : "Could not save update mode.",
      );
    } finally {
      setSavingMode(false);
    }
  }

  const [job, setJob] = useState<UpdateJob | null>(null),
    [ticker, setTicker] = useState("ALL"),
    [source, setSource] = useState("all"),
    [starting, setStarting] = useState(false),
    [jobError, setJobError] = useState("");
  const [stocks, setStocks] = useState(
    () => readCachedStockDirectory()?.stocks ?? [],
  );
  const [directoryError, setDirectoryError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    loadStockDirectory(fetcher, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setStocks(result.stocks);
          setDirectoryError("");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setDirectoryError(
            "Stock directory unavailable. Refresh status to retry.",
          );
      });
    return () => controller.abort();
  }, [fetcher, refresh]);
  const previousJobStatus = useRef<string | null>(null);
  const controlVersion = useRef(0);
  const activeStates = ["queued", "running", "paused", "pausing", "stopping"];
  const running =
    planning || starting || activeStates.includes(job?.status ?? "");
  const eta =
    job?.etaSeconds == null
      ? "Calculating…"
      : job.etaSeconds < 60
        ? "Less than a minute"
        : job.etaSeconds < 3600
          ? `About ${Math.ceil(job.etaSeconds / 60)} minutes`
          : `About ${(job.etaSeconds / 3600).toFixed(1)} hours`;
  useEffect(() => {
    if (updateMode !== "automatic") return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setPlanning(true);
      void (async () => {
        try {
          const response = await fetcher("/api/data-update", {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "auto" }),
          });
          if (!response.ok)
            throw new Error(
              "Automatic update could not start. Refresh status or start an update manually.",
            );
          const next = await response.json();
          if (!controller.signal.aborted) {
            setJob(next);
            previousJobStatus.current = next.status;
          }
        } catch (reason) {
          if (!controller.signal.aborted)
            setJobError(
              reason instanceof Error
                ? reason.message
                : "Automatic update unavailable",
            );
        } finally {
          if (!controller.signal.aborted) setPlanning(false);
        }
      })();
    }, 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
      setPlanning(false);
    };
  }, [fetcher, updateMode]);
  useEffect(() => {
    if (updateMode !== "automatic") return;
    const controller = new AbortController();
    const timer = setInterval(() => {
      void (async () => {
        try {
          const response = await fetcher("/api/data-update", {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "auto" }),
          });
          if (response.ok) {
            const next = await response.json();
            if (!controller.signal.aborted) setJob(next);
          }
        } catch {
          /* Existing status checks surface connectivity errors. */
        }
      })();
    }, 300000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [fetcher, updateMode]);
  async function controlUpdate(action: "pause" | "resume" | "stop") {
    controlVersion.current += 1;
    setStarting(true);
    setJobError("");
    try {
      const response = await fetcher("/api/data-update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const payload = await response.json();
      if (!response.ok)
        throw new Error(payload.error || "Could not change update state.");
      controlVersion.current += 1;
      setJob(payload);
      setRefresh((value) => value + 1);
    } catch (reason) {
      setJobError(
        reason instanceof Error ? reason.message : "Update control failed",
      );
    } finally {
      setStarting(false);
    }
  }
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      const version = controlVersion.current;
      try {
        const response = await fetcher("/api/data-update", {
          signal: controller.signal,
        });
        if (!response.ok)
          throw new Error(
            response.status === 404
              ? "The backend does not have update tracking loaded. Restart the project backend, then refresh status."
              : `Could not check update progress (HTTP ${response.status}). Check the backend connection and refresh status.`,
          );
        const next = (await response.json()) as UpdateJob;
        if (controller.signal.aborted) return;
        if (version !== controlVersion.current) {
          timer = setTimeout(() => void poll(), 2500);
          return;
        }
        if (
          ["running", "queued", "paused", "pausing", "stopping"].includes(
            previousJobStatus.current ?? "",
          ) &&
          !["running", "queued", "paused", "pausing", "stopping"].includes(
            next.status,
          )
        ) {
          setRefresh((value) => value + 1);
          window.dispatchEvent(new Event("incident-catalog-updated"));
        }
        previousJobStatus.current = next.status;
        setJob(next);
        setJobError("");
        timer = setTimeout(
          () => void poll(),
          ["running", "queued", "paused", "pausing", "stopping"].includes(
            next.status,
          )
            ? 2500
            : 15000,
        );
      } catch (reason) {
        if (!controller.signal.aborted) {
          if (version === controlVersion.current) {
            setJobError(
              reason instanceof Error ? reason.message : "Progress unavailable",
            );
          }
          timer = setTimeout(() => void poll(), 10000);
        }
      }
    };
    void poll();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [fetcher, refresh]);
  async function startUpdate(retry = false) {
    setStarting(true);
    setJobError("");
    try {
      const response = await fetcher("/api/data-update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticker: retry ? (job?.failedTicker ?? job?.ticker) : ticker,
          source: retry ? (job?.failedSource ?? job?.source) : source,
        }),
      });
      const payload = await response.json();
      if (!response.ok)
        throw new Error(payload.error || "Could not start the update.");
      previousJobStatus.current = payload.status;
      setJob(payload);
    } catch (reason) {
      setJobError(
        reason instanceof Error ? reason.message : "Could not start update",
      );
    } finally {
      setStarting(false);
    }
  }
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setBusy(true);
      setError("");
      void (async () => {
        try {
          const response = await fetcher("/api/data-status", {
            signal: controller.signal,
          });
          if (!response.ok)
            throw new Error(
              response.status === 404
                ? "The backend does not have Data status loaded. Restart the project backend, then refresh status."
                : `Could not check data (HTTP ${response.status}). Check the backend connection and refresh status.`,
            );
          const result = await response.json();
          if (!controller.signal.aborted) setData(result);
        } catch (reason) {
          if (!controller.signal.aborted)
            setError(
              reason instanceof Error ? reason.message : "Status unavailable",
            );
        } finally {
          if (!controller.signal.aborted) setBusy(false);
        }
      })();
    }, 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [fetcher, refresh]);
  useEffect(() => {
    if (updateMode !== "automatic") return;
    const timer = setInterval(() => setRefresh((value) => value + 1), 60000);
    return () => clearInterval(timer);
  }, [updateMode]);
  const failed =
    !!error ||
    !!jobError ||
    !!modeError ||
    ["failed", "completed_with_errors"].includes(job?.status ?? "") ||
    data?.sources.some((source) => source.state === "error");
  const indicator = dataStatusIndicator({
    checking: busy || planning,
    updating: running,
    error: !!failed,
    allCurrent: data?.allCurrent === true,
  });
  const statusLabel = planning
    ? "Checking for new data…"
    : job?.status === "paused"
      ? "Data update paused"
      : indicator.label;
  return (
    <div className="data-status">
      <button
        type="button"
        className="data-status-trigger"
        popoverTarget={id}
        aria-haspopup="dialog"
        aria-label={statusLabel + " — open Data status"}
        title={statusLabel}
      >
        <span
          className="data-status-dot"
          aria-hidden="true"
          style={{ backgroundColor: indicator.color }}
        />
      </button>
      <div
        id={id}
        popover="auto"
        role="dialog"
        aria-label="Data status"
        className="data-status-panel"
      >
        <div className="data-status-heading">
          <h3>Data status</h3>
          <span
            className="data-status-remark"
            style={{ color: indicator.color }}
            role="status"
          >
            {statusLabel}
          </span>
        </div>
        <section className="data-update-controls" aria-label="Data updates">
          <div className="data-update-heading">
            <strong>Data updates</strong>
            <button
              type="button"
              className="chart-info-button"
              aria-label="About data updates"
              aria-expanded={showUpdateInfo}
              aria-controls={updateInfoId}
              onClick={() => setShowUpdateInfo((value) => !value)}
            >
              <Info size={16} aria-hidden="true" />
            </button>
          </div>
          <div
            id={updateInfoId}
            className="data-update-info"
            hidden={!showUpdateInfo}
          >
            <p>
              Automatic checks for due updates when you open the signed-in
              project and every five minutes while it remains open. Manual
              starts updates only when you press Update data. Your choice is
              saved for your account. Changing mode does not interrupt a running
              update; use Pause or Stop for that. Startup checks freshness
              before queuing work. Current data is excluded; only missing or due
              updates are queued. Updates continue from saved progress when you
              reopen the signed-in project after a restart. Paused updates stay
              paused; completed steps are skipped.
            </p>
            <p>
              Choose ALL to update every listed S&amp;P 500 stock. All-stock
              updates can take a long time; keep the backend running. Temporary
              provider errors receive up to three attempts. A failed
              stock/source does not stop other updates; retry failed steps
              afterward. Progress is saved after each completed step. An
              interrupted step may run again. Pause takes effect after the
              active steps; Stop cancels the running step and keeps previously
              saved data. Recent SEC imports (24 hours) and news imports (1
              hour) are reused and marked already fresh. Time remaining is an
              estimate based on completed steps. News refresh does not run a
              separate sentiment analysis.
            </p>
          </div>
          {modeError && <p role="alert">{modeError}</p>}
          <label>
            Update mode
            <select
              value={updateMode ?? ""}
              disabled={savingMode || updateMode === null}
              onChange={(event) =>
                void changeMode(event.target.value as "automatic" | "manual")
              }
            >
              <option value="" disabled>
                Loading setting…
              </option>
              <option value="automatic">Automatic</option>
              <option value="manual">Manual</option>
            </select>
          </label>
          <label>
            Stock code
            <select
              value={ticker}
              disabled={running}
              onChange={(event) => setTicker(event.target.value)}
            >
              <option value="ALL">All S&amp;P 500 stocks</option>
              {stocks.map((stock) => (
                <option key={stock.ticker} value={stock.ticker}>
                  {stock.ticker} · {stock.name} ·{" "}
                  {stock.sector || "Sector unavailable"}
                </option>
              ))}
            </select>
            {directoryError && <small role="status">{directoryError}</small>}
          </label>
          <label>
            Source
            <select
              value={source}
              disabled={running}
              onChange={(event) => setSource(event.target.value)}
            >
              <option value="all">
                All sources (prices, SEC, news and incidents)
              </option>
              <option value="prices">Prices and market inputs</option>
              <option value="fundamentals">SEC fundamentals</option>
              <option value="news">News</option>
              <option value="incidents">
                Forecast graph incidents (all stocks)
              </option>
            </select>
          </label>
          <button
            type="button"
            disabled={running || !ticker.trim()}
            onClick={() => void startUpdate()}
          >
            {" "}
            {running ? "Update in progress…" : "Update data"}
          </button>
          {planning && (
            <p role="status">Checking for new data before queuing updates…</p>
          )}
          {jobError && <p role="alert">{jobError}</p>}
          {job && job.status !== "idle" && (
            <div aria-live="polite">
              <strong>
                {job.ticker}: {job.status}
              </strong>
              <p>{job.message}</p>
              {!!job.skippedFresh && (
                <p>
                  {job.skippedFresh} current items excluded · only due updates
                  queued
                </p>
              )}
              <progress
                max={job.total || 1}
                value={(job.completed || 0) + (job.failedCount || 0)}
                aria-label="Completed update steps"
              />
              <p>
                {job.completed || 0}/{job.total || 0} steps completed
                {job.failedCount
                  ? ` · ${job.failedCount} failed (retry available)`
                  : ""}
                {job.parallelStocks && job.parallelStocks > 1
                  ? ` · Up to ${job.parallelStocks} stocks at once`
                  : ""}
              </p>
              {running && (
                <p>
                  Estimated time remaining:{" "}
                  {job.status === "paused" || job.status === "pausing"
                    ? "Paused / waiting to pause"
                    : job.status === "stopping"
                      ? "Stopping…"
                      : eta}
                </p>
              )}
              <div className="data-update-actions">
                {["running", "queued"].includes(job.status) && (
                  <button
                    type="button"
                    disabled={starting}
                    onClick={() => void controlUpdate("pause")}
                  >
                    Pause
                  </button>
                )}
                {[
                  "paused",
                  "pausing",
                  "stopped",
                  "failed",
                  "completed_with_errors",
                ].includes(job.status) && (
                  <button
                    type="button"
                    disabled={starting}
                    onClick={() => void controlUpdate("resume")}
                  >
                    {job.status === "completed_with_errors"
                      ? "Retry failed steps"
                      : "Resume"}
                  </button>
                )}
                {activeStates.includes(job.status) && (
                  <button
                    type="button"
                    disabled={starting || job.status === "stopping"}
                    onClick={() => void controlUpdate("stop")}
                  >
                    Stop
                  </button>
                )}
              </div>
              <ul>
                {job.steps
                  ?.filter(
                    (step) =>
                      step.status !== "queued" && step.status !== "not_run",
                  )
                  .slice(-8)
                  .map((step) => (
                    <li key={`${step.ticker}-${step.name}`}>
                      {step.ticker} {step.name}:{" "}
                      {step.cached
                        ? "already fresh"
                        : step.status.replace("_", " ")}
                      {step.error && <p>{step.error}</p>}
                    </li>
                  ))}
              </ul>
              {job.status === "failed" && (
                <button
                  type="button"
                  disabled={running}
                  onClick={() => void startUpdate(true)}
                >
                  Retry update
                </button>
              )}
            </div>
          )}
          <p>
            Last successful update:{" "}
            {job?.lastSuccess
              ? `${new Date(job.lastSuccess.at).toLocaleString()} · ${job.lastSuccess.ticker} · ${job.lastSuccess.source}`
              : "No successful tracked update recorded."}
          </p>
          {job?.historyWarning && <p>{job.historyWarning}</p>}
        </section>
        {error && <p role="alert">{error}</p>}
        {data && (
          <>
            <p>Checked {new Date(data.checkedAt).toLocaleString()}</p>
            <ul>
              {data.sources.map((source) => (
                <li key={source.name}>
                  <DataSourceInfo name={source.name} />
                  <span
                    style={{
                      color: source.state === "current" ? "#6ee7a0" : "#f5c96b",
                    }}
                  >
                    {source.state === "current"
                      ? "Up to date"
                      : source.state === "saved"
                        ? "Saved data"
                        : source.state === "stale"
                          ? "Using older data"
                          : source.state === "missing"
                            ? "Not imported"
                            : "Check failed"}
                  </span>
                  <p>{source.detail}</p>
                  {source.updatedAt && (
                    <small>
                      Last saved: {new Date(source.updatedAt).toLocaleString()}
                    </small>
                  )}
                </li>
              ))}
            </ul>
            <p>{data.note}</p>
          </>
        )}
        <button
          type="button"
          disabled={busy}
          onClick={() => setRefresh((value) => value + 1)}
        >
          {busy ? "Checking…" : "Refresh status"}
        </button>
      </div>
    </div>
  );
}
