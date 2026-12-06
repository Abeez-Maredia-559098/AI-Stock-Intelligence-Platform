"""Causal, fixed-rule indicator strength and separate chronological validation."""

import math
import threading
import time
from collections import OrderedDict
from functools import lru_cache

import numpy as np
import pandas as pd

from .sessions import _calendar
from .spike_rules import prepare_prices

VERSION = "risk_indicators_v2"
WEIGHTS = {
    "volume": 20,
    "momentum": 20,
    "break": 20,
    "market": 15,
    "sector": 15,
    "confirmation": 10,
}
_context_cache = OrderedDict()
_context_lock = threading.Lock()


def sec_context(ticker, session):
    """Load disclosure context only when requested; never add it to backtests."""
    from .data import _normalize_ticker
    from .fundamental_agent import analyze_fundamental
    from .sentiment_agent import analyze_sentiment

    ticker = _normalize_ticker(ticker)
    day = pd.Timestamp(session)
    cutoff = _calendar(day.year).session_close(day)
    if cutoff > pd.Timestamp.now(tz="UTC"):
        raise ValueError("A completed signal session is required")
    key = (ticker, cutoff.isoformat())
    with _context_lock:
        cached = _context_cache.get(key)
        if cached and time.monotonic() - cached[0] < 600:
            return cached[1]
    reports = []
    for analyze in (analyze_fundamental, analyze_sentiment):
        report = analyze(ticker, as_of=cutoff.isoformat())
        sources = []

        def collect(value):
            from urllib.parse import urlparse

            if isinstance(value, list):
                for item in value:
                    collect(item)
            elif isinstance(value, dict):
                url = value.get("url", "")
                parsed = urlparse(url)
                if parsed.scheme == "https" and (
                    parsed.hostname == "sec.gov"
                    or (parsed.hostname or "").endswith(".sec.gov")
                ):
                    sources.append(
                        {
                            "url": url,
                            "label": value.get("form")
                            or value.get("title")
                            or "SEC filing",
                            "availableAt": value.get("available_at")
                            or value.get("filed"),
                        }
                    )

        collect(report.get("sources", []))
        for evidence in report.get("evidence", []):
            collect(evidence.get("source"))
        unique = {s["url"]: s for s in sources}
        reports.append(
            {
                "agent": report["agent"],
                "status": report["status"],
                "score": report["score"],
                "summary": report["summary"],
                "sources": list(unique.values())[:6],
                "evidence": [
                    {
                        "explanation": e.get("explanation", ""),
                        "availableAt": e.get("available_at"),
                    }
                    for e in report.get("evidence", [])[:5]
                ],
            }
        )
    result = {"ticker": ticker, "asOf": cutoff.isoformat(), "reports": reports}
    if all(report["status"] != "error" for report in reports):
        with _context_lock:
            _context_cache[key] = (time.monotonic(), result)
            while len(_context_cache) > 32:
                _context_cache.popitem(last=False)
    return result


def _finite(value):
    return float(value) if pd.notna(value) and math.isfinite(float(value)) else None


@lru_cache(maxsize=4)
def _history_calendar(year):
    import exchange_calendars as xcals

    return xcals.get_calendar(
        "XNYS", start=f"{year - 6}-01-01", end=f"{year + 1}-12-31"
    )


def _series(prices, expected):
    frame = prepare_prices(prices.loc[prices.index <= expected]).tail(1260)
    calendar = _calendar(expected.year)
    # A five-year window needs calendar coverage beyond the shared short calendar.
    if frame.index[0].year < expected.year - 1:
        calendar = _history_calendar(expected.year)
    return frame.reindex(calendar.sessions_in_range(frame.index[0], frame.index[-1]))


def _benchmark(prices, index):
    if prices is None or prices.empty or "Close" not in prices:
        return pd.Series(np.nan, index=index)
    close = (
        prices.Close[~prices.index.duplicated(keep="last")].sort_index().reindex(index)
    )
    return close.pct_change(5, fill_method=None)


def _validation(frame, signal, direction):
    """Holdout outcomes never enter indicator scores or rule selection."""
    close = frame.Close
    split = int(len(frame) * 0.7)
    midpoint = split + (len(frame) - split) // 2
    reports = []
    for horizon in (5, 10):
        forward = close.shift(-horizon) / close - 1
        complete = pd.concat(
            [close.shift(-i).notna() for i in range(horizon + 1)], axis=1
        ).all(axis=1)

        def stats(lower, upper, selected):
            indices, next_allowed = [], lower
            for i in range(lower, max(lower, upper - horizon)):
                if (
                    i >= next_allowed
                    and complete.iloc[i]
                    and (not selected or bool(signal.iloc[i]))
                ):
                    indices.append(i)
                    next_allowed = i + horizon
            values = forward.iloc[indices]
            aligned = direction * values
            return {
                "samples": len(indices),
                "successRate": _finite((aligned > 0).mean()),
                "averageReturn": _finite(values.mean()),
                "alignedReturn": _finite(aligned.mean()),
                "afterIllustrativeCosts": _finite(aligned.mean() - 0.002),
                "worstAlignedReturn": _finite(aligned.min()),
            }

        development = stats(0, split, True)
        holdout = stats(split, len(frame), True)
        baseline = stats(split, len(frame), False)
        folds = [stats(split, midpoint, True), stats(midpoint, len(frame), True)]
        enough = holdout["samples"] >= 20 and all(f["samples"] >= 5 for f in folds)
        reports.append(
            {
                "horizon": horizon,
                "status": "evaluated" if enough else "insufficient",
                "from": frame.index[split].date().isoformat(),
                "through": frame.index[-1].date().isoformat(),
                "development": development,
                "holdout": holdout,
                "baseline": baseline,
                "folds": folds,
            }
        )
    return reports


