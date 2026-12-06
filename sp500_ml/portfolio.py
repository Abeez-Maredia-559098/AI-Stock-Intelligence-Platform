"""Read-only portfolio analysis from saved completed closes; no orders or forecast writes."""

from __future__ import annotations

import base64
import csv
import math
import re
from io import BytesIO, StringIO
from pathlib import PurePath
from zipfile import ZipFile, BadZipFile

MAX_HOLDINGS = 100
MAX_SHARES = 1_000_000_000
MAX_FILE_BYTES = 2 * 1024 * 1024


def _number(value, label, *, allow_zero=False):
    if (
        isinstance(value, bool)
        or value is None
        or isinstance(value, str)
        and not value.strip()
    ):
        raise ValueError(f"{label} must be a valid number.")
    try:
        result = float(value)
    except (TypeError, ValueError):
        raise ValueError(f"{label} must be a valid number.") from None
    if not math.isfinite(result) or result < 0 or not allow_zero and result == 0:
        raise ValueError(
            f"{label} must be {'non-negative' if allow_zero else 'greater than zero'}."
        )
    return result


def normalize_holdings(rows):
    if not isinstance(rows, list) or not 1 <= len(rows) <= MAX_HOLDINGS:
        raise ValueError("Enter between 1 and 100 holdings.")
    merged = {}
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("Each holding needs Symbol, Shares and Average Price.")
        symbol = row.get("symbol", "")
        if not isinstance(symbol, str):
            raise ValueError("Enter a valid stock symbol.")
        symbol = symbol.strip().upper().replace(".", "-")
        if not re.fullmatch(r"[A-Z][A-Z0-9-]{0,14}", symbol):
            raise ValueError("Enter a valid stock symbol, such as AAPL or BRK.B.")
        shares = _number(row.get("shares"), "Shares")
        purchase = row.get("purchaseDateTime")
        mode = row.get("priceMethod")
        estimated = bool(row.get("purchasePriceEstimated"))
        if mode not in (None, "actual", "daily"):
            raise ValueError("Choose actual price paid or daily-close estimate.")
        actual = row.get("avgPrice")
        if mode == "actual" and actual is not None and str(actual).strip():
            average = _number(actual, "Actual price paid", allow_zero=True)
            estimated = False
        elif mode in ("actual", "daily"):
            if not purchase:
                raise ValueError(
                    "Enter purchase date and time to estimate the purchase price."
                )
            from .purchase_price import daily_purchase_price

            average = daily_purchase_price(symbol, purchase)
            estimated = True
        elif purchase:
            from .purchase_price import purchase_price

            average = purchase_price(symbol, purchase)
            estimated = True
        else:
            average = _number(actual, "Average price", allow_zero=True)
        if shares > MAX_SHARES or average > 1_000_000_000:
            raise ValueError("Shares and average price may not exceed 1,000,000,000.")
        old = merged.get(symbol, {"shares": 0, "cost": 0})
        old["shares"] += shares
        old["cost"] += shares * average
        if old["shares"] > MAX_SHARES:
            raise ValueError(
                f"Combined shares for {symbol} exceed the allowed maximum."
            )
        if estimated:
            old["estimated"] = True
        merged[symbol] = old
    return [
        {
            "symbol": symbol,
            "shares": row["shares"],
            "avgPrice": row["cost"] / row["shares"],
            **({"purchasePriceEstimated": True} if row.get("estimated") else {}),
        }
        for symbol, row in merged.items()
    ]


