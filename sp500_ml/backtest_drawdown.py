"""Daily marked-to-market backtest drawdowns, separate from stock drawdowns."""
import argparse
import json
import math

import exchange_calendars as xcals
import numpy as np
import pandas as pd
from threadpoolctl import threadpool_limits

from .backtest import _walk_forward_metrics
from .cloud_data import exclusive_cloud_operation, read_csv
from .data import _ticker_file
from .features import _load_market_data
from .horizon_backtest import ROOT, _write, prepare_features, re_full_run_id, compact_result
from .prediction_store import load_environment
from .sessions import utc_now


def daily_drawdown(prices, trades, cost_bps=10.):
    """Full-capital long/cash strategy, with the backtest's flat-base costs."""
    if trades.empty:
        raise ValueError("No out-of-sample holding windows are available")
    trades = trades.sort_values("execution_date")
    start, end = pd.Timestamp(trades.execution_date.min()), pd.Timestamp(trades.exit_date.max())
    calendar = xcals.get_calendar("XNYS", start=f"{start.year - 1}-01-01", end=f"{end.year + 1}-12-31")
    sessions = calendar.sessions_in_range(start, end)
    frame = prices.reindex(sessions)
    close = pd.to_numeric(frame.Close, errors="coerce")
    if not np.isfinite(close).all() or (close <= 0).any():
        raise ValueError("Daily drawdown requires complete positive closes throughout the test window")
    reference_open = float(frame.Open.iloc[0])
    if not math.isfinite(reference_open) or reference_open <= 0:
        raise ValueError("Buy-and-hold entry price is unavailable")
    entries = {}
    last_exit = None
    for _, row in trades.iterrows():
        if not row.enter_long:
            continue
        entry, exit_day = pd.Timestamp(row.execution_date), pd.Timestamp(row.exit_date)
        if last_exit is not None and entry <= last_exit:
            raise ValueError("Overlapping positions cannot be compounded as independent trades")
        opening = float(row.next_open)
        if not math.isfinite(opening) or opening <= 0 or entry > exit_day:
            raise ValueError("Invalid trade entry or exit")
        entries[entry] = (exit_day, opening)
        last_exit = exit_day
    fee = cost_bps / 10000
    cash = peak = reference_peak = 1.
    active = None
    initial = pd.Timestamp(trades.signal_date.min()).date().isoformat()
    points = [{"date": initial, "equity": 1., "drawdown": 0., "referenceEquity": 1., "referenceDrawdown": 0.}]
    for day, price in close.items():
        if day in entries:
            if active is not None:
                raise ValueError("An open position was not closed before the next entry")
            exit_day, opening = entries[day]
            active = (cash, exit_day, opening)
        equity = cash
        if active:
            base, exit_day, opening = active
            equity = base * (float(price) / opening - fee * (2 if day == exit_day else 1))
            if equity <= 0:
                raise ValueError("Portfolio capital was exhausted under the selected cost assumptions")
            if day == exit_day:
                cash, active = equity, None
        reference = float(price) / reference_open - fee * (2 if day == end else 1)
        if reference <= 0:
            raise ValueError("Reference capital was exhausted under cost assumptions")
        peak, reference_peak = max(peak, equity), max(reference_peak, reference)
        points.append({"date": day.date().isoformat(), "equity": equity, "drawdown": equity / peak - 1,
                       "referenceEquity": reference, "referenceDrawdown": reference / reference_peak - 1})
    if active:
        raise ValueError("An exit is missing from the daily history")
    worst = min(points, key=lambda row: row["drawdown"])
    return {"points": points, "maxDrawdown": worst["drawdown"], "worstDate": worst["date"],
            "referenceMaxDrawdown": min(row["referenceDrawdown"] for row in points), "netReturn": points[-1]["equity"] - 1,
            "from": points[0]["date"], "through": points[-1]["date"], "trades": len(entries)}


def read_drawdowns(target):
    load_environment()
    run = json.loads((ROOT / "latest.json").read_text())["runId"]
    folder = ROOT / run
    config = json.loads((folder / "config.json").read_text())
    if target not in config["targets"] or len(config["tickers"]) != 1:
        raise ValueError("Choose a forecast period from a single-stock backtest")
    status_path = folder / "drawdown_status.json"
    status = json.loads(status_path.read_text()) if status_path.exists() else {"state": "not_started", "completed": 0, "total": config["total"]}
    curves = []
    for model in config["models"]:
        path = folder / "drawdowns" / f"{model}_{target}.json"
        if path.exists():
            curves.append(json.loads(path.read_text()))
    return {"runId": run, "ticker": config["tickers"][0], "target": target, "status": status, "curves": curves,
            "note": "Daily closing-price drawdown of the backtested long/cash portfolio, including holding-period losses and 10bp per side costs. Not intraday drawdown. Apple buy-and-hold uses the same dates; cash earns zero. Few independent long-horizon trades limit interpretation."}


