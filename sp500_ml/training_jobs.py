"""Bounded in-process jobs for a persistent API, including public dev tunnels."""

from concurrent.futures import ThreadPoolExecutor
import math
import os
import re
import subprocess
import threading
import time
from uuid import uuid4
from .security import redact_diagnostic


class TrainingQueueFull(RuntimeError):
    pass


class TrainingJobs:
    def __init__(self, runner=None, capacity=8):
        self.runner = runner or subprocess.run
        self.capacity = capacity
        self.pool = ThreadPoolExecutor(
            max_workers=min(3, capacity), thread_name_prefix="dashboard-training"
        )
        self.lock = threading.RLock()
        self.jobs = {}

    def _snapshot(self, job):
        elapsed = time.monotonic() - (job.get("started") or job["created"])
        return {
            "jobId": job["id"],
            "status": job["status"],
            "ticker": job["ticker"],
            "modelType": job["model"],
            "targetKey": job["target"],
            "elapsedSeconds": round(
                max(
                    0,
                    (
                        elapsed
                        if not job.get("finished")
                        else job["finished"] - (job.get("started") or job["created"])
                    ),
                ),
                1,
            ),
            "message": job["message"],
        }

    def submit(self, ticker, model, target, alpha, owner, python, root):
        from .models import MODEL_TYPES, MODEL_TARGETS

        ticker = str(ticker).strip().upper().replace(".", "-")
        alpha = float(alpha)
        if not owner or not re.fullmatch(r"[A-Z][A-Z0-9-]{0,14}", ticker):
            raise ValueError("A verified account and valid stock code are required.")
        if (
            model not in MODEL_TYPES
            or target not in MODEL_TARGETS
            or not math.isfinite(alpha)
            or alpha <= 0
        ):
            raise ValueError(
                "Choose a supported model, forecast period and positive Ridge alpha."
            )
        if model == "self_learning_catboost":
            from .learning_dashboard import validate_selection

            validate_selection(ticker, target)
        if model == "pooled_catboost":
            from .catboost_dashboard import validate_selection

            validate_selection(ticker, target)
        if model == "peer_confirmed_ridge":
            from .peer_confirmed_ridge import validate_selection

            validate_selection(ticker, target)
        artifact = (ticker, model, target, str(root))
        key = (*artifact, alpha)
        now = time.monotonic()
        with self.lock:
            self.jobs = {
                id: job
                for id, job in self.jobs.items()
                if not job.get("finished") or now - job["finished"] < 1800
            }
            for job in self.jobs.values():
                if job["key"] == key and job["status"] in {"queued", "running"}:
                    job["owners"].add(owner)
                    return self._snapshot(job)
                if job["key"][:-1] == artifact and job["status"] in {"queued", "running"}:
                    raise TrainingQueueFull(
                        "This model is already training with different settings. Please retry shortly."
                    )
                # A lost acknowledgement can be retried without immediately training again.

                if (
                    job["key"] == key
                    and job["status"] == "completed"
                    and now - job["finished"] < 120
                ):
                    job["owners"].add(owner)
                    return self._snapshot(job)
            if (
                sum(
                    job["status"] in {"queued", "running"} for job in self.jobs.values()
                )
                >= self.capacity
            ):
                raise TrainingQueueFull(
                    "The training queue is full. Please retry shortly."
                )
            id = uuid4().hex
            job = {
                "id": id,
                "key": key,
                "ticker": ticker,
                "model": model,
                "target": target,
                "created": now,
                "status": "queued",
                "owners": {owner},
                "message": "Training queued. The server will continue while this page checks progress.",
            }
            self.jobs[id] = job
            self.pool.submit(self._run, id, alpha, python, str(root))
            return self._snapshot(job)

    def status(self, id, owner):
        with self.lock:
            job = self.jobs.get(id)
            if job is None or owner not in job["owners"]:
                raise KeyError(
                    "Training job not found for this account. Search again to resume or restart it."
                )
            return self._snapshot(job)

    def _run(self, id, alpha, python, root):
        with self.lock:
            job = self.jobs[id]
            job.update(
                status="running",
                started=time.monotonic(),
                message="Training and validating the model on the server.",
            )
            command = [
                python,
                "-m",
                "sp500_ml",
                "train",
                "--ticker",
                job["ticker"],
                "--model",
                job["model"],
                "--target",
                job["target"],
                "--ridge-alpha",
                str(alpha),
            ]
        try:
            result = self.runner(
                command,
                cwd=root,
                env={
                    **os.environ,
                    "OMP_NUM_THREADS": "1",
                    "OPENBLAS_NUM_THREADS": "1",
                    "MKL_NUM_THREADS": "1",
                    "NUMEXPR_NUM_THREADS": "1",
                },
                capture_output=True,
                text=True,
                timeout=900,
                check=False,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0)
                | getattr(subprocess, "BELOW_NORMAL_PRIORITY_CLASS", 0),
            )
            if result.returncode:
                detail = (result.stderr or "").strip().splitlines()
                message = (
                    redact_diagnostic(detail[-1])[:600]
                    if detail
                    else "Training failed. Check the server log and retry."
                )
                status = "failed"
            else:
                status, message = (
                    "completed",
                    "Model training completed. Loading results.",
                )
        except subprocess.TimeoutExpired:
            status, message = (
                "failed",
                "Training exceeded the server's 15-minute limit. Choose a shorter period or retry when the server is less busy.",
            )
        except Exception:
            status, message = (
                "failed",
                "The training process could not finish. Check the backend and retry.",
            )
        with self.lock:
            job.update(status=status, message=message, finished=time.monotonic())


training_jobs = TrainingJobs()
