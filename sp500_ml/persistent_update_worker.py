"""Cancellable JSON transport for a reusable importer subprocess."""

import json
import queue
import subprocess
import threading
import time


class PersistentUpdateWorker:
    def __init__(self, python, root, stopped, command=None):
        self.command = command or [python, "-u", "-m", "sp500_ml.data_update_worker"]
        self.stopped = stopped
        self.process = subprocess.Popen(
            self.command,
            cwd=root,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            encoding="utf-8",
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        self.replies = queue.Queue()
        self.reader = threading.Thread(target=self.read, daemon=True)
        self.reader.start()

    def read(self):
        try:
            for line in self.process.stdout:
                self.replies.put(line)
        finally:
            self.replies.put(None)

    def request(self, source, ticker):
        if self.stopped.is_set():
            raise InterruptedError("Stopped by user")
        self.process.stdin.write(
            json.dumps({"source": source, "ticker": ticker}) + "\n"
        )
        self.process.stdin.flush()
        deadline = time.monotonic() + 600
        while True:
            if self.stopped.is_set():
                self.close()
                raise InterruptedError("Stopped by user")
            if time.monotonic() > deadline:
                self.close()
                raise subprocess.TimeoutExpired(self.command, 600)
            try:
                line = self.replies.get(timeout=0.25)
            except queue.Empty:
                continue
            if line is None:
                raise RuntimeError("Import worker exited unexpectedly")
            result = json.loads(line)
            completed = subprocess.CompletedProcess(
                self.command,
                0 if result.get("ok") else 1,
                stdout="cached" if result.get("cached") else "",
                stderr=result.get("reason", ""),
            )
            completed.retryable = bool(result.get("retryable"))
            completed.error_kind = result.get("kind", "source_error")
            return completed

    def close(self):
        if self.process.poll() is None:
            self.process.terminate()
            try:
                self.process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.process.kill()
                self.process.wait()
        self.reader.join(timeout=1)
        for stream in (self.process.stdin, self.process.stdout):
            if stream:
                stream.close()
