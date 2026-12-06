type Fetcher = (url: string, options?: RequestInit) => Promise<Response>;
type Selection = { ticker: string; model_type: string; target_key: string };
type Job = {
  jobId: string;
  status: "queued" | "running" | "completed" | "failed";
  message: string;
  elapsedSeconds?: number;
};

export async function waitForTraining(
  fetcher: Fetcher,
  selection: Selection,
  options: {
    signal: AbortSignal;
    onProgress?: (job: Job) => void;
    intervalMs?: number;
    maxWaitMs?: number;
  },
) {
  const {
    signal,
    onProgress,
    intervalMs = 2000,
    maxWaitMs = 60 * 60 * 1000,
  } = options;
  const pause = (ms: number) =>
    new Promise<void>((resolve, reject) => {
      if (signal.aborted) {
        reject(new DOMException("Cancelled", "AbortError"));
        return;
      }
      const abort = () => {
        clearTimeout(timer);
        reject(new DOMException("Cancelled", "AbortError"));
      };
      const timer = setTimeout(() => {
        signal.removeEventListener("abort", abort);
        resolve();
      }, ms);
      signal.addEventListener("abort", abort, { once: true });
    });
  async function request(url: string, body?: Selection): Promise<Job> {
    for (let attempt = 0; attempt < 4; attempt++) {
      if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
      const controller = new AbortController();
      const abort = () => controller.abort();
      signal.addEventListener("abort", abort, { once: true });
      const timeout = setTimeout(abort, 20_000);
      try {
        const response = await fetcher(url, {
          method: body ? "POST" : "GET",
          ...(body
            ? {
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
              }
            : {}),
          signal: controller.signal,
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) {
          if ([429, 502, 503, 504].includes(response.status) && attempt < 3)
            continue;
          throw new Error(
            data?.error ||
              data?.detail ||
              `Training status is unavailable (HTTP ${response.status}). Search again to reconnect to the job.`,
          );
        }
        if (
          !data?.jobId ||
          !["queued", "running", "completed", "failed"].includes(data.status)
        )
          throw new Error(
            "The backend needs to be restarted to enable background training.",
          );
        return data;
      } catch (error) {
        if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
        if (
          !(
            error instanceof TypeError ||
            (error instanceof DOMException && error.name === "AbortError")
          ) ||
          attempt === 3
        )
          throw error;
      } finally {
        clearTimeout(timeout);
        signal.removeEventListener("abort", abort);
      }
      await pause(Math.max(intervalMs, 500));
    }
    throw new Error(
      "Could not reconnect to training. Search again to check the active job.",
    );
  }
  const started = Date.now();
  let job = await request("/api/action/train", selection);
  while (true) {
    onProgress?.(job);
    if (job.status === "completed") return job;
    if (job.status === "failed")
      throw new Error(job.message || "Training failed.");
    if (Date.now() - started > maxWaitMs)
      throw new Error(
        "Training is still pending. Search again to reconnect without starting a duplicate job.",
      );
    await pause(intervalMs);
    job = await request(`/api/training-jobs/${encodeURIComponent(job.jobId)}`);
  }
}