def parse_upload(body):
    if not isinstance(body, dict):
        raise ValueError("Select a portfolio file.")
    suffix = PurePath(str(body.get("fileName", ""))).suffix.lower()
    if suffix not in {".xlsx", ".xls", ".csv"}:
        raise ValueError("Select an .xlsx, .xls or .csv file.")
    encoded = body.get("content", "")
    if not isinstance(encoded, str) or len(encoded) > 4 * MAX_FILE_BYTES // 3 + 8:
        raise ValueError("Portfolio files must be no larger than 2 MB.")
    try:
        content = base64.b64decode(encoded, validate=True)
    except (ValueError, TypeError):
        raise ValueError("The portfolio file could not be read.") from None
    if not content or len(content) > MAX_FILE_BYTES:
        raise ValueError("Select a non-empty portfolio file up to 2 MB.")
    if suffix == ".csv":
        try:
            text = content.decode("utf-8-sig")
        except UnicodeDecodeError:
            text = content.decode("cp1252")
        reader = csv.DictReader(StringIO(text))
        records = []
        for row in reader:
            if any(str(value or "").strip() for value in row.values()):
                records.append(row)
            if len(records) > MAX_HOLDINGS:
                raise ValueError("Import at most 100 non-empty portfolio rows.")
    else:
        if suffix == ".xlsx":
            try:
                with ZipFile(BytesIO(content)) as archive:
                    if (
                        sum(item.file_size for item in archive.infolist())
                        > 20 * 1024 * 1024
                    ):
                        raise ValueError(
                            "The expanded spreadsheet is too large. Export the holdings as CSV."
                        )
            except BadZipFile:
                raise ValueError("This is not a valid .xlsx workbook.") from None
        try:
            import pandas as pd

            frame = pd.read_excel(
                BytesIO(content),
                engine="openpyxl" if suffix == ".xlsx" else "xlrd",
                nrows=101,
            )
            records = frame.dropna(how="all").to_dict("records")
        except ImportError:
            raise ValueError(
                "Excel import needs openpyxl and xlrd from requirements.txt. CSV import is available."
            ) from None
        except ValueError:
            raise
        except Exception:
            raise ValueError(
                "The workbook could not be read. Check that it is not encrypted, or export it as CSV."
            ) from None
    if not records or len(records) > MAX_HOLDINGS:
        raise ValueError("Import between 1 and 100 portfolio rows.")
    aliases = {
        "symbol": {"symbol", "ticker", "stocksymbol"},
        "shares": {"shares", "quantity", "qty"},
        "avgPrice": {
            "avgprice",
            "averageprice",
            "averagecost",
            "costpershare",
            "actualpricepaid",
            "actualpricepaidpershare",
        },
        "purchaseDateTime": {"purchasedatetime", "purchasedateandtime"},
        "priceMethod": {"pricemethod", "purchasepricemethod"},
    }
    columns = {re.sub(r"[^a-z0-9]", "", str(key).lower()): key for key in records[0]}
    selected = {
        field: next((columns[name] for name in names if name in columns), None)
        for field, names in aliases.items()
    }
    if (
        not selected["symbol"]
        or not selected["shares"]
        or not (selected["avgPrice"] or selected["purchaseDateTime"])
    ):
        raise ValueError(
            "Expected columns: Symbol, Shares, and ActualPricePaid or PurchaseDateTime; PriceMethod is optional. Legacy AvgPrice is also supported."
        )
    rows, rejected = [], []
    for index, row in enumerate(records, 2):
        try:
            raw = {
                field: row.get(column) for field, column in selected.items() if column
            }
            purchase = raw.get("purchaseDateTime")
            if purchase is not None and str(purchase).strip().lower() not in (
                "",
                "nan",
                "nat",
            ):
                from datetime import datetime
                import pandas as pd

                if isinstance(purchase, datetime):
                    purchase = purchase.isoformat(timespec="minutes")
                raw["purchaseDateTime"] = str(purchase).strip()
            else:
                raw.pop("purchaseDateTime", None)
            method = str(raw.get("priceMethod", "actual")).strip().lower()
            if method not in ("actual", "daily"):
                raise ValueError("PriceMethod must be actual or daily.")
            value = raw.get("avgPrice")
            missing = value is None or str(value).strip().lower() in ("", "nan")
            if method == "daily" or missing:
                if not raw.get("purchaseDateTime"):
                    raise ValueError(
                        "PurchaseDateTime is required for a daily-close estimate."
                    )
                from .purchase_price import parse_purchase

                parse_purchase(raw["purchaseDateTime"])
            clean = normalize_holdings(
                [
                    {
                        "symbol": raw.get("symbol"),
                        "shares": raw.get("shares"),
                        "avgPrice": 0 if missing else value,
                    }
                ]
            )[0]
            if raw.get("purchaseDateTime"):
                clean["purchaseDateTime"] = raw["purchaseDateTime"]
            clean["priceMethod"] = method
            clean["avgPrice"] = "" if missing else clean["avgPrice"]
            rows.append(clean)
        except ValueError as error:
            rejected.append({"row": index, "reason": str(error)})
    if not rows:
        raise ValueError(
            "No valid holdings were found. Check the symbols, shares and average prices."
        )
    return {
        "holdings": (
            rows
            if any(
                row.get("purchaseDateTime") or row.get("priceMethod") == "daily"
                for row in rows
            )
            else normalize_holdings(rows)
        ),
        "rejected": rejected,
        "importedRows": len(rows),
    }


