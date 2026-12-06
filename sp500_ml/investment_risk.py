"""Historical investment-risk measures, separate from price-direction signals."""

from concurrent.futures import ThreadPoolExecutor
from contextvars import copy_context
import json
import logging
import math
import time
from functools import lru_cache

import numpy as np
import pandas as pd

from .cloud_data import exclusive_cloud_operation, read_csv
from .data import _normalize_ticker, get_sp500_tickers, _ticker_file, _full_refresh_due
from .paths import BACKTEST_DIR
from .search_prices import latest_completed_session, refresh_search_prices
from .sessions import _calendar, utc_now
from .spike_rules import prepare_prices

VERSION = "investment_risk_v3_2015"
PATH = BACKTEST_DIR / "investment_risk_scan_v3_2015.json"
WEIGHTS = {
    "volatility": 25,
    "drawdown": 25,
    "tail_loss": 25,
    "liquidity": 15,
    "beta": 10,
}
log = logging.getLogger(__name__)


def _severity(value, low, high):
    return min(100.0, max(0.0, (value - low) / (high - low) * 100))


@lru_cache(maxsize=16)
def _risk_calendar(year):
    import exchange_calendars as xcals

    return xcals.get_calendar(
        "XNYS", start=f"{year - 6}-01-01", end=f"{year + 1}-12-31"
    )


def evaluate_risk(prices, expected, market=None, years=1):
    if years not in (1, 3, 5):
        raise ValueError("Risk history must be one, three or five years")
    expected = pd.Timestamp(expected)
    frame = prepare_prices(prices.loc[prices.index <= expected])
    calendar = _risk_calendar(expected.year)
    index = calendar.sessions_in_range(
        calendar.session_offset(expected, -252 * years), expected
    )
    window = frame.reindex(index)
    close = window.Close
    complete = close.notna().all() and (close > 0).all()
    daily = close.pct_change(fill_method=None)
    values = {key: None for key in WEIGHTS}
    if complete:
        returns = daily.iloc[1:]
        daily_return_volatility = returns.std(ddof=1)
        # Scale daily swings to a year using about 252 trading sessions.
        trading_sessions_per_year = 252
        annualized_volatility = daily_return_volatility * math.sqrt(
            trading_sessions_per_year
        )
        values["volatility"] = float(annualized_volatility)
        values["drawdown"] = float(-(close / close.cummax() - 1).min())
        tail = returns.loc[returns <= returns.quantile(0.05)]
        values["tail_loss"] = float(max(0, -tail.mean()))
        volume = window.Volume.tail(20)
        if volume.notna().all():
            values["liquidity"] = float((close.tail(20) * volume).median())
        if market is not None and not market.empty:
            benchmark = (
                prepare_prices(market.loc[market.index <= expected])
                .Close.reindex(index)
                .pct_change(fill_method=None)
                .iloc[1:]
            )
            if benchmark.notna().all() and benchmark.var(ddof=1) > 0:
                values["beta"] = float(returns.cov(benchmark) / benchmark.var(ddof=1))
    specs = {
        "volatility": (
            "Annualized volatility",
            "percent",
            0.15,
            0.60,
            "Standard deviation of daily returns in the selected window × √252. Measures price variability, not direction.",
        ),
        "drawdown": (
            "Largest loss from a peak",
            "percent",
            0.10,
            0.60,
            "Largest peak-to-trough closing-price loss in the selected window. Longer windows can capture older crises.",
        ),
        "tail_loss": (
            "Average loss on the worst 5% of days",
            "percent",
            0.02,
            0.08,
            "Historical expected shortfall: average daily loss in the bottom 5% of observed returns. Not a forecast.",
        ),
        "liquidity": (
            "Median daily dollar turnover",
            "usd",
            0,
            1,
            "20-session median adjusted close × volume. A trading-liquidity proxy; does not measure bid–ask spreads or your order size.",
        ),
        "beta": (
            "Sensitivity to S&P 500",
            "number",
            0.5,
            2.0,
            "Daily-return covariance with SPY divided by SPY variance over the selected window. The score uses absolute beta; a negative beta is not automatically safe.",
        ),
    }
    factors = []
    for key, (label, unit, low, high, explanation) in specs.items():
        value = values[key]
        if value is not None and not math.isfinite(value):
            value = None
        risk = None
        if value is not None:
            risk = (
                _severity(-math.log10(max(value, 1)), -8, -6)
                if key == "liquidity"
                else _severity(abs(value) if key == "beta" else value, low, high)
            )
        factors.append(
            {
                "id": key,
                "label": label,
                "value": value,
                "unit": unit,
                "weight": WEIGHTS[key],
                "risk": None if risk is None else round(risk, 1),
                "explanation": explanation,
            }
        )
    coverage = sum(f["weight"] for f in factors if f["risk"] is not None)
    score = (
        round(sum(f["weight"] * f["risk"] / 100 for f in factors), 1)
        if coverage == 100
        else None
    )
    status = "ready" if score is not None else "incomplete"
    if frame.index[-1] != expected:
        status = "stale"
    elif frame.index[0] > index[0]:
        status = "limited_history"
    if status != "ready":
        score = None
    missing_closes = [day.date().isoformat() for day in index[close.isna()]]
    missing_volume = int(window.Volume.tail(20).isna().sum())
    issues = []
    if status == "limited_history":
        issues.append(
            {
                "code": "short_history",
                "message": f"Only {int(close.notna().sum())}/{len(index)} required closes are available for {years} year(s); full history will be checked before treating this as a short listing.",
            }
        )
    elif missing_closes:
        issues.append(
            {
                "code": "price_gaps",
                "message": f"Missing {len(missing_closes)} required closing prices. First gaps: {', '.join(missing_closes[:3])}.",
            }
        )
    if status == "stale":
        issues.append(
            {
                "code": "stale_prices",
                "message": f"Latest price is {frame.index[-1].date()}; expected {expected.date()}.",
            }
        )
    if missing_volume:
        issues.append(
            {
                "code": "volume_gaps",
                "message": f"Missing usable volume on {missing_volume} of the latest 20 sessions.",
            }
        )
    if complete and values["beta"] is None:
        issues.append(
            {
                "code": "benchmark",
                "message": "SPY comparison is missing, incomplete or has zero return variance; beta is unknown.",
            }
        )
    return {
        "version": VERSION,
        "asOf": frame.index[-1].date().isoformat(),
        "from": index[0].date().isoformat(),
        "sessions": int(close.notna().sum()),
        "requiredSessions": len(index),
        "lookbackYears": years,
        "status": status,
        "coverage": coverage,
        "score": score,
        "level": (
            "Unknown"
            if score is None
            else "Lower" if score < 33 else "Moderate" if score < 67 else "Higher"
        ),
        "factors": factors,
        "issues": issues,
    }


