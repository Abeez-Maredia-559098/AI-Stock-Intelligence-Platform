"""Shared, resumable S&P 500 checklist scan; every checkpoint lives in Convex."""

import os
import math
import json
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from contextvars import copy_context
from urllib.parse import urlparse

from .security import secure_service_url, reject_service_redirect
import requests

from .cloud_data import exclusive_cloud_operation, _lease
from .data import get_sp500_tickers
from .prediction_store import load_environment
from .search_prices import latest_completed_session, refresh_search_prices
from .sessions import utc_now
from .spike_checklist import evaluate_checklist
from .spike_rules import prepare_prices
from .risk_indicators import evaluate_indicators, VERSION

RULE_VERSION = VERSION
_benchmark_cache = {}
_benchmark_lock = threading.Lock()

SCAN_WORKERS = 12
SCAN_BATCH_SIZE = 24
CHECKPOINT_SIZE = 6


def _rpc(kind, name, **args):
    load_environment()
    url = secure_service_url(os.environ.get("CONVEX_URL", ""))
    if urlparse(url).scheme != "https" or not os.environ.get("PREDICTION_STORE_SECRET"):
        raise RuntimeError("Convex market scan storage is not configured.")
    try:
        response = requests.post(
            url + "/api/" + kind,
            json={
                "path": "marketWatch:" + name,
                "format": "json",
                "args": {"secret": os.environ["PREDICTION_STORE_SECRET"], **args},
            },
            timeout=30,
            allow_redirects=False,
        )
        reject_service_redirect(response)
        payload = response.json()
        if (
            not isinstance(payload, dict)
            or payload.get("status") != "success"
            or "value" not in payload
        ):
            raise ValueError("Unconfirmed market scan")
        if kind == "mutation" and (
            not isinstance(payload["value"], dict) or not payload["value"].get("id")
        ):
            raise ValueError("Unconfirmed market scan write")
        return payload["value"]
    except (requests.RequestException, ValueError, KeyError):
        raise RuntimeError("Market scan storage is temporarily unavailable.") from None


def read_scan():
    return {
        "scan": _rpc("query", "latest"),
        "expectedSession": latest_completed_session(utc_now()).date().isoformat(),
    }


def read_indicator(ticker, session):
    from .data import _normalize_ticker

    return {
        "details": _rpc(
            "query",
            "indicator",
            ticker=_normalize_ticker(ticker),
            expectedSession=session,
            version=VERSION,
        )
    }


def scan_batch(restart=False):
    try:
        return _scan_batch(restart)
    except RuntimeError as error:
        if "holds this cloud lock" in str(error):
            return {**read_scan(), "busy": True}
        raise


def _benchmark_inputs(expected):
    """Share benchmark frames across stocks; missing inputs stay unknown."""
    from .paths import FUNDAMENTAL_DIR
    from .data import SECTOR_ETFS

    with _benchmark_lock:
        cached = _benchmark_cache.get("latest")
        if cached and cached[0] == expected and time.monotonic() - cached[1] < 600:
            return cached[2]
        try:
            sectors = json.loads((FUNDAMENTAL_DIR / "sector_map.json").read_text())
        except Exception:
            sectors = {}
        frames = {}

        def load(symbol):
            try:
                return refresh_search_prices(
                    symbol, include_market_inputs=False, return_prices=True
                )[1]
            except Exception:
                return None

        symbols = ["SPY", *SECTOR_ETFS]
        with ThreadPoolExecutor(max_workers=6, thread_name_prefix="benchmarks") as pool:
            for symbol, frame in zip(symbols, pool.map(load, symbols)):
                if frame is not None:
                    frames[symbol] = frame
        value = (sectors, frames)
        _benchmark_cache["latest"] = (expected, time.monotonic(), value)
        return value


