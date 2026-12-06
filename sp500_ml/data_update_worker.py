"""One isolated, reusable importer per job; JSON messages keep logs out of progress."""

from contextlib import redirect_stdout
import json
import sys
import time

_market_session = None


def recently_saved(source, ticker):
    if source == "prices":
        import numpy as np
        from . import data
        from .cloud_data import read_csv, metadata
        from .search_prices import latest_completed_session
        from .sessions import utc_now

        path = data._ticker_file(ticker)
        info = metadata(path.key)
        if not info or not info.get("size"):
            return False
        now = utc_now()
        if data._full_refresh_due(path, now):
            return False
        frame = read_csv(path, parse_dates=["Date"], index_col="Date")
        if frame.empty or not data.PRICE_COLUMNS.issubset(frame.columns):
            return False
        values = frame[["Open", "High", "Low", "Close"]].to_numpy(dtype=float)
        return frame.index.max().date() == latest_completed_session(
            now
        ).date() and bool(np.isfinite(values).all() and (values > 0).all())
    if source not in {"fundamentals", "news"}:
        return False
    from .cloud_data import metadata

    suffix = "csv" if source == "fundamentals" else "json"
    info = metadata(f"{source}/{ticker}.{suffix}")
    if not info or not info.get("size"):
        return False
    age = time.time() - info.get("modifiedAt", 0) / 1000
    return 0 <= age < (24 * 3600 if source == "fundamentals" else 3600)


def update(source, ticker):
    global _market_session
    if source == "incidents":
        from .incident_updates import refresh

        refresh()
        return
    if recently_saved(source, ticker):
        return "cached"
    if source == "prices":
        from .search_prices import refresh_search_prices, latest_completed_session
        from .sessions import utc_now

        expected = latest_completed_session(utc_now()).date().isoformat()
        include_market = _market_session != expected
        result = refresh_search_prices(ticker, include_market_inputs=include_market)
        if include_market and result.get("inputAsOf", "") >= expected:
            _market_session = expected
    elif source == "fundamentals":
        from .fundamentals import update_fundamentals

        update_fundamentals(ticker)
    elif source == "news":
        from .news import fetch_news

        fetch_news(ticker, strict=True)
    else:
        raise ValueError("Unsupported source")


def failure(error):
    import requests

    text = str(error).lower()
    response = getattr(error, "response", None)
    code = getattr(response, "status_code", None)
    if code == 429 or "rate limit" in text or "too many requests" in text:
        return {
            "ok": False,
            "reason": "Provider rate limit reached. Retrying after a cooldown.",
            "retryable": True,
            "kind": "rate_limit",
        }
    if isinstance(error, (requests.Timeout, requests.ConnectionError)) or code in {
        408,
        500,
        502,
        503,
        504,
    }:
        return {
            "ok": False,
            "reason": "Temporary provider connection or server failure.",
            "retryable": True,
            "kind": "connection",
        }
    if "version" in text or "conflict" in text:
        return {
            "ok": False,
            "reason": "Saved data changed during the update. Retrying safely.",
            "retryable": True,
            "kind": "storage_conflict",
        }
    if code in {401, 403} or "sec_user_agent" in text:
        return {
            "ok": False,
            "reason": "Provider access was refused. Check source credentials or SEC_USER_AGENT.",
            "retryable": False,
            "kind": "access",
        }
    if "unavailable" in text or "try again" in text:
        return {
            "ok": False,
            "reason": "The provider has not returned the required data yet.",
            "retryable": True,
            "kind": "unavailable",
        }
    return {
        "ok": False,
        "reason": "This stock/source could not be imported ("
        + type(error).__name__
        + "). Other updates will continue.",
        "retryable": False,
        "kind": "source_error",
    }


def serve(handler=update, incoming=None, outgoing=None):
    incoming, outgoing = incoming or sys.stdin, outgoing or sys.stdout
    for line in incoming:
        try:
            request = json.loads(line)
            with redirect_stdout(sys.stderr):
                outcome = handler(request["source"], request["ticker"])
            result = {"ok": True}
            if outcome == "cached":
                result["cached"] = True
        except Exception as error:
            result = failure(error)
        outgoing.write(json.dumps(result) + "\n")
        outgoing.flush()


if __name__ == "__main__":
    serve()
