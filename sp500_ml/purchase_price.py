"""Minute-bar purchase estimates; never substitute daily or adjacent prices."""

from datetime import datetime, timedelta, timezone
from functools import lru_cache
from zoneinfo import ZoneInfo
import math

MARKET_ZONE = ZoneInfo("America/New_York")


def parse_purchase(value):
    try:
        stamp = datetime.fromisoformat(value)
        if stamp.tzinfo is not None:
            raise ValueError()
        stamp = stamp.replace(tzinfo=MARKET_ZONE)
    except (TypeError, ValueError):
        raise ValueError(
            "Enter a valid purchase date and time in New York market time."
        ) from None
    if stamp.second or stamp.microsecond:
        raise ValueError("Enter purchase time to the minute.")
    if stamp >= datetime.now(MARKET_ZONE).replace(second=0, microsecond=0):
        raise ValueError("Purchase time must be a completed minute in the past.")
    # Reject ambiguous/nonexistent local times rather than choosing a DST offset.

    if stamp.replace(fold=0).utcoffset() != stamp.replace(fold=1).utcoffset():
        raise ValueError(
            "This New York time is ambiguous or nonexistent due to daylight saving. Check the time."
        )
    return stamp


def price_from_bars(frame, stamp):
    if frame.empty or frame.index.tz is None:
        raise ValueError(
            "No one-minute Yahoo price is available for this purchase time. Older intraday history may be unavailable; no daily close was substituted."
        )
    target = stamp.astimezone(timezone.utc)
    matches = frame.loc[frame.index.tz_convert("UTC") == target]
    if len(matches) != 1:
        raise ValueError(
            "No Yahoo one-minute bar matches this time. Check market hours and Yahoo intraday coverage; no nearby price was substituted."
        )
    price = float(matches.iloc[0]["Open"])
    if not math.isfinite(price) or price <= 0:
        raise ValueError("Yahoo returned an invalid purchase price.")
    return price


@lru_cache(maxsize=512)
def purchase_price(symbol, value):
    stamp = parse_purchase(value)
    import yfinance as yf

    start = stamp.replace(hour=0, minute=0)
    try:
        frame = yf.Ticker(symbol).history(
            start=start,
            end=start + timedelta(days=1),
            interval="1m",
            prepost=True,
            auto_adjust=False,
            actions=False,
            timeout=15,
            raise_errors=True,
        )
    except Exception:
        raise ValueError(
            f"Yahoo intraday price lookup failed for {symbol}. The requested date may be outside its minute-history coverage, or the provider may be unavailable."
        ) from None
    return price_from_bars(frame, stamp)


@lru_cache(maxsize=512)
def daily_purchase_price(symbol, value):
    stamp = parse_purchase(value)
    import yfinance as yf

    start = stamp.replace(hour=0, minute=0)
    # A completed daily close must exist; do not take another day's price.

    if start.date() >= datetime.now(MARKET_ZONE).date():
        raise ValueError(
            "Daily-close estimates require an earlier completed trading date."
        )
    try:
        frame = yf.Ticker(symbol).history(
            start=start,
            end=start + timedelta(days=1),
            interval="1d",
            auto_adjust=False,
            actions=False,
            timeout=15,
            raise_errors=True,
        )
    except Exception:
        raise ValueError(
            f"Yahoo daily purchase price is unavailable for {symbol}."
        ) from None
    if frame.empty:
        raise ValueError(
            "No daily close exists for this purchase date. Select a trading day; weekends and holidays are not substituted."
        )
    matches = frame.loc[[day.date() == start.date() for day in frame.index]]
    if len(matches) != 1:
        raise ValueError("No matching daily close exists for this purchase date.")
    price = float(matches.iloc[0]["Close"])
    if not math.isfinite(price) or price <= 0:
        raise ValueError("Yahoo returned an invalid daily close.")
    return price
