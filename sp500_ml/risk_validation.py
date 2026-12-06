"""Fixed-policy historical checks and immutable, genuinely issued risk snapshots."""

from concurrent.futures import ThreadPoolExecutor
import json

import numpy as np
import pandas as pd

from .cloud_data import read_csv
from .data import _ticker_file, _normalize_ticker
from .paths import BACKTEST_DIR
from .sessions import utc_now
from .spike_rules import prepare_prices

OBSERVATIONS = BACKTEST_DIR / "investment_risk_observations"


def record_snapshot(scan):
    from .investment_risk import VERSION, _risk_calendar

    if not scan.get("complete") or scan.get("version") != VERSION:
        return
    path = OBSERVATIONS / f"{VERSION}_{scan['expectedSession']}.json"
    if path.exists():
        return  # A later rescan must never rewrite a genuinely issued assessment.
    now = utc_now()
    from .search_prices import latest_completed_session

    if pd.Timestamp(scan["expectedSession"]) != latest_completed_session(now):
        return
    calendar = _risk_calendar(now.year)
    today = now.tz_convert("America/New_York").tz_localize(None).normalize()
    entry = calendar.date_to_session(today, direction="next")
    if calendar.session_open(entry) <= now:
        entry = calendar.next_session(entry)
    exit_day = calendar.session_offset(entry, 62)
    snapshot = {
        "version": VERSION,
        "issuedAt": now.isoformat(),
        "asOf": scan["expectedSession"],
        "entryDate": entry.date().isoformat(),
        "exitDate": exit_day.date().isoformat(),
        "rows": {
            row["ticker"]: {
                years: {"score": report["score"], "level": report["level"]}
                for years, report in row.get("windows", {"1": row}).items()
            }
            for row in scan["rows"]
        },
    }
    path.write_text(json.dumps(snapshot, allow_nan=False, separators=(",", ":")))


def _outcome(close, signal, entry, exit_day, calendar, opening=None):
    dates = calendar.sessions_in_range(entry, exit_day)
    future = close.reindex(dates)
    if len(future) != 63 or future.isna().any() or signal not in close.index:
        return None
    values = np.r_[close.loc[signal] if opening is None else opening, future.to_numpy()]
    if not np.isfinite(values).all() or (values <= 0).any():
        return None
    return {
        "drawdown": float(-(values / np.maximum.accumulate(values) - 1).min()),
        "forwardReturn": float(values[-1] / values[0] - 1),
    }


def summarize(samples):
    groups = []
    for level in ("Lower", "Moderate", "Higher"):
        rows = [row for row in samples if row["level"] == level]
        groups.append(
            {
                "level": level,
                "samples": len(rows),
                "sufficient": len(rows) >= 10,
                "averageDrawdown": (
                    float(np.mean([r["drawdown"] for r in rows])) if rows else None
                ),
                "loss10Rate": (
                    sum(r["drawdown"] >= 0.10 for r in rows) / len(rows)
                    if rows
                    else None
                ),
            }
        )
    return groups


def historical_check(prices, market, expected, years=1):
    from .investment_risk import evaluate_risk, _risk_calendar, VERSION

    frame = prepare_prices(prices.loc[:expected])
    # Up to fifteen years; each assessment uses earlier data only and a disjoint
    # 63-session subsequent window. Settings are fixed, never selected here.
    start = max(252 * years, len(frame) - 3780)
    samples, excluded = [], 0
    for position in range(start, len(frame) - 63, 63):
        signal = frame.index[position]
        calendar = _risk_calendar(signal.year)
        entry, exit_day = calendar.next_session(signal), calendar.session_offset(
            signal, 63
        )
        if exit_day > expected:
            continue
        report = evaluate_risk(frame.loc[:signal], signal, market.loc[:signal], years)
        opening = (
            frame.loc[entry, "Open"]
            if "Open" in frame and entry in frame.index
            else None
        )
        outcome = (
            _outcome(frame.Close, signal, entry, exit_day, calendar, opening=opening)
            if opening is not None
            else None
        )
        if report["score"] is None or outcome is None:
            excluded += 1
            continue
        samples.append(
            {
                "asOf": signal.date().isoformat(),
                "through": exit_day.date().isoformat(),
                "score": report["score"],
                "level": report["level"],
                **outcome,
            }
        )
    split = len(samples) * 2 // 3
    later = samples[split:]
    groups = summarize(later)
    enough = all(group["sufficient"] for group in groups)
    monotonic = (
        enough
        and groups[0]["averageDrawdown"]
        <= groups[1]["averageDrawdown"]
        <= groups[2]["averageDrawdown"]
    )
    return {
        "version": VERSION,
        "status": "exploratory",
        "years": years,
        "horizonSessions": 63,
        "samples": len(samples),
        "excluded": excluded,
        "groups": summarize(samples),
        "laterPeriod": {
            "from": later[0]["asOf"] if later else None,
            "samples": len(later),
            "groups": groups,
            "sufficient": enough,
            "orderedLosses": bool(monotonic),
        },
        "conclusion": (
            "Higher bands had larger average later drawdowns in this sample only."
            if monotonic
            else "Predictive ordering is not established by this sample."
        ),
        "notes": [
            "Retrospective fixed-rule diagnostic, not independent proof of future predictive skill. Weights are not optimized on these outcomes.",
            "One surviving issuer; not a historical-constituent or delisted-stock study. Results cannot validate a market-wide stock ranking.",
            "Later-period groups need at least ten disjoint observations each; small groups remain explicitly insufficient.",
            "Adjusted prices can be revised. The 10% frequency is observed sample frequency, not a calibrated probability.",
        ],
    }


