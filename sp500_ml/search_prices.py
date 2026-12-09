"""Refresh the searched stock and its market inputs before inference."""

from __future__ import annotations

import threading
from contextlib import ExitStack
from contextvars import copy_context
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import pandas as pd
from .cloud_data import read_csv

from . import data
from .sessions import _calendar, utc_now

_lock = threading.Lock()
_symbol_locks = {}
_checked = {}


def _parallel_map(operation, values):
    """Keep cloud lease context while overlapping independent network requests."""
    with ThreadPoolExecutor(max_workers=min(6, max(1, len(values)))) as pool:
        futures = [
            pool.submit(copy_context().run, operation, value) for value in values
        ]
        return [future.result() for future in futures]


def _summary(symbols, expected, cached):
    dates = [_checked[symbol][2] for symbol in symbols]
    common = min(dates)
    return {
        "asOf": dates[0].date().isoformat(),
        "inputAsOf": common.date().isoformat(),
        "latestCompletedSession": expected.date().isoformat(),
        "cached": cached,
    }


def latest_completed_session(now):
    calendar = _calendar(now.year)
    today = now.tz_convert("America/New_York").tz_localize(None).normalize()
    session = calendar.date_to_session(today, direction="previous")
    # Give the provider time to publish its final daily bar.
    if now < calendar.session_close(session) + pd.Timedelta(minutes=30):
        session = calendar.previous_session(session)
    return session


def refresh_search_prices(
    ticker,
    *,
    include_market_inputs=True,
    return_prices=False,
    force_full_history=False,
    peers=(),
):
    """Refresh prices; trusted scanners may reuse the verified in-memory frame."""
    ticker = data._normalize_ticker(ticker)
    market_inputs = ["SPY", *data.SECTOR_ETFS, data.VIX_TICKER] if include_market_inputs else []
    symbols = list(dict.fromkeys([ticker, *market_inputs, *peers]))
    with _lock:
        symbol_locks = [
            _symbol_locks.setdefault(symbol, threading.Lock())
            for symbol in sorted(symbols)
        ]
    with ExitStack() as locks:
        # Consistent ordering protects shared market inputs without blocking unrelated stocks.
        for lock in symbol_locks:
            locks.enter_context(lock)
        now = utc_now()
        expected = latest_completed_session(now)

        def needs_refresh(symbol):
            checked = _checked.get(symbol)
            # Retry delayed provider bars promptly; fully current daily inputs can
            # be shared across searches for five minutes, never across sessions.
            ttl = 300 if checked and checked[2] == expected else 60
            return (
                force_full_history
                or checked is None
                or checked[0] != expected
                or (now - checked[1]).total_seconds() >= ttl
                or not data._ticker_file(symbol).exists()
            )

        needed = [
            symbol
            for symbol, required in zip(symbols, _parallel_map(needs_refresh, symbols))
            if required
        ]
        if not needed:
            summary = _summary(symbols, expected, True)
            return (
                (
                    summary,
                    read_csv(
                        data._ticker_file(ticker),
                        parse_dates=["Date"],
                        index_col="Date",
                    ),
                )
                if return_prices
                else summary
            )
        data.DATA_DIR.mkdir(parents=True, exist_ok=True)
        starts = {}
        stored = {}

        def prepare(symbol):
            path = data._ticker_file(symbol)
            start = data.START_DATE
            old = None
            if not force_full_history and path.exists():
                existing = read_csv(path, parse_dates=["Date"], index_col="Date")
                existing.index = (
                    pd.to_datetime(existing.index, utc=True)
                    .tz_convert(None)
                    .normalize()
                )
                if (
                    data.PRICE_COLUMNS.issubset(existing.columns)
                    and not existing.empty
                    and not data._full_refresh_due(path, now)
                ):
                    old = existing
                    start = (
                        (existing.index.max() - pd.Timedelta(days=10))
                        .date()
                        .isoformat()
                    )
            return symbol, start, old

        for symbol, start, old in _parallel_map(prepare, needed):
            if old is not None:
                stored[symbol] = old
            starts.setdefault(start, []).append(symbol)
        staged = {}
        full = set()
        for start, batch in starts.items():
            downloaded = data._download_batch(batch, start)
            for symbol in batch:
                fresh = data._extract_ticker(downloaded, symbol)
                if not fresh.empty:
                    fresh = fresh.loc[fresh.index <= expected]
                # A bulk response can omit a symbol or its final daily bar.
                # Retry that symbol once before rejecting the entire refresh.
                if fresh.empty or fresh.index.max() != expected:
                    fresh = data._extract_ticker(
                        data._download_batch([symbol], start), symbol
                    )
                    if not fresh.empty:
                        fresh = fresh.loc[fresh.index <= expected]
                if fresh.empty:
                    raise RuntimeError(
                        f"Latest completed prices for {symbol} are unavailable ({expected.date()}). Please try again shortly."
                    )
                if start != data.START_DATE:
                    fresh, drift = data._merge_price_history(stored[symbol], fresh)
                    if drift:
                        fresh = data._extract_ticker(
                            data._download_batch([symbol], data.START_DATE), symbol
                        )
                        if not fresh.empty:
                            fresh = fresh.loc[fresh.index <= expected]
                        if fresh.empty:
                            raise RuntimeError(
                                f"Adjusted price refresh failed for {symbol}. Please try again."
                            )
                        full.add(symbol)
                else:
                    full.add(symbol)
                values = fresh[["Open", "High", "Low", "Close"]].to_numpy(dtype=float)
                if not np.isfinite(values).all() or (values <= 0).any():
                    raise RuntimeError(f"Invalid price history returned for {symbol}.")
                staged[symbol] = fresh

        # Do not publish partial downloads when any required market input failed.
        def publish(symbol):
            frame = staged[symbol]
            data._atomic_write_prices(frame, data._ticker_file(symbol))
            if symbol in full:
                data._record_full_refresh(data._ticker_file(symbol), now)

        _parallel_map(publish, list(staged))
        for symbol, frame in staged.items():
            _checked[symbol] = (expected, now, frame.index.max())
        summary = _summary(symbols, expected, False)
        if return_prices:
            prices = (
                staged[ticker]
                if ticker in staged
                else read_csv(
                    data._ticker_file(ticker), parse_dates=["Date"], index_col="Date"
                )
            )
            return summary, prices
        return summary
