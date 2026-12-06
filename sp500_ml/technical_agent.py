"""Transparent technical-evidence specialist using existing Yahoo price data.

This is a deterministic baseline, not an LLM or a calibrated price forecast.
It never downloads or refreshes market data. Existing project storage may be
remote; all market observations still come from the project's Yahoo dataset.
"""

from __future__ import annotations

import math
import re

import numpy as np
import pandas as pd

from .cloud_data import read_csv
from .data import _normalize_ticker, _ticker_file


def _cutoff(as_of):
    if as_of is None:
        return pd.Timestamp.now(tz="UTC")
    stamp = pd.Timestamp(as_of)
    if pd.isna(stamp):
        raise ValueError("A valid analysis date or timestamp is required.")
    if isinstance(as_of, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", as_of):
        stamp = (
            stamp.tz_localize("America/New_York")
            + pd.Timedelta(days=1)
            - pd.Timedelta(nanoseconds=1)
        )
    elif stamp.tzinfo is None:
        stamp = stamp.tz_localize("America/New_York")
    return stamp.tz_convert("UTC")


def analyze_technical(
    ticker: str, as_of=None, *, prices: pd.DataFrame | None = None
) -> dict:
    """Return JSON-safe price/volume evidence and a bounded directional score.

    ``confidence`` measures data completeness/recency, not the probability of a
    profitable investment. A date-only ``as_of`` means that New York day's end;
    timestamp cutoffs exclude sessions until 30 minutes after exchange close.
    ``prices`` exists for offline evaluation; normal use reads project storage.
    """
    result = {
        "agent": "technical",
        "status": "insufficient_data",
        "score": None,
        "confidence": 0.0,
        "summary": "Technical analysis is unavailable.",
        "evidence": [],
        "metrics": {},
        "sources": [],
        "warnings": [],
        "as_of": None,
        "method": "deterministic technical indicators; not LLM reasoning",
        "confidence_definition": "Input completeness and recency; not a forecast probability.",
    }
    try:
        ticker = _normalize_ticker(ticker)
        cutoff = _cutoff(as_of)
        result["as_of"] = cutoff.isoformat()
        result["ticker"] = ticker
        source = f"https://finance.yahoo.com/quote/{ticker}/history/"
        result["sources"] = [
            {
                "name": "Yahoo Finance price/volume already stored by the project",
                "url": source,
            }
        ]
        if prices is None:
            try:
                prices = read_csv(
                    _ticker_file(ticker), parse_dates=["Date"], index_col="Date"
                )
            except (FileNotFoundError, OSError, RuntimeError) as exc:
                result["summary"] = (
                    "Stored Yahoo price/volume history is unavailable. Refresh prices before analysis."
                )
                result["warnings"].append(
                    type(exc).__name__ + ": stored data could not be read."
                )
                return result
        frame = prices.copy()
        if frame.empty or not {"Close", "Volume"}.issubset(frame.columns):
            result["summary"] = (
                "At least 50 completed daily bars with Close and Volume are required."
            )
            return result
        if "Date" in frame.columns:
            frame = frame.set_index("Date")
        if not isinstance(frame.index, pd.DatetimeIndex):
            if isinstance(frame.index, pd.RangeIndex):
                raise ValueError(
                    "Price bars need exchange-session dates, not row numbers."
                )
            frame.index = pd.to_datetime(frame.index, errors="raise")
        if frame.index.hasnans:
            raise ValueError("Price bars contain an invalid date.")
        if frame.index.tz is not None:
            # Daily OHLC bars are session labels, rather than event timestamps.
            frame.index = frame.index.tz_localize(None)
        frame.index = frame.index.normalize()
        from .sessions import _calendar

        local_day = cutoff.tz_convert("America/New_York").normalize().tz_localize(None)
        calendar = _calendar(local_day.year)
        last_session = calendar.date_to_session(local_day, direction="previous")
        if cutoff < calendar.session_close(last_session) + pd.Timedelta(minutes=30):
            last_session = calendar.previous_session(last_session)
        if bool((frame.index > last_session).any()):
            result["warnings"].append(
                "Excluded future or not-yet-completed daily bars."
            )
        frame = frame.loc[frame.index <= last_session].sort_index()
        if frame.index.has_duplicates:
            result["summary"] = (
                "Duplicate session dates must be resolved before technical analysis."
            )
            return result
        sessions = calendar.sessions_in_range(
            last_session - pd.Timedelta(days=200), last_session
        )
        on_calendar = frame.index.isin(sessions)
        if not bool(on_calendar.all()):
            result["warnings"].append(
                "Excluded rows outside the exchange-session calendar or recent analysis window."
            )
        frame = frame.loc[on_calendar]
        if len(frame) < 50:
            result["summary"] = (
                f"Only {len(frame)} completed daily bars are available; at least 50 are required."
            )
            return result
        window = frame.tail(70).copy()
        for column in ("Close", "Volume", "Open", "High", "Low"):
            if column in window:
                window[column] = pd.to_numeric(window[column], errors="coerce")
        invalid = (
            ~np.isfinite(window[["Close", "Volume"]]).all(axis=1)
            | (window["Close"] <= 0)
            | (window["Volume"] < 0)
        )
        if {"Open", "High", "Low"}.issubset(window.columns):
            invalid |= ~np.isfinite(window[["Open", "High", "Low"]]).all(axis=1)
            invalid |= (window[["Open", "High", "Low"]] <= 0).any(axis=1)
            invalid |= window["High"] < window[["Open", "Close", "Low"]].max(axis=1)
            invalid |= window["Low"] > window[["Open", "Close", "High"]].min(axis=1)
        if bool(invalid.any()):
            result["summary"] = (
                "Recent price/volume bars contain invalid values; no directional score was produced."
            )
            result["warnings"].append(f"Invalid recent bars: {int(invalid.sum())}.")
            return result
        latest_date = window.index[-1]
        lag = int((sessions > latest_date).sum())
        recent_sessions = sessions[-20:]
        missing = int((~recent_sessions.isin(window.index)).sum())
        result["metrics"].update(
            {
                "latest_session": latest_date.date().isoformat(),
                "completed_bars": len(frame),
                "missing_recent_sessions": missing,
                "lag_sessions": lag,
            }
        )
        if lag > 2 or missing > 2:
            result["summary"] = (
                "Stored price/volume history is stale or incomplete; refresh it before using technical evidence."
            )
            result["warnings"].append(
                f"Latest bar lags {lag} exchange sessions; {missing} of the latest 20 sessions are missing."
            )
            return result
        if lag or missing:
            result["warnings"].append(
                f"History has {missing} missing recent sessions and lags {lag} completed sessions."
            )
        closes = window["Close"]
        volume = window["Volume"]
        latest = float(closes.iloc[-1])
        sma20 = float(closes.tail(20).mean())
        sma50 = float(closes.tail(50).mean())
        changes = closes.diff()
        gains = (
            changes.clip(lower=0).ewm(alpha=1 / 14, adjust=False, min_periods=14).mean()
        )
        losses = (
            (-changes.clip(upper=0))
            .ewm(alpha=1 / 14, adjust=False, min_periods=14)
            .mean()
        )
        gain, loss = float(gains.iloc[-1]), float(losses.iloc[-1])
        rsi = (
            50.0
            if gain == loss == 0
            else (100.0 if loss == 0 else 100 - 100 / (1 + gain / loss))
        )
        momentum = {
            f"return_{days}d": float(latest / closes.iloc[-days - 1] - 1)
            for days in (1, 5, 20)
        }
        baseline_volume = float(volume.iloc[-21:-1].mean())
        relative_volume = (
            float(volume.iloc[-1] / baseline_volume) if baseline_volume > 0 else None
        )
        volatility = float(closes.pct_change().tail(20).std(ddof=1) * math.sqrt(252))
        trend = 0.5 * np.sign(latest - sma20) + 0.5 * np.sign(sma20 - sma50)
        directional = (
            0.45 * trend
            + 0.35 * np.clip(momentum["return_20d"] / 0.10, -1, 1)
            + 0.20 * ((rsi - 50) / 50)
        )
        if relative_volume is not None and relative_volume >= 1.5:
            directional += 0.1 * np.sign(momentum["return_1d"])
        if baseline_volume == 0:
            result["warnings"].append(
                "Prior 20-bar volume is zero; relative volume cannot be calculated."
            )
        if rsi > 70:
            result["warnings"].append(
                "RSI exceeds 70; positive momentum can also indicate an overbought condition."
            )
        elif rsi < 30:
            result["warnings"].append(
                "RSI is below 30; negative momentum can also indicate an oversold condition."
            )
        if volatility > 0.8:
            result["warnings"].append(
                "Annualized recent return volatility exceeds 80%."
            )
        metrics = {
            "close": latest,
            "sma20": sma20,
            "sma50": sma50,
            "rsi14": rsi,
            "relative_volume20": relative_volume,
            "annualized_volatility20": volatility,
            **momentum,
        }
        result["metrics"].update(metrics)
        explanations = {
            "close": "Latest completed adjusted daily close in the stored Yahoo dataset.",
            "sma20": "Mean of the latest 20 completed observed closes.",
            "sma50": "Mean of the latest 50 completed observed closes.",
            "rsi14": "14-period Wilder-style exponentially smoothed RSI; extreme readings are cautions, not forecasts.",
            "relative_volume20": "Latest volume divided by the previous 20 observed bars' mean volume; volume alone has no bullish direction.",
            "annualized_volatility20": "Standard deviation of the latest 20 daily returns, annualized by sqrt(252).",
        }
        result["evidence"] = [
            {
                "metric": name,
                "value": value,
                "explanation": explanations.get(
                    name,
                    "Close-to-close return across the indicated number of observed daily bars.",
                ),
                "source": source,
                "session": latest_date.date().isoformat(),
            }
            for name, value in metrics.items()
        ]
        score = float(np.clip(directional, -1, 1))
        label = "positive" if score > 0.2 else ("negative" if score < -0.2 else "mixed")
        result.update(
            {
                "status": "ok",
                "score": score,
                "confidence": round(
                    max(
                        0.2,
                        0.9
                        - 0.12 * missing
                        - 0.12 * lag
                        - (0.1 if relative_volume is None else 0),
                    ),
                    2,
                ),
                "summary": f"Technical evidence is {label} as of the {latest_date.date().isoformat()} completed session. This indicator score is not a price forecast.",
            }
        )
        return result
    except ValueError as exc:
        result["summary"] = str(exc)
        return result
    except Exception as exc:
        result.update(
            {
                "status": "error",
                "summary": "Technical evidence could not be evaluated.",
                "warnings": [
                    f"{type(exc).__name__}: analysis failed; no directional score was produced."
                ],
            }
        )
        return result
