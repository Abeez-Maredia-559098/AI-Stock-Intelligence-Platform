"""Shared process-local SEC request pacing for financial and filing collectors."""

import threading
import time
from urllib.parse import urlparse

_lock = threading.Lock()
_last = 0.0


def wait_for_sec_slot(url):
    global _last
    host = urlparse(url).hostname or ""
    if host != "sec.gov" and not host.endswith(".sec.gov"):
        return
    with _lock:
        time.sleep(max(0.0, 0.2 - (time.monotonic() - _last)))
        _last = time.monotonic()