def evaluate_windows(prices, expected, market):
    primary = evaluate_risk(prices, expected, market)
    windows = {
        "1": {
            key: value
            for key, value in primary.items()
            if key not in {"version", "factors"}
        }
    }
    windows["1"]["factors"] = [
        {key: factor[key] for key in ("id", "value", "risk")}
        for factor in primary["factors"]
    ]
    for years in (3, 5):
        report = evaluate_risk(prices, expected, market, years)
        windows[str(years)] = {
            key: value
            for key, value in report.items()
            if key not in {"version", "factors"}
        }
        windows[str(years)]["factors"] = [
            {key: factor[key] for key in ("id", "value", "risk")}
            for factor in report["factors"]
        ]
    return {**primary, "windows": windows}


def _needs_repair(row):
    reports = list(row.get("windows", {}).values()) or [row]
    return any(
        report["status"] in {"stale", "incomplete"}
        or report["status"] == "limited_history"
        and not row.get("fullHistoryChecked")
        for report in reports
    )


def read_scan():
    scan = json.loads(PATH.read_text()) if PATH.exists() else None
    return {
        "scan": scan,
        "expectedSession": latest_completed_session(utc_now()).date().isoformat(),
        "version": VERSION,
    }


def _market_frame(expected):
    _, market = refresh_search_prices(
        "SPY", include_market_inputs=False, return_prices=True
    )
    calendar = _risk_calendar(expected.year)
    index = calendar.sessions_in_range(
        calendar.session_offset(expected, -1260), expected
    )
    close = market.Close.reindex(index)
    if close.isna().any():
        _, market = refresh_search_prices(
            "SPY",
            include_market_inputs=False,
            return_prices=True,
            force_full_history=True,
        )
    return market