def prospective_check(ticker, prices, expected, years=1):
    from .investment_risk import VERSION, _risk_calendar

    paths = sorted(OBSERVATIONS.glob(f"{VERSION}_*.json"))
    chosen, last_exit = [], None
    for path in paths:
        day = pd.Timestamp(path.stem.removeprefix(VERSION + "_"))
        calendar = _risk_calendar(day.year)
        exit_estimate = calendar.session_offset(day, 63)
        if exit_estimate > expected or last_exit is not None and day <= last_exit:
            continue
        chosen.append(path)
        last_exit = exit_estimate
    # At most one quarter of independent observations per year; metadata listing
    # is cheap and only matured, disjoint snapshot files need downloading.
    with ThreadPoolExecutor(max_workers=4) as pool:
        snapshots = list(pool.map(lambda path: json.loads(path.read_text()), chosen))
    samples, excluded, last_exit = [], 0, None
    close = prepare_prices(prices.loc[:expected]).Close
    for snapshot in snapshots:
        entry, exit_day = pd.Timestamp(snapshot["entryDate"]), pd.Timestamp(
            snapshot["exitDate"]
        )
        if exit_day > expected or last_exit is not None and entry <= last_exit:
            continue
        calendar = _risk_calendar(entry.year)
        issued = pd.Timestamp(snapshot["issuedAt"])
        if issued.tzinfo is None or issued >= calendar.session_open(entry):
            excluded += 1
            continue
        row = snapshot["rows"].get(ticker, {}).get(str(years))
        opening = (
            prices.loc[entry, "Open"]
            if "Open" in prices and entry in prices.index
            else None
        )
        outcome = (
            _outcome(
                close,
                pd.Timestamp(snapshot["asOf"]),
                entry,
                exit_day,
                calendar,
                opening=opening,
            )
            if opening is not None
            else None
        )
        if not row or row["score"] is None or outcome is None:
            excluded += 1
            continue
        last_exit = exit_day
        samples.append({**row, **outcome})
    return {
        "status": "collecting" if not samples else "observed",
        "issuedSnapshots": len(paths),
        "matureSamples": len(samples),
        "excluded": excluded,
        "groups": summarize(samples),
        "note": "Only immutable scores issued before the future window count. New snapshots need 63 completed sessions before evaluation; missing delisting/price outcomes are excluded, never replaced with zero loss.",
    }


def validation_report(ticker, session, years=1):
    from .investment_risk import _risk_calendar

    ticker = _normalize_ticker(ticker)
    if years not in (1, 3, 5):
        raise ValueError("Invalid risk history")
    expected = pd.Timestamp(session)
    if _risk_calendar(expected.year).session_close(expected) > utc_now():
        raise ValueError("A completed session is required")
    prices = read_csv(_ticker_file(ticker), parse_dates=["Date"], index_col="Date")
    market = read_csv(_ticker_file("SPY"), parse_dates=["Date"], index_col="Date")
    return {
        "ticker": ticker,
        "asOf": session,
        "historical": historical_check(prices, market, expected, years),
        "prospective": prospective_check(ticker, prices, expected, years),
    }