def _scan_stock(ticker, now, expected, benchmarks=None, force_full_history=False):
    refresh_options = {"force_full_history": True} if force_full_history else {}
    _, prices = refresh_search_prices(
        ticker, include_market_inputs=False, return_prices=True, **refresh_options
    )
    # Only current conditions are ranked; historical validation is not a probability forecast.

    result = evaluate_checklist(
        prices.loc[prices.index <= expected].tail(80),
        now=now,
        expected_session=expected,
    )
    checks = [
        {"id": c["id"], "status": c["status"], "value": c["value"]}
        for c in result["checks"]
        if c["active"]
    ]
    fall = _fall_checks(
        prices.loc[prices.index <= expected].tail(80), expected, result, checks
    )
    sectors, frames = benchmarks if benchmarks is not None else ({}, {})
    sector = sectors.get(ticker, {})
    enhanced = evaluate_indicators(
        prices,
        expected,
        frames.get("SPY"),
        frames.get(sector.get("etf")),
        sector.get("sector"),
    )
    row = {
        "ticker": ticker,
        "asOf": result["asOf"],
        "status": result["status"],
        "met": sum(c["status"] == "met" for c in checks),
        "checks": checks,
        "fall": fall,
        "enhanced": enhanced,
    }
    completed = prices.loc[prices.index <= expected]
    if (
        len(completed) < 26
        and enhanced
        and enhanced["rise"]["stage"] == "limited_history"
    ):
        row["coverageNote"] = (
            f"Short history: {len(completed)} sessions. Limited-history assessment available; full rules unlock at 26 sessions."
        )
    elif (
        result["status"] in {"stale", "incomplete"}
        or enhanced
        and enhanced["rise"]["stage"] in {"stale", "incomplete"}
    ):
        if not force_full_history:
            return _scan_stock(
                ticker, now, expected, benchmarks, force_full_history=True
            )
        row["coverageNote"] = (
            "Recent completed prices contain gaps or unusable values; recovery will retry."
        )
    return row


def _compact_row(row, expected, details):
    if row.get("enhanced"):
        full = row["enhanced"]
        details.append(
            {
                "ticker": row["ticker"],
                "expectedSession": expected.date().isoformat(),
                "enhanced": full,
            }
        )
        row["enhanced"] = {
            "version": VERSION,
            "sector": full["sector"],
            **{
                direction: {
                    key: full[direction][key]
                    for key in (
                        "score",
                        "coverage",
                        "stage",
                        "strength",
                        "historySessions",
                    )
                    if key in full[direction]
                }
                for direction in ("rise", "fall")
            },
        }
    return row


def _repair_completed_scan(current, now, expected):
    """Recover only affected stocks; short listings wait for real new sessions."""
    upgrade_short_history = any(
        "No history is fabricated" in row.get("coverageNote", "")
        for row in current.get("rows", [])
    )
    if (
        not upgrade_short_history
        and current.get("recoveryAt")
        and (now - pd.Timestamp(current["recoveryAt"])).total_seconds() < 300
    ):
        return current
    affected = list(current.get("unavailable", [])) + [
        r["ticker"]
        for r in current.get("rows", [])
        if (
            not r.get("coverageNote", "").startswith("Short history:")
            or r.get("enhanced", {}).get("rise", {}).get("stage") != "limited_history"
        )
        and (
            r.get("status") in {"stale", "incomplete"}
            or r.get("enhanced", {}).get("rise", {}).get("stage")
            in {"stale", "incomplete"}
        )
    ]
    batch = list(dict.fromkeys(affected))[:SCAN_BATCH_SIZE]
    if not batch:
        return current
    benchmarks = _benchmark_inputs(expected)
    details = []

    def retry(ticker):
        for attempt in range(2):
            try:
                return _scan_stock(ticker, now, expected, benchmarks)
            except Exception:
                if attempt:
                    return None
                time.sleep(1)

    with ThreadPoolExecutor(
        max_workers=6, thread_name_prefix="coverage-recovery"
    ) as pool:
        futures = [pool.submit(copy_context().run, retry, ticker) for ticker in batch]
        for ticker, future in zip(batch, futures):
            row = future.result()
            if row is None:
                continue
            current["rows"] = [r for r in current["rows"] if r["ticker"] != ticker]
            current["rows"].append(_compact_row(row, expected, details))
            current["unavailable"] = [
                symbol for symbol in current["unavailable"] if symbol != ticker
            ]
    current["recoveryAt"] = now.isoformat()
    current["updatedAt"] = now.isoformat()
    _rpc("mutation", "save", scan=current, details=details, lease=_lease.get())
    return current


