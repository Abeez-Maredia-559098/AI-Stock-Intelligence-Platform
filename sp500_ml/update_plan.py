"""Queue only due stock/source updates."""

from datetime import datetime
from concurrent.futures import ThreadPoolExecutor


def timestamp(value):
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00")).timestamp()
    except (ValueError, TypeError, AttributeError):
        return 0


def plan(symbols, sources, previous, inventory=None, current=None, expected=None):
    from .cloud_data import list_datasets
    from .search_prices import latest_completed_session
    from .sessions import utc_now, _calendar

    current = current or utc_now()
    expected = expected or latest_completed_session(current)
    expected_day = expected.date().isoformat()
    session_close = _calendar(expected.year).session_close(expected).timestamp()
    probe_prices = inventory is None
    if inventory is None:
        with ThreadPoolExecutor(max_workers=3) as pool:
            pages = list(pool.map(list_datasets, ["prices/", "fundamentals/", "news/"]))
        inventory = {row["key"]: row for page in pages for row in page}
    include_incidents = "incidents" in sources
    sources = [source for source in sources if source != "incidents"]
    symbols = [symbol for symbol in symbols if symbol != "GLOBAL"]
    checked = dict(previous.get("freshness", {}))
    for step in previous.get("steps", []):
        if step.get("status") == "completed":
            verified = step.get("checkedAt") or previous.get("finishedAt")
            if verified:
                checked.setdefault(
                    step["ticker"] + ":" + step["name"],
                    {"at": verified, "session": step.get("verifiedSession")},
                )
    if probe_prices and "prices" in sources:
        # One-time migration for older checkpoints without verified session dates.

        from .cloud_data import read_csv, RemotePath
        from .data import PRICE_COLUMNS
        import numpy as np

        def verify(symbol):
            record = checked.get(symbol + ":prices", {})
            if (
                record.get("session") == expected_day
                or timestamp(record.get("at")) >= session_close
            ):
                return
            info = inventory.get(f"prices/{symbol}.csv")
            if not info or not info.get("size"):
                return
            frame = read_csv(
                RemotePath(f"prices/{symbol}.csv"),
                parse_dates=["Date"],
                index_col="Date",
            )
            if frame.empty or not PRICE_COLUMNS.issubset(frame.columns):
                return
            values = frame[["Open", "High", "Low", "Close"]].to_numpy(dtype=float)
            if (
                frame.index.max().date() == expected.date()
                and np.isfinite(values).all()
                and (values > 0).all()
            ):
                return symbol, {"at": current.isoformat(), "session": expected_day}

        with ThreadPoolExecutor(max_workers=6) as pool:
            for result in pool.map(verify, symbols):
                if result:
                    checked[result[0] + ":prices"] = result[1]
    pending = []
    skipped = 0
    for symbol in symbols:
        for source in sources:
            suffix = "json" if source == "news" else "csv"
            info = inventory.get(f"{source}/{symbol}.{suffix}")
            verified = checked.get(symbol + ":" + source, {})
            last = max(
                timestamp(verified.get("at")), (info or {}).get("modifiedAt", 0) / 1000
            )
            fresh = False
            if info and info.get("size", 0) > 0:
                if source == "prices":
                    marker = inventory.get(f"prices/{symbol}.full_refresh", info)
                    full_age = current.timestamp() - marker.get("modifiedAt", 0) / 1000
                    fresh = (
                        verified.get("session") == expected_day
                        or timestamp(verified.get("at")) >= session_close
                    ) and full_age < 180 * 86400
                else:
                    fresh = (
                        0
                        <= current.timestamp() - last
                        < (86400 if source == "fundamentals" else 3600)
                    )
            if fresh:
                skipped += 1
            else:
                pending.append({"name": source, "ticker": symbol, "status": "queued"})
    if include_incidents:
        from .incident_updates import read, current as incidents_current

        if incidents_current(read()):
            skipped += 1
        else:
            pending.insert(
                0, {"name": "incidents", "ticker": "GLOBAL", "status": "queued"}
            )
    return {
        "steps": pending,
        "skippedFresh": skipped,
        "freshness": checked,
        "expectedSession": expected_day,
    }