def run_drawdowns(run):
    load_environment()
    if not re_full_run_id(run):
        raise ValueError("Invalid batch identifier")
    folder = ROOT / run
    config = json.loads((folder / "config.json").read_text())
    if len(config["tickers"]) != 1:
        raise ValueError("Drawdown generation currently requires a single-stock batch")
    ticker = config["tickers"][0]
    with exclusive_cloud_operation(f"backtest-drawdown:{run}"), threadpool_limits(limits=1):
        features, metadata = prepare_features(ticker, config["asOf"], _load_market_data().loc[:config["asOf"]])
        prices = read_csv(_ticker_file(ticker), parse_dates=["Date"], index_col="Date").loc[:config["asOf"]]
        stock_path = folder / "stocks" / f"{ticker}.json"
        stock = json.loads(stock_path.read_text()) if stock_path.exists() else {"ticker": ticker, "results": []}
        old_rows = {(row["model"], row["target"]): row for row in stock["results"]}
        status = {"state": "running", "completed": 0, "total": config["total"], "successful": 0, "failed": 0}
        def progress():
            status["updatedAt"] = utc_now().isoformat()
            _write(folder / "drawdown_status.json", status)
            if config.get("recomputeForDrawdown"):
                _write(folder / "status.json", {**status, "runId": run, "skipped": 0})
        progress()
        for target in config["targets"]:
            for model in config["models"]:
                path = folder / "drawdowns" / f"{model}_{target}.json"
                status["current"] = {"ticker": ticker, "model": model, "target": target, "stage": "backtest and daily drawdown"}
                progress()
                if path.exists():
                    result = json.loads(path.read_text())
                else:
                    try:
                        old = old_rows.get((model, target))
                        if not config.get("recomputeForDrawdown") and (not old or old.get("status") != "ok" or old.get("dataFingerprint") != metadata["dataFingerprint"]):
                            raise ValueError("Saved backtest inputs changed; no curve was attached to mismatched results")
                        report = _walk_forward_metrics(features, model_type=model, target_key=target, include_trade_log=True)
                        curve = daily_drawdown(prices, report["trade_log"], config["transactionCostBpsPerSide"])
                        if not math.isclose(curve["netReturn"], report["trading"]["cumulative_return"], abs_tol=1e-8):
                            raise ValueError("Daily portfolio did not reconcile to the backtest's net return")
                        if not config.get("recomputeForDrawdown") and not math.isclose(report["mean_absolute_return_error"], old["returnMAE"], rel_tol=1e-7, abs_tol=1e-10):
                            raise ValueError("Recomputed predictions did not match the saved backtest")
                        result = {"model": model, "target": target, "ticker": ticker, "status": "ok", "tradeExitMaxDrawdown": report["trading"]["max_drawdown"], **curve}
                        if config.get("recomputeForDrawdown"):
                            new_row = compact_result(ticker, model, target, report, metadata)
                            new_row["validationFolds"] = report["validation_folds"]
                            if old:
                                stock["results"].remove(old)
                            stock["results"].append(new_row)
                            old = new_row
                            old_rows[model, target] = old
                        old.update(maxDrawdown=curve["maxDrawdown"], tradeExitMaxDrawdown=result["tradeExitMaxDrawdown"], drawdownWorstDate=curve["worstDate"])
                    except Exception as error:
                        result = {"model": model, "target": target, "ticker": ticker, "status": "unavailable", "reason": str(error) if isinstance(error, ValueError) else type(error).__name__}
                        if config.get("recomputeForDrawdown") and (model, target) not in old_rows:
                            failed = {"ticker": ticker, "model": model, "target": target, "status": "failed", "reason": result["reason"]}
                            stock["results"].append(failed)
                            old_rows[model, target] = failed
                    _write(path, result)
                status["completed"] += 1
                status["successful" if result["status"] == "ok" else "failed"] += 1
                _write(folder / "stocks" / f"{ticker}.json", stock)
                (folder / "results.csv").write_text(pd.DataFrame([{key: value for key, value in row.items() if key != "validationFolds"} for row in stock["results"]]).to_csv(index=False))
                progress()
                print(json.dumps({"target": target, "model": model, "status": result["status"], "completed": status["completed"]}), flush=True)
        status["state"] = "complete"
        status.pop("current", None)
        progress()
        return status


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run-id", required=True)
    args = parser.parse_args()
    try:
        print(json.dumps(run_drawdowns(args.run_id)))
    except Exception as error:
        if re_full_run_id(args.run_id):
            load_environment()
            path = ROOT / args.run_id / "drawdown_status.json"
            status = json.loads(path.read_text()) if path.exists() else {"completed": 0, "total": 15}
            status.update(state="interrupted", error=type(error).__name__, updatedAt=utc_now().isoformat())
            _write(path, status)
        raise