def _cached_risk(ticker, expected, market):
    """Reuse current hash-verified cloud data; honor periodic adjustment refreshes."""
    try:
        path = _ticker_file(ticker)
        prices = read_csv(path, parse_dates=["Date"], index_col="Date")
        if prices.index.max() != expected or _full_refresh_due(path, utc_now()):
            return None
        report = evaluate_windows(prices, expected, market)
        if report["status"] != "ready":
            return None
        return {
            "ticker": ticker,
            **report,
            "fullHistoryChecked": False,
            "reusedVerifiedPrices": True,
        }
    except Exception:
        return None


def _analyze_stock(ticker, expected, market, *, force=False):
    """Retry real provider history, never fill price gaps or manufacture IPO history."""
    full_checked = force
    if not force:
        cached = _cached_risk(ticker, expected, market)
        if cached is not None:
            return cached
    try:
        _, prices = refresh_search_prices(
            ticker,
            include_market_inputs=False,
            return_prices=True,
            force_full_history=force,
        )
        report = evaluate_windows(prices, expected, market)
        if _needs_repair(report) and not force:
            full_checked = True
            _, prices = refresh_search_prices(
                ticker,
                include_market_inputs=False,
                return_prices=True,
                force_full_history=True,
            )
            report = evaluate_windows(prices, expected, market)
    except Exception:
        if force:
            raise
        full_checked = True
        _, prices = refresh_search_prices(
            ticker,
            include_market_inputs=False,
            return_prices=True,
            force_full_history=True,
        )
        report = evaluate_windows(prices, expected, market)
    report["fullHistoryChecked"] = full_checked
    if report["fullHistoryChecked"]:
        for window in [report, *report.get("windows", {}).values()]:
            for issue in window.get("issues", []):
                if issue["code"] == "short_history":
                    issue["message"] = (
                        f"Full provider history checked: only {window['sessions']}/{window['requiredSessions']} required closes are available. Waiting for genuine new sessions; history is not fabricated."
                    )
    return {"ticker": ticker, **report}


def _recover(current, expected, *, force=False):
    checked = current.get("recoveryAt")
    if (
        not force
        and checked
        and (utc_now() - pd.Timestamp(checked)).total_seconds() < 300
    ):
        return current
    pending = list(
        dict.fromkeys(
            current["unavailable"]
            + [row["ticker"] for row in current["rows"] if _needs_repair(row)]
        )
    )
    if not pending:
        return current
    cursor = int(current.get("recoveryCursor", 0)) % len(pending)
    batch = (pending[cursor:] + pending[:cursor])[:12]
    market = _market_frame(expected)
    attempted, recovered = 0, 0
    with ThreadPoolExecutor(max_workers=4, thread_name_prefix="risk-recovery") as pool:
        futures = [
            pool.submit(
                copy_context().run, _analyze_stock, ticker, expected, market, force=True
            )
            for ticker in batch
        ]
        for ticker, future in zip(batch, futures):
            attempted += 1
            try:
                row = future.result()
            except Exception:
                continue
            previous = next(
                (old for old in current["rows"] if old["ticker"] == ticker), None
            )

            def covered_windows(item):
                if item is None:
                    return 0
                return sum(
                    report.get("score") is not None
                    for report in (list(item.get("windows", {}).values()) or [item])
                )

            recovered += covered_windows(row) > covered_windows(previous)
            current["rows"] = [
                old for old in current["rows"] if old["ticker"] != ticker
            ] + [row]
            current["unavailable"] = [
                symbol for symbol in current["unavailable"] if symbol != ticker
            ]
    current.update(
        recoveryAt=utc_now().isoformat(),
        recoveryCursor=(cursor + len(batch)) % len(pending),
        recoveryAttempted=attempted,
        recoveryRecovered=recovered,
        updatedAt=utc_now().isoformat(),
    )
    PATH.write_text(json.dumps(current, allow_nan=False, separators=(",", ":")))
    return current