def stored_closes(symbol):
    import sp500_ml
    from sp500_ml.cloud_data import read_csv

    prices = sp500_ml._drop_incomplete_session(
        read_csv(
            sp500_ml._ticker_file(symbol), parse_dates=["Date"], index_col="Date"
        ).sort_index()
    )
    result = {}
    for date, value in prices["Close"].items():
        close = float(value)
        if math.isfinite(close) and close > 0:
            result[date.date().isoformat()] = close
    return result


def _quotes(symbols, directory, loader):
    names = {row["ticker"]: row.get("name", row["ticker"]) for row in directory}
    unknown = [symbol for symbol in symbols if symbol not in names]
    if unknown:
        raise ValueError(
            "Choose imported company stocks. Unavailable: " + ", ".join(unknown)
        )
    series = {symbol: loader(symbol) for symbol in symbols}
    dates = set.intersection(*(set(rows) for rows in series.values()))
    if not dates:
        raise ValueError(
            "These holdings have no common stored price date. Refresh their market history first."
        )
    date = max(dates)
    return date, {symbol: rows[date] for symbol, rows in series.items()}, names


def _value(holdings, date, prices, names):
    positions = []
    for holding in holdings:
        value = holding["shares"] * prices[holding["symbol"]]
        cost = holding["shares"] * holding["avgPrice"]
        positions.append(
            {
                **holding,
                "company": names[holding["symbol"]],
                "currentPrice": prices[holding["symbol"]],
                "currentValue": value,
                "totalCost": cost,
                "profitLoss": value - cost,
                "returnPct": 100 * (value / cost - 1) if cost else None,
            }
        )
    total = sum(row["currentValue"] for row in positions)
    cost = sum(row["totalCost"] for row in positions)
    for row in positions:
        row["weightPct"] = 100 * row["currentValue"] / total if total else 0
    hhi = sum((row["weightPct"] / 100) ** 2 for row in positions)
    findings = [
        {
            "severity": "warning",
            "message": f"{row['symbol']} is {row['weightPct']:.1f}% of the portfolio, above the 30% concentration threshold.",
        }
        for row in positions
        if row["weightPct"] > 30
    ]
    if hhi and 1 / hhi < 5:
        findings.append(
            {
                "severity": "info",
                "message": f"Effective holdings: {1 / hhi:.2f}. Portfolio value is concentrated in fewer than five equally weighted holdings.",
            }
        )
    return {
        "priceDate": date,
        "holdings": positions,
        "summary": {
            "holdingsCount": len(positions),
            "totalValue": total,
            "totalCost": cost,
            "profitLoss": total - cost,
            "returnPct": 100 * (total / cost - 1) if cost else None,
            "effectiveHoldings": 1 / hhi if hhi else 0,
        },
        "findings": findings,
        "note": (
            "Some purchase prices are estimated from Yahoo price bars, not actual execution prices; daily-close estimates ignore purchase time. Profit/loss and returns using estimates are approximate. "
            if any(row.get("purchasePriceEstimated") for row in holdings)
            else ""
        )
        + "Uses a common saved completed closing date. Prices may be delayed. Cash, fees, dividends and taxes are excluded; a zero average cost has no defined percentage return. No real orders are placed.",
    }