def evaluate_indicators(prices, expected, market=None, sector=None, sector_name=None):
    frame = _series(prices, expected)
    close, volume = frame.Close, frame.Volume
    daily = close.pct_change(fill_method=None)
    volatility = daily.shift(1).rolling(20, min_periods=20).std()
    volatility = volatility.where(volatility > 0)
    momentum = close.pct_change(5, fill_method=None)
    base_volume = volume.shift(3).rolling(20, min_periods=20).mean()
    base_volume = base_volume.where(base_volume > 0)
    market_momentum = _benchmark(market, frame.index)
    sector_momentum = _benchmark(sector, frame.index)
    recent = _calendar(expected.year).sessions_window(expected, -25)
    complete = all(day in close.index and pd.notna(close.get(day)) for day in recent)
    result = {"version": VERSION, "sector": sector_name, "rise": None, "fall": None}
    for name, sign in (("rise", 1), ("fall", -1)):
        directional_volume = volume.where(sign * daily > 0, 0.0).where(
            volume.notna() & daily.notna()
        )
        ratio = directional_volume.rolling(3, min_periods=3).mean() / base_volume
        # Close position supplements volume direction; do not infer it without OHLC.
        if {"High", "Low"}.issubset(frame.columns):
            spread = frame.High - frame.Low
            position = (close - frame.Low) / spread.where(spread > 0)
            location = position >= 0.6 if sign == 1 else position <= 0.4
            volume_metric = ratio.where(position.notna())
        else:
            location = pd.Series(False, index=frame.index)
            volume_metric = ratio * np.nan
        normalized = sign * momentum / (volatility * math.sqrt(5))
        boundary = close.shift(1).rolling(20, min_periods=20)
        edge = (
            (close / boundary.max() - 1) if sign == 1 else (1 - close / boundary.min())
        )
        breakout = edge / volatility
        metrics = {
            "volume": volume_metric,
            "momentum": normalized,
            "break": breakout,
            "market": sign * (momentum - market_momentum),
            "sector": sign * (momentum - sector_momentum),
        }
        metrics = {
            key: value.replace([np.inf, -np.inf], np.nan)
            for key, value in metrics.items()
        }
        flags = {
            "volume": (volume_metric >= 1.5) & location,
            "momentum": normalized >= 1,
            "break": breakout >= 0.2,
            "market": metrics["market"] > 0,
            "sector": metrics["sector"] > 0,
        }
        known_core = (
            volume_metric.notna()
            & normalized.notna()
            & breakout.notna()
            & close.notna().rolling(26, min_periods=26).sum().eq(26)
        )
        early = known_core & flags["volume"] & flags["momentum"] & flags["break"]
        confirmed = early & early.shift(1, fill_value=False)
        flags["confirmation"] = early.shift(1, fill_value=False)
        metrics["confirmation"] = (
            early.shift(1)
            .astype(float)
            .where(known_core & known_core.shift(1, fill_value=False))
        )
        labels = {
            "volume": (
                "Volume on upward closes near daily highs"
                if sign == 1
                else "Volume on downward closes near daily lows"
            ),
            "momentum": "Volatility-adjusted 5-session momentum",
            "break": (
                "Volatility-adjusted breakout"
                if sign == 1
                else "Volatility-adjusted breakdown"
            ),
            "market": (
                "Relative strength against S&P 500"
                if sign == 1
                else "Relative weakness against S&P 500"
            ),
            "sector": (
                "Relative strength against sector"
                if sign == 1
                else "Relative weakness against sector"
            ),
            "confirmation": "Setup also met on the prior session",
        }
        factors = [
            {
                "id": key,
                "label": labels[key],
                "value": _finite(metrics[key].iloc[-1]),
                "weight": WEIGHTS[key],
                "status": (
                    "unknown"
                    if _finite(metrics[key].iloc[-1]) is None
                    else "met" if flags[key].iloc[-1] else "not_met"
                ),
            }
            for key in WEIGHTS
        ]
        coverage = sum(f["weight"] for f in factors if f["status"] != "unknown")
        score = sum(f["weight"] for f in factors if f["status"] == "met")
        stage = (
            "confirmed"
            if confirmed.iloc[-1]
            else "early" if early.iloc[-1] else "no_signal"
        )
        if close.index[-1] != expected:
            stage = "stale"
        elif not complete or not known_core.iloc[-1]:
            stage = "incomplete"
        short_history = (
            len(frame) < 26 and close.notna().all() and close.index[-1] == expected
        )
        if short_history:
            stage = "limited_history"
        result[name] = {
            "score": score,
            "coverage": coverage,
            "stage": stage,
            "strength": (
                "strong"
                if score >= 75 and coverage >= 85
                else "moderate" if score >= 50 else "limited"
            ),
            "factors": factors,
            "validation": _validation(frame, confirmed, sign),
        }
        if short_history:
            short_base = volume.shift(3).rolling(5, min_periods=5).mean()
            short_volume = directional_volume.rolling(
                3, min_periods=3
            ).mean() / short_base.where(short_base > 0)
            short_boundary = close.shift(1).rolling(10, min_periods=10)
            short_break = (
                close / short_boundary.max() - 1
                if sign == 1
                else 1 - close / short_boundary.min()
            )
            result[name]["historySessions"] = int(close.notna().sum())
            result[name]["limitedMetrics"] = {
                "return5": _finite(momentum.iloc[-1]),
                "directionalVolumeRatio": _finite(short_volume.iloc[-1]),
                "range10": _finite(short_break.iloc[-1]),
            }
    return result