def scan_batch(restart=False, recover=False):
    try:
        with exclusive_cloud_operation("investment-risk"):
            expected = latest_completed_session(utc_now())
            current = read_scan()["scan"]
            day = expected.date().isoformat()
            if (
                not current
                or current.get("version") != VERSION
                or current["expectedSession"] != day
                or (restart and current["complete"])
            ):
                universe = sorted(set(get_sp500_tickers()))
                if not 400 <= len(universe) <= 600:
                    raise RuntimeError("Unverified S&P 500 universe")
                current = {
                    "version": VERSION,
                    "expectedSession": day,
                    "updatedAt": utc_now().isoformat(),
                    "universe": universe,
                    "processed": 0,
                    "complete": False,
                    "rows": [],
                    "unavailable": [],
                }
            if current["complete"]:
                current = _recover(current, expected, force=recover)
                _snapshot(current)
                return {"scan": current, "expectedSession": day, "version": VERSION}
            batch = current["universe"][
                current["processed"] : current["processed"] + 12
            ]
            market = _market_frame(expected)
            with ThreadPoolExecutor(
                max_workers=12, thread_name_prefix="investment-risk"
            ) as pool:
                futures = [
                    pool.submit(
                        copy_context().run, _analyze_stock, ticker, expected, market
                    )
                    for ticker in batch
                ]
                for ticker, future in zip(batch, futures):
                    try:
                        current["rows"].append(future.result())
                    except Exception:
                        current["unavailable"].append(ticker)
                    current["processed"] += 1
            current.update(
                complete=current["processed"] == len(current["universe"]),
                updatedAt=utc_now().isoformat(),
            )
            PATH.write_text(json.dumps(current, allow_nan=False, separators=(",", ":")))
            _snapshot(current)
            return {"scan": current, "expectedSession": day, "version": VERSION}
    except RuntimeError as error:
        if "holds this cloud lock" in str(error):
            return {**read_scan(), "busy": True}
        raise


def _snapshot(scan):
    if scan.get("complete"):
        try:
            from .risk_validation import record_snapshot

            record_snapshot(scan)
        except Exception:
            log.exception("Could not archive prospective risk snapshot; will retry")


def financial_health(ticker, session):
    """Present dated SEC risk facts, without disguising an outlook score as risk."""
    from .fundamental_agent import analyze_fundamental

    day = pd.Timestamp(session)
    cutoff = _calendar(day.year).session_close(day)
    if cutoff > utc_now():
        raise ValueError("A completed session is required")
    report = analyze_fundamental(_normalize_ticker(ticker), as_of=cutoff.isoformat())
    wanted = {
        "quarterly_net_margin",
        "annual_net_margin",
        "quarterly_operating_cash_flow_usd",
        "annual_operating_cash_flow_usd",
        "liabilities_to_assets",
        "equity_to_assets",
    }
    observations = []
    for item in report.get("evidence", []):
        if item.get("metric") not in wanted:
            continue
        sources = item.get("source", [])
        sources = sources if isinstance(sources, list) else [sources]
        periods = [
            pd.Timestamp(s["end"])
            for s in sources
            if isinstance(s, dict) and s.get("end")
        ]
        limit = 550 if item["metric"].startswith("annual_") else 200
        fresh = bool(periods) and all(0 <= (day - end).days <= limit for end in periods)
        observations.append(
            {
                **item,
                "fresh": fresh,
                "periodEnd": max(periods).date().isoformat() if periods else None,
                "flag": bool(
                    fresh
                    and item["metric"] != "liabilities_to_assets"
                    and item.get("value") is not None
                    and item["value"] < 0
                ),
            }
        )
    try:
        from .financial_risk import extra_financial_health

        extra = extra_financial_health(_normalize_ticker(ticker), cutoff.isoformat())
    except Exception:
        extra = {
            "observations": [],
            "warnings": [
                "Expanded SEC financial metrics could not be verified; missing coverage remains unknown."
            ],
            "coverage": {
                "available": 0,
                "total": 4,
                "missing": [
                    "borrowings",
                    "liquidity",
                    "interest coverage",
                    "cash generation",
                ],
            },
            "sector": None,
        }
    if extra["sector"] == "Financials":
        for observation in observations:
            if "operating_cash_flow" in observation["metric"]:
                observation["flag"] = False
    return {
        "ticker": _normalize_ticker(ticker),
        "asOf": cutoff.isoformat(),
        "status": report["status"],
        "observations": observations + extra["observations"],
        "warnings": report.get("warnings", []) + extra["warnings"],
        "coverage": extra["coverage"],
        "sector": extra["sector"],
        "note": "Negative profit, operating cash flow or equity deserve review. Liabilities/assets is not debt/assets and must be interpreted by industry; negative equity alone does not establish distress. Financial facts do not enter the market-risk score.",
    }


def worker():
    while True:
        try:
            result = scan_batch()
            delay = 300 if result["scan"] and result["scan"]["complete"] else 1
        except Exception:
            log.exception("Investment-risk scan failed; retrying")
            delay = 60
        time.sleep(delay)