def _add_price_history(result, input_holdings, series):
    history, missing = [], []
    for holding in result["holdings"]:
        symbol = holding["symbol"]
        purchases = [
            str(row.get("purchaseDateTime", ""))
            for row in input_holdings
            if str(row.get("symbol", "")).strip().upper().replace(".", "-") == symbol
        ]
        if not purchases:
            # New simulated positions start at the common saved trade close.

            start = result["priceDate"]
        elif any(not value for value in purchases):
            missing.append(symbol + ": purchase date missing for one or more lots")
            continue
        else:
            from .purchase_price import parse_purchase

            start = min(parse_purchase(value).date().isoformat() for value in purchases)
        points = [
            {"date": day, "close": value}
            for day, value in sorted(series[symbol].items())
            if start <= day <= result["priceDate"]
        ]
        if not points:
            missing.append(symbol + ": no saved closes after purchase date")
            continue
        history.append(
            {
                "symbol": symbol,
                "company": holding["company"],
                "purchaseDate": start,
                "partial": points[0]["date"] > start,
                "points": points,
            }
        )
    result["priceHistory"] = history
    result["historyMissing"] = missing


def analyze(body, directory, loader=stored_closes):
    if not isinstance(body, dict):
        raise ValueError("Enter portfolio holdings.")
    holdings = normalize_holdings(body.get("holdings"))
    series = {}

    def cached_loader(symbol):
        if symbol not in series:
            series[symbol] = loader(symbol)
        return series[symbol]

    date, prices, names = _quotes(
        [row["symbol"] for row in holdings], directory, cached_loader
    )
    result = _value(holdings, date, prices, names)
    _add_price_history(result, body["holdings"], series)
    return result


def simulate(body, directory, loader=stored_closes):
    if isinstance(body, dict) and "trades" in body:
        return simulate_batch(body, directory, loader)
    if not isinstance(body, dict) or not isinstance(body.get("trade"), dict):
        raise ValueError("Enter a hypothetical trade.")
    holdings = normalize_holdings(body.get("holdings"))
    trade = body["trade"]
    action = str(trade.get("action", "")).upper()
    symbol = str(trade.get("symbol", "")).strip().upper().replace(".", "-")
    shares = _number(trade.get("shares"), "Trade shares")
    if (
        action not in {"BUY", "SELL"}
        or shares > MAX_SHARES
        or not re.fullmatch(r"[A-Z][A-Z0-9-]{0,14}", symbol)
    ):
        raise ValueError(
            "Choose BUY or SELL, a valid stock, and shares up to 1,000,000,000."
        )
    if action == "BUY" and shares > 1000:
        raise ValueError("BUY simulations are limited to 1,000 shares per stock.")
    old = next((row for row in holdings if row["symbol"] == symbol), None)
    if action == "SELL" and (old is None or shares > old["shares"]):
        available = old["shares"] if old else 0
        raise ValueError(
            f"You cannot simulate selling more shares than you hold. Available: {available:g} {symbol}; requested: {shares:g}."
        )
    date, prices, names = _quotes(
        sorted({symbol, *(row["symbol"] for row in holdings)}), directory, loader
    )
    before = _value(holdings, date, prices, names)
    after = [dict(row) for row in holdings if row["symbol"] != symbol]
    realized = None
    if action == "SELL":
        realized = shares * (prices[symbol] - old["avgPrice"])
        remaining = old["shares"] - shares
        if remaining > 0:
            after.append({**old, "shares": remaining})
    else:
        old = old or {"shares": 0, "avgPrice": 0}
        combined = old["shares"] + shares
        if combined > MAX_SHARES or len(after) >= MAX_HOLDINGS:
            raise ValueError(
                "This simulated purchase exceeds the holdings or share limit."
            )
        after.append(
            {
                "symbol": symbol,
                "shares": combined,
                "avgPrice": (old["shares"] * old["avgPrice"] + shares * prices[symbol])
                / combined,
            }
        )
    result = {
        "before": before,
        "after": _value(after, date, prices, names),
        "trade": {
            "action": action,
            "symbol": symbol,
            "shares": shares,
            "price": prices[symbol],
            "priceDate": date,
            "tradeValue": shares * prices[symbol],
            "cashFlow": shares * prices[symbol] * (1 if action == "SELL" else -1),
            "realizedProfitLoss": realized,
        },
    }
    from .portfolio_decision import assess_trade

    result["assessment"] = assess_trade(
        result["before"], result["after"], result["trade"]
    )
    return result


