"""Account-scoped, bounded update jobs with real completed-step progress."""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
import json
import subprocess
import threading
import time
import math
from uuid import uuid4
from .cloud_data import RemotePath


def now():
    return datetime.now(timezone.utc).isoformat()


def history_path(owner):
    return RemotePath(
        "models/data_updates/" + sha256(owner.encode()).hexdigest() + ".json"
    )


def load_history(owner):
    try:
        return json.loads(history_path(owner).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {}


def save_history(owner, value):
    history_path(owner).write_text(json.dumps(value), encoding="utf-8")


def settings_path(owner):
    return RemotePath(
        "models/data_updates/" + sha256(owner.encode()).hexdigest() + ".settings.json"
    )


def read_mode(owner):
    try:
        value = json.loads(settings_path(owner).read_text()).get("mode", "automatic")
        return value if value in {"automatic", "manual"} else "automatic"
    except FileNotFoundError:
        return "automatic"


def write_mode(owner, mode):
    if mode not in {"automatic", "manual"}:
        raise ValueError("Choose Automatic or Manual.")
    settings_path(owner).write_text(json.dumps({"mode": mode, "updatedAt": now()}))
    return {"mode": mode}


def complete_update(job):
    finished_at = max(
        (step["checkedAt"] for step in job["steps"] if step.get("checkedAt")),
        default=None,
    ) or now()
    job.update(
        status="completed",
        completed=len(job["steps"]),
        finishedAt=finished_at,
        etaSeconds=None,
        message="Requested updates completed successfully.",
        lastSuccess={"at": finished_at, "ticker": job["ticker"], "source": job["source"]},
    )


class DataUpdateJobs:
    def __init__(self, runner=None, load=None, save=None):
        self.runner = runner
        self.load = load or load_history
        self.save = save or save_history
        self.pool = ThreadPoolExecutor(max_workers=1, thread_name_prefix="data-update")
        self.lock = threading.RLock()
        self.checkpoint_lock = threading.Lock()
        self.checkpoint_versions = {}
        self.saved_checkpoint_versions = {}
        self.jobs = {}
        self.signals = {}
        self.durations = {}
        self.auto_started = set()
        self.auto_checked = {}
        self.workers = {}

    def snapshot(self, owner):
        with self.lock:
            job = self.jobs.get(owner)
            if job:
                result = json.loads(json.dumps(job))
                samples = self.durations.get(owner, [])
                result["etaSeconds"] = (
                    math.ceil(
                        sum(samples) / len(samples) * (job["total"] - job["completed"])
                    )
                    if samples and job["status"] in {"running", "queued"}
                    else None
                )
                return result
        try:
            saved = self.load(owner)
            if saved and saved.get("status") in {"running", "queued", "paused", "pausing", "stopping"}:
                steps = saved.get("steps", [])
                if steps and len(steps) == saved.get("total") and all(
                    step.get("status") == "completed" for step in steps
                ):
                    saved = dict(saved)
                    complete_update(saved)
            return saved or {"status": "idle", "lastSuccess": None}
        except Exception:
            return {
                "status": "idle",
                "lastSuccess": None,
                "historyWarning": "Saved update history could not be read.",
            }

    def checkpoint(self, owner, expected_job=None):
        with self.lock:
            job = self.jobs[owner]
            if expected_job is not None and job is not expected_job:
                return True
            version = self.checkpoint_versions.get(owner, 0) + 1
            self.checkpoint_versions[owner] = version
            snapshot = self.snapshot(owner)
        saved = False
        with self.checkpoint_lock:
            if version <= self.saved_checkpoint_versions.get(owner, 0):
                return True
            try:
                self.save(owner, snapshot)
                self.saved_checkpoint_versions[owner] = version
                saved = True
            except Exception:
                pass
        with self.lock:
            if self.jobs.get(owner) is not job or self.checkpoint_versions[owner] != version:
                return saved
            if saved:
                job.pop("historyWarning", None)
            else:
                job["historyWarning"] = (
                    "Checkpoint could not be saved. Restore the data connection to save progress."
                )
                if job["status"] in {"queued", "running", "pausing"}:
                    self.signals[owner][0].clear()
                    job.update(
                        status="paused",
                        message="Paused because the progress checkpoint could not be saved.",
                    )
        return saved

    def restore(self, owner, saved, python, root, force_resume=False):
        job = json.loads(json.dumps(saved))
        if not job.get("steps"):
            return None
        remaining = [step for step in job["steps"] if step["status"] != "completed"]
        if not remaining:
            return None
        paused = job.get("status") in {"paused", "pausing"} and not force_resume
        for step in remaining:
            step["status"] = "queued"
            step.pop("error", None)
            step.pop("cached", None)
        job.update(
            completed=sum(step["status"] == "completed" for step in job["steps"]),
            total=len(job["steps"]),
            status="paused" if paused else "queued",
            message=(
                "Restored saved progress. Resume to continue."
                if paused
                else "Continuing from the first unfinished saved step."
            ),
        )
        for field in ("finishedAt", "failedSource", "failedTicker", "etaSeconds"):
            job.pop(field, None)
        ready, stopped = threading.Event(), threading.Event()
        if not paused:
            ready.set()
        self.jobs[owner] = job
        self.signals[owner] = (ready, stopped)
        if job.get("workerRevision") != "pooled_http_v1":
            job["stepSeconds"] = []
        job["workerRevision"] = "pooled_http_v1"
        self.durations[owner] = job.get("stepSeconds", [])[-100:]
        if not self.checkpoint(owner):
            self.jobs.pop(owner, None)
            self.signals.pop(owner, None)
            raise RuntimeError(
                "Could not save restored progress. Retry when the data connection is available."
            )
        self.pool.submit(self.run, owner, job["id"], python, str(root))
        return self.snapshot(owner)

    def resume(self, owner, python, root):
        with self.lock:
            job = self.jobs.get(owner)
            if job and job["status"] in {"paused", "pausing"}:
                return self.control(owner, "resume")
            if job and job["status"] in {"queued", "running", "stopping"}:
                return self.snapshot(owner)
            saved = job or self.load(owner)
            result = self.restore(owner, saved, python, root, force_resume=True)
            if result is None:
                raise ValueError("No unfinished update to resume.")
            self.auto_started.add(owner)
            self.auto_checked[owner] = time.monotonic()
            return result

    def plan_steps(self, symbols, sources, previous):
        return {
            "steps": [
                {"name": source, "ticker": symbol, "status": "queued"}
                for symbol in symbols
                for source in sources
            ],
            "freshness": previous.get("freshness", {}),
        }

    def submit(self, owner, ticker, source, python, root, tickers=None):
        if source not in {"all", "prices", "fundamentals", "news", "incidents"}:
            raise ValueError("Choose prices, fundamentals, news or all sources.")
        symbols = sorted(set(tickers or [ticker]))
        if not symbols or len(symbols) > 600:
            raise ValueError("Choose a valid stock universe.")
        with self.lock:
            previous = self.snapshot(owner)
            if previous.get("historyWarning") and owner not in self.jobs:
                raise RuntimeError(
                    "Cannot read saved update progress. Restore the data connection before starting."
                )
            if previous.get("status") in {
                "queued",
                "running",
                "paused",
                "pausing",
                "stopping",
            }:
                if owner not in self.jobs:
                    return self.restore(owner, previous, python, root)
                return previous
            if (
                sum(
                    j["status"]
                    in {"queued", "running", "paused", "pausing", "stopping"}
                    for j in self.jobs.values()
                )
                >= 4
            ):
                raise ValueError("The update queue is full. Please retry shortly.")
            steps = ["prices", "fundamentals", "news"] if source == "all" else [source]
            planned = self.plan_steps(symbols, steps, previous)
            job = {
                "id": uuid4().hex,
                "status": "queued",
                "ticker": ticker,
                "source": source,
                **planned,
                "completed": 0,
                "total": len(planned["steps"]),
                "startedAt": now(),
                "workerRevision": "pooled_http_v1",
                "lastSuccess": previous.get("lastSuccess"),
                "message": "Waiting for the update worker.",
            }
            self.jobs[owner] = job
            ready, stopped = threading.Event(), threading.Event()
            ready.set()
            self.signals[owner] = (ready, stopped)
            self.durations[owner] = []
            if not self.checkpoint(owner):
                self.jobs.pop(owner, None)
                self.signals.pop(owner, None)
                raise RuntimeError("Could not save the initial update checkpoint.")
            if not job["steps"]:
                job.update(
                    status="completed",
                    message="No new updates due. Saved data is current under the update schedule.",
                    finishedAt=now(),
                )
                self.checkpoint(owner)
                return self.snapshot(owner)
            self.pool.submit(self.run, owner, job["id"], python, str(root))
            return self.snapshot(owner)

    def auto_start(self, owner, tickers, python, root):
        if self.runner is None and read_mode(owner) == "manual":
            return self.snapshot(owner)
        with self.lock:
            if owner in self.auto_started:
                existing = self.snapshot(owner)
                if (
                    existing.get("status") != "completed"
                    or time.monotonic() - self.auto_checked.get(owner, 0) < 300
                ):
                    return existing
                result = self.submit(owner, "ALL", "all", python, root, tickers=tickers)
                self.auto_checked[owner] = time.monotonic()
                return result
            if owner in self.jobs:
                result = self.snapshot(owner)
            else:
                saved = self.snapshot(owner)
                result = (
                    self.restore(owner, saved, python, root)
                    if saved.get("status") != "completed"
                    else None
                )
                if result is None:
                    result = self.submit(
                        owner, "ALL", "all", python, root, tickers=tickers
                    )
            self.auto_started.add(owner)
            self.auto_checked[owner] = time.monotonic()
            return result

    def control(self, owner, action):
        with self.lock:
            job = self.jobs.get(owner)
            if not job and action in {"pause", "stop"}:
                saved = self.snapshot(owner)
                if saved.get("status") not in {"queued", "running", "paused", "pausing", "stopping"}:
                    raise ValueError("No active update to control.")
                saved = dict(saved)
                if action == "pause":
                    saved.update(status="paused", message="Saved update paused. Resume to continue.")
                else:
                    saved.update(status="stopped", finishedAt=now(),
                                 message="Update stopped. Completed data has been kept.")
                saved["etaSeconds"] = None
                self.save(owner, saved)
                return saved
            if not job or job["status"] not in {
                "queued",
                "running",
                "paused",
                "pausing",
                "stopping",
            }:
                raise ValueError("No active update to control.")
            ready, stopped = self.signals[owner]
            if action == "pause" and job["status"] in {"queued", "running"}:
                ready.clear()
                job.update(
                    status="pausing",
                    message="Pausing after the current stock/source step finishes.",
                )
            elif action == "resume" and job["status"] in {"paused", "pausing"}:
                ready.set()
                job.update(status="running", message="Resuming remaining update steps.")
            elif action == "stop":
                stopped.set()
                ready.set()
                job.update(
                    status="stopping",
                    message="Stopping the update. Completed data will be kept.",
                )
            else:
                raise ValueError(
                    "This control is not available for the current update state."
                )
        self.checkpoint(owner, expected_job=job)
        return self.snapshot(owner)

    def execute(self, owner, command, root):
        if self.runner:
            return self.runner(
                command,
                cwd=root,
                capture_output=True,
                text=True,
                timeout=600,
                check=False,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            )
        process = subprocess.Popen(
            command,
            cwd=root,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        deadline = time.monotonic() + 600
        try:
            while True:
                if self.signals[owner][1].is_set():
                    raise InterruptedError("Stopped by user")
                if time.monotonic() > deadline:
                    raise subprocess.TimeoutExpired(command, 600)
                try:
                    stdout, stderr = process.communicate(timeout=0.5)
                    return subprocess.CompletedProcess(
                        command, process.returncode, stdout, stderr
                    )
                except subprocess.TimeoutExpired:
                    pass
        finally:
            if process.poll() is None:
                process.terminate()
                try:
                    process.communicate(timeout=5)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.communicate()

    def execute_step(self, owner, step, command, python, root):
        if self.runner:
            return self.execute(owner, command, root)
        from .persistent_update_worker import PersistentUpdateWorker

        worker = self.workers.get(owner)
        if worker is None:
            worker = PersistentUpdateWorker(python, root, self.signals[owner][1])
            self.workers[owner] = worker
        return worker.request(step["name"], step["ticker"])

    def run(self, owner, job_id, python, root):
        with self.lock:
            job = self.jobs[owner]
            if job["status"] != "paused":
                job["status"] = "running"
        for step in job["steps"]:
            if step["status"] == "completed":
                continue
            ready, stopped = self.signals[owner]
            if not ready.is_set():
                with self.lock:
                    job.update(
                        status="paused",
                        message="Paused. Resume to continue from the next step.",
                    )
                self.checkpoint(owner)
                ready.wait()
            if stopped.is_set():
                with self.lock:
                    job.update(
                        status="stopped",
                        message="Update stopped. Completed data has been kept.",
                        finishedAt=now(),
                    )
                break
            with self.lock:
                job["status"] = "running"
                step["status"] = "running"
                job["message"] = f"Updating {step['name']} for {step['ticker']}."
            if step["name"] == "prices":
                command = [
                    python,
                    "-c",
                    "import sys; from sp500_ml.search_prices import refresh_search_prices; refresh_search_prices(sys.argv[1])",
                    step["ticker"],
                ]
            else:
                command = [
                    python,
                    "-m",
                    "sp500_ml",
                    step["name"],
                    "--ticker",
                    step["ticker"],
                ]
            try:
                started = time.monotonic()
                result = self.execute_step(owner, step, command, python, root)
                if stopped.is_set():
                    raise InterruptedError("Stopped by user")
                if result.returncode:
                    # Log only on the trusted server; never return provider URLs or credentials.

                    raise RuntimeError("Provider update failed")
                with self.lock:
                    step["status"] = "completed"
                    if getattr(result, "stdout", None) == "cached":
                        step["cached"] = True
                    job["completed"] += 1
                    self.durations[owner].append(time.monotonic() - started)
                    job["stepSeconds"] = self.durations[owner][-100:]
                self.checkpoint(owner)
            except InterruptedError:
                with self.lock:
                    step["status"] = "stopped"
                    job.update(
                        status="stopped",
                        message="Update stopped. Completed data has been kept.",
                        finishedAt=now(),
                    )
                break
            except Exception as error:
                reason = (
                    "The update exceeded its 10-minute limit. Retry later."
                    if isinstance(error, subprocess.TimeoutExpired)
                    else (
                        "SEC update failed. Check SEC_USER_AGENT and SEC availability, then retry."
                        if step["name"] == "fundamentals"
                        else "Yahoo/provider update failed. Check internet access and provider rate limits, then retry."
                    )
                )
                with self.lock:
                    step.update(status="failed", error=reason)
                    job.update(
                        status="failed",
                        failedSource=step["name"],
                        failedTicker=step["ticker"],
                        message=reason,
                        finishedAt=now(),
                    )
                    for remaining in job["steps"]:
                        if remaining["status"] == "queued":
                            remaining["status"] = "not_run"
                break
        else:
            with self.lock:
                job.update(
                    status="completed",
                    message="Requested updates completed successfully.",
                    finishedAt=now(),
                )
                job["lastSuccess"] = {
                    "at": job["finishedAt"],
                    "ticker": job["ticker"],
                    "source": job["source"],
                }
        worker = self.workers.pop(owner, None)
        if worker is not None:
            worker.close()
        self.checkpoint(owner)


class ParallelDataUpdateJobs(DataUpdateJobs):
    """Three stock lanes; each stock retains its source order and checkpoints."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.price_lock = threading.Lock()
        self.retry_delays = (3, 10)

    def plan_steps(self, symbols, sources, previous):
        if self.runner:
            return super().plan_steps(symbols, sources, previous)
        from .update_plan import plan

        return plan(
            symbols,
            sources
            + (
                ["incidents"]
                if set(sources) == {"prices", "fundamentals", "news"}
                else []
            ),
            previous,
        )

    def restore(self, owner, saved, python, root, force_resume=False):
        if self.runner:
            return super().restore(owner, saved, python, root, force_resume)
        from .update_plan import plan

        original = json.loads(json.dumps(saved))
        pending = [
            step
            for step in original.get("steps", [])
            if step.get("status") != "completed"
        ]
        if not pending:
            return None
        symbols = sorted({step["ticker"] for step in pending})
        sources = sorted({step["name"] for step in pending})
        if original.get("source") == "all" and "incidents" not in sources:
            sources.append("incidents")
        planned = plan(symbols, sources, original)
        wanted = {(step["ticker"], step["name"]) for step in pending}
        due = [
            step
            for step in planned["steps"]
            if (step["ticker"], step["name"]) in wanted or step["name"] == "incidents"
        ]
        original.update(
            steps=due,
            completed=0,
            total=len(due),
            freshness=planned["freshness"],
            skippedFresh=len(pending) - len(due),
            expectedSession=planned["expectedSession"],
        )
        if not due:
            original.update(
                status="completed",
                message="No new updates due. Saved data is current under the update schedule.",
                finishedAt=now(),
            )
            self.jobs[owner] = original
            self.checkpoint(owner)
            return self.snapshot(owner)
        return super().restore(owner, original, python, root, force_resume)

    def snapshot(self, owner):
        result = super().snapshot(owner)
        if result.get("etaSeconds") is not None:
            remaining = {
                step["ticker"]
                for step in result.get("steps", [])
                if step["status"] != "completed"
            }
            result["etaSeconds"] = math.ceil(
                result["etaSeconds"] / max(1, min(3, len(remaining)))
            )
        result["failedCount"] = sum(
            step["status"] == "failed" for step in result.get("steps", [])
        )
        result["parallelStocks"] = 3
        return result

    def execute_step(self, owner, step, command, python, root):
        if self.runner:
            return self.execute(owner, command, root)
        from .persistent_update_worker import PersistentUpdateWorker

        key = (owner, threading.get_ident())
        worker = self.workers.get(key)
        if worker is None:
            worker = PersistentUpdateWorker(python, root, self.signals[owner][1])
            self.workers[key] = worker
        if step["name"] == "prices":
            # Separate processes can share benchmark files; avoid conflicting writes.

            with self.price_lock:
                return worker.request(step["name"], step["ticker"])
        return worker.request(step["name"], step["ticker"])

    def execute_with_retries(self, owner, step, command, python, root):
        _, stopped = self.signals[owner]
        for attempt in range(3):
            step["attempts"] = attempt + 1
            try:
                result = self.execute_step(owner, step, command, python, root)
            except InterruptedError:
                raise
            except (BrokenPipeError, subprocess.TimeoutExpired, RuntimeError) as error:
                if (
                    isinstance(error, RuntimeError)
                    and "worker exited" not in str(error).lower()
                ):
                    raise
                worker = self.workers.pop((owner, threading.get_ident()), None)
                if worker is not None:
                    worker.close()
                if attempt == 2:
                    raise
                if stopped.wait(self.retry_delays[attempt]):
                    raise InterruptedError("Stopped")
                continue
            if (
                not result.returncode
                or not getattr(result, "retryable", False)
                or attempt == 2
            ):
                return result
            step["retryReason"] = (
                getattr(result, "stderr", None) or "Temporary provider failure."
            )
            delay = self.retry_delays[attempt]
            if getattr(result, "error_kind", None) == "rate_limit":
                delay = max(delay, 30)
            if stopped.wait(delay):
                raise InterruptedError("Stopped")
        return result

    def run(self, owner, job_id, python, root):
        import queue

        job = self.jobs[owner]
        ready, stopped = self.signals[owner]
        halted = threading.Event()
        groups = {}
        for step in job["steps"]:
            if step["status"] != "completed":
                groups.setdefault(step["ticker"], []).append(step)
        pending = queue.Queue()
        for group in groups.values():
            pending.put(group)
        active = []

        def lane():
            try:
                while not stopped.is_set() and not halted.is_set():
                    try:
                        group = pending.get_nowait()
                    except queue.Empty:
                        return
                    for step in group:
                        while True:
                            if not ready.wait(0.2):
                                if stopped.is_set() or halted.is_set():
                                    return
                                continue
                            with self.lock:
                                if stopped.is_set() or halted.is_set():
                                    return
                                if not ready.is_set():
                                    continue
                                step["status"] = "running"
                                active.append(step)
                                job.update(
                                    status="running",
                                    message=f"Updating {len(active)} stocks in parallel.",
                                )
                                break
                        command = (
                            [
                                python,
                                "-c",
                                "import sys; from sp500_ml.search_prices import refresh_search_prices; refresh_search_prices(sys.argv[1])",
                                step["ticker"],
                            ]
                            if step["name"] == "prices"
                            else [
                                python,
                                "-m",
                                "sp500_ml",
                                step["name"],
                                "--ticker",
                                step["ticker"],
                            ]
                        )
                        started = time.monotonic()
                        result = None
                        try:
                            result = self.execute_with_retries(
                                owner, step, command, python, root
                            )
                            if stopped.is_set():
                                raise InterruptedError("Stopped")
                            if result.returncode:
                                raise RuntimeError(
                                    getattr(result, "stderr", None)
                                    or "Provider update failed"
                                )
                            with self.lock:
                                step["status"] = "completed"
                                step["checkedAt"] = now()
                                step["verifiedSession"] = job.get("expectedSession")
                                job.setdefault("freshness", {})[
                                    step["ticker"] + ":" + step["name"]
                                ] = {
                                    "at": step["checkedAt"],
                                    "session": step["verifiedSession"],
                                }
                                if getattr(result, "stdout", None) == "cached":
                                    step["cached"] = True
                                job["completed"] += 1
                                if job["completed"] == job["total"]:
                                    complete_update(job)
                                self.durations[owner].append(time.monotonic() - started)
                                job["stepSeconds"] = self.durations[owner][-100:]
                                job.setdefault("temporaryFailures", {})[
                                    step["name"]
                                ] = 0
                        except InterruptedError:
                            with self.lock:
                                step["status"] = "stopped"
                        except Exception as error:
                            reason = (
                                "Update exceeded the 10-minute step limit."
                                if isinstance(error, subprocess.TimeoutExpired)
                                else (
                                    "SEC update failed. Check SEC_USER_AGENT and SEC availability, then retry."
                                    if step["name"] == "fundamentals"
                                    else (
                                        str(error)
                                        if str(error) != "Provider update failed"
                                        else "Provider returned no usable data. Other stocks and sources will continue."
                                    )
                                )
                            )
                            with self.lock:
                                step.update(status="failed", error=reason)
                                job.update(
                                    failedSource=step["name"],
                                    failedTicker=step["ticker"],
                                    message="Continuing other stocks; some steps need retry.",
                                )
                                if (
                                    result is not None
                                    and getattr(result, "error_kind", None) == "access"
                                ):
                                    ready.clear()
                                    job.update(
                                        status="pausing",
                                        message="Provider access was refused. Pausing; check credentials or SEC_USER_AGENT before resuming.",
                                    )
                                if result is not None and getattr(
                                    result, "retryable", False
                                ):
                                    failures = job.setdefault("temporaryFailures", {})
                                    failures[step["name"]] = (
                                        failures.get(step["name"], 0) + 1
                                    )
                                    if failures[step["name"]] >= 3:
                                        ready.clear()
                                        job.update(
                                            status="pausing",
                                            message="Repeated temporary provider failures. Pausing after active steps; resume when the provider recovers.",
                                        )
                        finally:
                            with self.lock:
                                active.remove(step)
                                if (
                                    job["status"] != "completed"
                                    and not ready.is_set()
                                    and not active
                                    and not halted.is_set()
                                    and not stopped.is_set()
                                ):
                                    job.update(
                                        status="paused",
                                        message=(
                                            "Paused. Some provider steps failed; restore the connection or wait for rate limits to clear, then resume."
                                            if job.get("temporaryFailures")
                                            and max(
                                                job["temporaryFailures"].values(),
                                                default=0,
                                            )
                                            >= 3
                                            else "Paused. Resume to continue remaining steps."
                                        ),
                                    )
                            self.checkpoint(owner, expected_job=job)
                        if stopped.is_set() or halted.is_set():
                            return
            finally:
                worker = self.workers.pop((owner, threading.get_ident()), None)
                if worker is not None:
                    worker.close()

        with ThreadPoolExecutor(
            max_workers=3, thread_name_prefix="stock-update-lane"
        ) as lanes:
            futures = [lanes.submit(lane) for _ in range(min(3, len(groups)))]
            for future in futures:
                future.result()
        with self.lock:
            if self.jobs.get(owner) is not job or job["status"] == "completed":
                return
            if stopped.is_set():
                job.update(
                    status="stopped",
                    message="Update stopped. Completed data has been kept.",
                )
            elif any(step["status"] == "failed" for step in job["steps"]):
                failed = sum(step["status"] == "failed" for step in job["steps"])
                job.update(
                    status="completed_with_errors",
                    failedCount=failed,
                    message=f"Finished available updates; {failed} steps need retry. Successful data has been kept.",
                )
            elif halted.is_set():
                for step in job["steps"]:
                    if step["status"] == "queued":
                        step["status"] = "not_run"
            else:
                job.update(
                    status="completed",
                    message="Requested updates completed successfully.",
                )
                job["lastSuccess"] = {
                    "at": now(),
                    "ticker": job["ticker"],
                    "source": job["source"],
                }
            job["finishedAt"] = now()
        self.checkpoint(owner)


data_update_jobs = ParallelDataUpdateJobs()
