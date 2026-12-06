"""Read-only import coverage checks. Never report unverified freshness as current."""

from datetime import datetime, timezone
from concurrent.futures import ThreadPoolExecutor
from .cloud_data import list_datasets, read_csv, RemotePath
from .search_prices import latest_completed_session
from .sessions import utc_now


def read_status(directory, progress=None):
    sources = []
    inventory = {}
    checked_time = utc_now()
    symbols = {row["ticker"] for row in directory["stocks"]}

    def inspect(prefix):
        return list_datasets(prefix)

    with ThreadPoolExecutor(max_workers=3) as pool:
        futures = {
            name: pool.submit(inspect, prefix)
            for name, prefix in [
                ("Historical prices", "prices/"),
                ("SEC fundamentals", "fundamentals/"),
                ("News and sentiment", "news/"),
            ]
        }
        for name, future in futures.items():
            try:
                rows = future.result()
                inventory.update({row["key"]: row for row in rows})
                suffix = ".json" if name == "News and sentiment" else ".csv"
                imported = {
                    row.get("ticker", row["key"].split("/")[-1].removesuffix(suffix))
                    for row in rows
                    if row["key"].endswith(suffix)
                }
                count = len(imported & symbols)
                modified = max((row.get("modifiedAt", 0) for row in rows), default=0)
                sources.append(
                    {
                        "name": name,
                        "state": "saved" if count else "missing",
                        "detail": f"{count}/{len(symbols)} listed stocks have saved datasets. Freshness and content coverage not verified.",
                        "updatedAt": (
                            datetime.fromtimestamp(
                                modified / 1000, timezone.utc
                            ).isoformat()
                            if modified
                            else None
                        ),
                    }
                )
            except Exception:
                sources.append(
                    {
                        "name": name,
                        "state": "error",
                        "detail": "Could not verify saved datasets. Retry the status check.",
                    }
                )
    sources.insert(
        0,
        {
            "name": "Stock directory",
            "state": "current" if symbols else "missing",
            "detail": f"{len(symbols)} listed symbols loaded.",
        },
    )
    try:
        prices = read_csv(RemotePath("prices/SPY.csv"), parse_dates=["Date"])
        latest = prices["Date"].max().date().isoformat()
        expected = latest_completed_session(checked_time).date().isoformat()
        sources.append(
            {
                "name": "Market benchmark (SPY)",
                "state": "current" if latest >= expected else "stale",
                "detail": f"Saved through {latest}. Latest completed session: {expected}.",
            }
        )
    except Exception:
        sources.append(
            {
                "name": "Market benchmark (SPY)",
                "state": "error",
                "detail": "Could not verify benchmark closing prices.",
            }
        )
    # Apply the same due-data rules used by the incremental updater.

    if symbols and not any(source["state"] == "error" for source in sources):
        try:
            from .update_plan import plan

            pending = plan(
                sorted(symbols),
                ["prices", "fundamentals", "news"],
                progress or {},
                inventory=inventory,
                current=checked_time,
            )
            names = {
                "Historical prices": "prices",
                "SEC fundamentals": "fundamentals",
                "News and sentiment": "news",
            }
            for source in sources:
                kind = names.get(source["name"])
                if kind:
                    due = sum(step["name"] == kind for step in pending["steps"])
                    source.update(
                        state="current" if due == 0 else "stale",
                        detail=f"{len(symbols)-due}/{len(symbols)} stocks current; {due} updates due.",
                    )
        except Exception:
            sources.append(
                {
                    "name": "Freshness verification",
                    "state": "error",
                    "detail": "Could not verify freshness against the update schedule.",
                }
            )
    try:
        import sp500_ml

        expected = latest_completed_session(checked_time).date().isoformat()

        def check_market(symbol):
            frame = read_csv(RemotePath(f"prices/{symbol}.csv"), parse_dates=["Date"])
            return (
                not frame.empty and frame["Date"].max().date().isoformat() == expected
            )

        symbols_market = [*sp500_ml.SECTOR_ETFS, sp500_ml.VIX_TICKER]
        with ThreadPoolExecutor(max_workers=4) as pool:
            current_count = sum(pool.map(check_market, symbols_market))
        sources.append(
            {
                "name": "Sector and volatility inputs",
                "state": "current" if current_count == len(symbols_market) else "stale",
                "detail": f"{current_count}/{len(symbols_market)} inputs current through {expected}.",
            }
        )
    except Exception:
        sources.append(
            {
                "name": "Sector and volatility inputs",
                "state": "error",
                "detail": "Could not verify all market input closing dates.",
            }
        )
    try:
        from .incident_updates import read, current as incidents_current

        catalog = read()
        sources.append(
            {
                "name": "Forecast graph incidents",
                "state": "current" if incidents_current(catalog) else "stale",
                "detail": f"{len(catalog.get('events',[]))} saved incidents. Includes curated history, Fed archives, UN/WHO/ECB reports and worldwide USGS magnitude 7+ earthquakes from 2015.",
                "updatedAt": catalog.get("checkedAt"),
            }
        )
    except Exception:
        sources.append(
            {
                "name": "Forecast graph incidents",
                "state": "error",
                "detail": "Incident dates could not be checked.",
            }
        )
    return {
        "checkedAt": datetime.now(timezone.utc).isoformat(),
        "sources": sources,
        "allCurrent": bool(sources)
        and all(source["state"] == "current" for source in sources),
        "note": "Freshness uses completed trading sessions for prices, 24 hours for SEC data and 1 hour for news. News status does not include a separate sentiment analysis.",
    }