def simulate_batch(body, directory, loader=stored_closes):
    """Value one hypothetical basket at a common close, with no persistent changes."""
    holdings = normalize_holdings(body.get("holdings"))
    rows = body.get("trades")
    if not isinstance(rows, list) or not 1 <= len(rows) <= MAX_HOLDINGS:
        raise ValueError("Choose between 1 and 100 portfolio trades.")
    owned = {row["symbol"]: row["shares"] for row in holdings}
    seen, trades = set(), []
    for index, row in enumerate(rows, 1):
        if not isinstance(row, dict):
            raise ValueError(
                f"Trade {index}: choose a portfolio stock, BUY or SELL, and shares."
            )
        symbol = str(row.get("symbol", "")).strip().upper().replace(".", "-")
        action = str(row.get("action", "")).upper()
        shares = _number(row.get("shares"), f"Trade {index} shares")
        if (
            action not in {"BUY", "SELL"}
            or (action == "SELL" and symbol not in owned)
            or (
                action == "BUY" and symbol not in {item["ticker"] for item in directory}
            )
        ):
            raise ValueError(
                f"Trade {index}: BUY requires a listed S&P 500 stock; SELL requires a stock from your portfolio."
            )
        if symbol in seen:
            raise ValueError(
                f"{symbol} is already selected. Use one trade row per portfolio stock."
            )
        limit = 1000 if action == "BUY" else owned[symbol]
        if shares > limit:
            raise ValueError(
                f"Trade {index}: the {action} simulation limit is {limit:g} {symbol} shares."
            )
        seen.add(symbol)
        trades.append({"action": action, "symbol": symbol, "shares": shares})
    series = {}

    def cached_loader(symbol):
        if symbol not in series:
            series[symbol] = loader(symbol)
        return series[symbol]

    date, prices, names = _quotes(
        sorted(set(owned) | {trade["symbol"] for trade in trades}),
        directory,
        cached_loader,
    )
    before = _value(holdings, date, prices, names)
    working, results = holdings, []
    for trade in trades:
        # All rows share the same price date. Reuse quotes instead of fetching
        # prices separately or allowing different dates across the basket.

        result = simulate(
            {"holdings": working, "trade": trade},
            directory,
            lambda symbol: {date: prices[symbol]},
        )
        results.append({**result["trade"], "assessment": result["assessment"]})
        working = [
            {
                "symbol": row["symbol"],
                "shares": row["shares"],
                "avgPrice": row["avgPrice"],
            }
            for row in result["after"]["holdings"]
        ]
    after = _value(working, date, prices, names)
    _add_price_history(after, body["holdings"], series)
    return {
        "before": before,
        "after": after,
        "trades": results,
        "summary": {
            "tradeCount": len(results),
            "totalBuyValue": sum(
                row["tradeValue"] for row in results if row["action"] == "BUY"
            ),
            "totalSellValue": sum(
                row["tradeValue"] for row in results if row["action"] == "SELL"
            ),
            "netCashFlow": sum(row["cashFlow"] for row in results),
            "realizedProfitLoss": sum(
                row["realizedProfitLoss"] or 0 for row in results
            ),
        },
        "note": "Rows run in the listed order at one common saved close. Each decision review describes its step in that sequence. Cash, fees and taxes are excluded from stock weights. Your entered holdings stay unchanged.",
    }