def _fall_checks(prices, expected, rise, checks):
    """Bearish mirror of the discovery checks, using the same completed bars."""
    close = prepare_prices(prices).loc[:expected, "Close"]
    # Reindex so missing exchange sessions cannot shorten the lookback window.

    from .sessions import _calendar

    close = close.reindex(
        _calendar(expected.year).sessions_in_range(close.index[0], close.index[-1])
    )
    low = close.shift(1).rolling(20, min_periods=20).min().iloc[-1]
    breakdown = close.iloc[-1] / low - 1 if low > 0 else float("nan")
    values = [
        next(c for c in checks if c["id"] == "volume").copy(),
        {**next(c for c in checks if c["id"] == "momentum"), "id": "momentum"},
        {
            "id": "breakdown",
            "value": float(breakdown) if math.isfinite(breakdown) else None,
        },
    ]
    for check in values:
        value = check["value"]
        met = value is not None and (
            value >= 1.5
            if check["id"] == "volume"
            else value <= -0.02 if check["id"] == "momentum" else value < 0
        )
        check["status"] = "unknown" if value is None else "met" if met else "not_met"
    met = sum(c["status"] == "met" for c in values)
    status = (
        rise["status"]
        if rise["status"] in {"stale", "incomplete"}
        else "watch" if met == 3 else "no_signal"
    )
    return {"status": status, "met": met, "checks": values}


def _scan_batch(restart=False):
    with exclusive_cloud_operation("market-checklist"):
        now = utc_now()
        expected = latest_completed_session(now)
        current = _rpc("query", "latest")
        if (
            current is None
            or current.get("ruleVersion", RULE_VERSION) != RULE_VERSION
            or current["expectedSession"] != expected.date().isoformat()
            or (restart and current["complete"])
        ):
            tickers = sorted(set(get_sp500_tickers()))
            if not 400 <= len(tickers) <= 600:
                raise RuntimeError(
                    "The S&P 500 constituent list could not be verified."
                )
            current = {
                "expectedSession": expected.date().isoformat(),
                "startedAt": now.isoformat(),
                "updatedAt": now.isoformat(),
                "ruleVersion": RULE_VERSION,
                "universe": tickers,
                "processed": 0,
                "complete": False,
                "rows": [],
                "unavailable": [],
            }
        if current["complete"]:
            current = _repair_completed_scan(current, now, expected)
            return {"scan": current, "expectedSession": expected.date().isoformat()}
        # Convex's numeric values can arrive as floats, including integral counters.

        current["processed"] = int(current["processed"])
        batch = current["universe"][
            current["processed"] : current["processed"] + SCAN_BATCH_SIZE
        ]
        benchmarks = _benchmark_inputs(expected)
        details = []
        with ThreadPoolExecutor(
            max_workers=SCAN_WORKERS, thread_name_prefix="checklist"
        ) as pool:
            # Contexts carry the cloud lease into each worker's price writes.

            futures = [
                pool.submit(
                    copy_context().run, _scan_stock, ticker, now, expected, benchmarks
                )
                for ticker in batch
            ]
            # Downloads overlap; ordered commits preserve the resumable universe prefix.

            for offset, (ticker, future) in enumerate(zip(batch, futures), start=1):
                try:
                    row = future.result()
                    current["rows"].append(_compact_row(row, expected, details))
                except Exception:
                    current["unavailable"].append(ticker)
                current["processed"] += 1
                current["updatedAt"] = utc_now().isoformat()
                current["complete"] = current["processed"] == len(current["universe"])
                # Keep resumable prefixes while avoiding a full-scan upload per stock.

                if offset % CHECKPOINT_SIZE == 0 or offset == len(batch):
                    _rpc(
                        "mutation",
                        "save",
                        scan=current,
                        details=details,
                        lease=_lease.get(),
                    )
                    details = []
        return {"scan": current, "expectedSession": expected.date().isoformat()}


def worker():
    """Local dashboard worker also discovers stocks when nobody is searching."""
    while True:
        try:
            result = scan_batch()
            delay = 300 if result["scan"]["complete"] else 1
        except Exception:
            delay = 60
        time.sleep(delay)


if __name__ == "__main__":
    worker()
