"""Resumable research-only all-stock/all-model horizon backtests."""
import argparse
import hashlib
import json
import logging
from uuid import uuid4

import pandas as pd
from threadpoolctl import threadpool_limits

from .backtest import _walk_forward_metrics, FINAL_HOLDOUT_SESSIONS
from .cloud_data import read_csv, exclusive_cloud_operation
from .data import _drop_incomplete_session, _ticker_file, get_sp500_tickers, _normalize_ticker
from .features import build_features, _load_market_data
from .horizons import TARGET_HORIZONS, target_date_column
from .history import START_DATE
from .models import MODEL_TYPES
from .paths import BACKTEST_DIR
from .prediction_store import load_environment
from .search_prices import latest_completed_session, refresh_search_prices
from .sessions import utc_now

ROOT = BACKTEST_DIR / "horizon_batches"
TARGETS = tuple(target for target, days in TARGET_HORIZONS.items() if days >= 15)
METHOD = "all_stocks_horizon_development_v1"


def _write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, indent=2, allow_nan=False))


def read_status(include_results=False):
    load_environment()
    latest = ROOT / "latest.json"
    if not latest.exists():
        return {"batch": None}
    run = json.loads(latest.read_text())["runId"]
    folder = ROOT / run
    config = json.loads((folder / "config.json").read_text())
    status = json.loads((folder / "status.json").read_text())
    result = {"batch": status, "config": {key: config[key] for key in ("asOf", "historyStart", "models", "targets", "notes", "tickers")}}
    if include_results:
        path = folder / "results.csv"
        result["csv"] = path.read_text() if path.exists() else ""
    return result


def initialize(tickers=None):
    load_environment()
    universe = sorted(set(get_sp500_tickers()))
    if not 400 <= len(universe) <= 600:
        raise ValueError("Current S&P 500 universe could not be verified")
    if tickers is not None:
        selected = sorted({_normalize_ticker(ticker) for ticker in tickers})
        if not selected or any(ticker not in universe for ticker in selected):
            raise ValueError("Select current S&P 500 stock tickers")
        universe = selected
    expected = latest_completed_session(utc_now())
    available_market = _load_market_data()
    if available_market.empty:
        raise ValueError("No market history is available to freeze the backtest cutoff")
    available = min(expected, available_market.index.max())
    run = utc_now().strftime("%Y%m%dT%H%M%SZ") + "_" + uuid4().hex[:8]
    config = {"runId": run, "method": METHOD, "createdAt": utc_now().isoformat(), "asOf": available.date().isoformat(), "expectedSession": expected.date().isoformat(),
              "historyStart": START_DATE, "tickers": universe, "models": list(MODEL_TYPES), "targets": list(TARGETS),
              "total": len(universe) * len(MODEL_TYPES) * len(TARGETS), "transactionCostBpsPerSide": 10,
              "notes": ["Current constituents only; survivorship bias remains. This is not a historical-constituent investment simulation.",
                        "The cutoff is the latest stored market session, capped at the latest completed exchange session. A provider delay is not filled with invented prices.",
                        "Price/market features only, consistently across all stocks and models; financial/news coverage does not alter the comparison.",
                        "All five horizons share the same development signal dates and folds within each stock. Dates can differ between stocks.",
                        "Latest 252 observed price sessions are reserved from development. Development labels for the longest horizon must end before that boundary.",
                        "Five chronological folds, horizon-sized purging, nested tuning and 10bp per side costs. Returns are next open to selected-horizon close.",
                        "Directional accuracy uses overlapping daily forecasts; trade counts use non-overlapping entries. Long-horizon independent samples can be very small.",
                        "No live model is published or replaced. Final holdout is not revealed, evaluated or used to select a winner."]}
    _write(ROOT / run / "config.json", config)
    _write(ROOT / run / "status.json", {"runId": run, "state": "queued", "completed": 0, "total": config["total"], "updatedAt": utc_now().isoformat()})
    _write(ROOT / "latest.json", {"runId": run})
    return config


def narrow_batch(source_run, tickers, reuse=True):
    """Preserve the original data cutoff/method and reuse completed research."""
    load_environment()
    if not re_full_run_id(source_run):
        raise ValueError("Invalid source batch identifier")
    original = json.loads((ROOT / source_run / "config.json").read_text())
    selected = sorted({_normalize_ticker(ticker) for ticker in tickers})
    if not selected or not set(selected).issubset(original["tickers"]) or original.get("method") != METHOD:
        raise ValueError("Selected stocks must belong to the source batch")
    run = utc_now().strftime("%Y%m%dT%H%M%SZ") + "_" + uuid4().hex[:8]
    config = {**original, "runId": run, "createdAt": utc_now().isoformat(), "tickers": selected, "sourceRunId": source_run,
              "total": len(selected) * len(original["models"]) * len(original["targets"])}
    if not reuse:
        config["recomputeForDrawdown"] = True
        config["notes"] = original.get("notes", []) + ["Recomputed with the current stored adjusted-price revision to generate matching daily drawdowns. Earlier results remain in the source batch."]
    folder = ROOT / run
    _write(folder / "config.json", config)
    rows = []
    for ticker in selected:
        path = ROOT / source_run / "stocks" / f"{ticker}.json"
        if reuse and path.exists():
            stock = json.loads(path.read_text())
            stock["results"] = [row for row in stock["results"] if row["model"] in config["models"] and row["target"] in config["targets"]]
            stock["reusedFromRun"] = source_run
            _write(folder / "stocks" / f"{ticker}.json", stock)
            rows.extend(stock["results"])
    if rows:
        (folder / "results.csv").write_text(pd.DataFrame([{key: value for key, value in row.items() if key != "validationFolds"} for row in rows]).to_csv(index=False))
    status = {"runId": run, "state": "complete" if len(rows) == config["total"] else "queued", "completed": len(rows), "total": config["total"],
              "successful": sum(row["status"] == "ok" for row in rows), "skipped": sum(row["status"] == "skipped" for row in rows),
              "failed": sum(row["status"] == "failed" for row in rows), "reusedFromRun": source_run, "updatedAt": utc_now().isoformat()}
    _write(folder / "status.json", status)
    _write(ROOT / "latest.json", {"runId": run})
    return status


def re_full_run_id(value):
    return isinstance(value, str) and bool(value) and all(char.isalnum() or char == "_" for char in value)


def prepare_features(ticker, as_of, market):
    path = _ticker_file(ticker)
    prices = _drop_incomplete_session(read_csv(path, parse_dates=["Date"], index_col="Date")) if path.exists() else pd.DataFrame()
    if prices.empty or prices.index.max() < pd.Timestamp(as_of):
        _, prices = refresh_search_prices(ticker, include_market_inputs=False, return_prices=True)
    prices = prices.loc[START_DATE:as_of]
    if prices.empty or prices.index[-1] != pd.Timestamp(as_of):
        raise ValueError("Stock prices do not reach the frozen completed-session cutoff")
    features = build_features(prices, market)
    common = features.attrs.get("input_as_of", features.index.max())
    features = features.loc[features.index <= common]
    if len(features) <= FINAL_HOLDOUT_SESSIONS + 2 * 252 + 200:
        raise ValueError("Insufficient shared history for all five periods with an untouched holdout")
    holdout_start = features.index[-FINAL_HOLDOUT_SESSIONS]
    # A common signal cohort prevents apparent horizon differences from being
    # caused merely by testing on different calendar periods.
    development = features.loc[features[target_date_column("open_to_close_252d")] < holdout_start].copy()
    if len(development) < 800:
        raise ValueError("Insufficient development history after the 252-session label boundary")
    fingerprint = hashlib.sha256(pd.util.hash_pandas_object(features, index=True).values.tobytes()).hexdigest()
    return development, {"inputAsOf": pd.Timestamp(common).date().isoformat(), "holdoutStarts": holdout_start.date().isoformat(),
                         "developmentFrom": development.index[0].date().isoformat(), "developmentThrough": development.index[-1].date().isoformat(),
                         "dataFingerprint": fingerprint}


def compact_result(ticker, model, target, report, metadata):
    baseline = report["zero_return_baseline_mean_absolute_return_error"]
    error = report["mean_absolute_return_error"]
    trade = report["trading"]
    folds = report["validation_folds"]
    return {"ticker": ticker, "model": model, "target": target, "sessions": TARGET_HORIZONS[target], "status": "ok", **metadata,
            "directionalAccuracy": report["directional_accuracy"], "returnMAE": error, "baselineMAE": baseline,
            "baselineImprovement": 1 - error / baseline if baseline else None, "forecastsTested": report["validation_rows"],
            "trades": trade["trades"], "wins": trade["wins"], "losses": trade["losses"], "winRate": trade["win_rate"],
            "netReturn": trade["cumulative_return"], "folds": len(folds), "purgeSessions": report["purge_gap_sessions"],
            "testFrom": folds[0]["validation_start"], "testThrough": folds[-1]["validation_end"],
            "independentSampleWarning": "Fewer than 30 non-overlapping trades" if trade["trades"] < 30 else None}


def run_batch(run_id, max_new_tasks=None):
    load_environment()
    if not isinstance(run_id, str) or not all(char.isalnum() or char == "_" for char in run_id):
        raise ValueError("Invalid batch identifier")
    folder = ROOT / run_id
    config = json.loads((folder / "config.json").read_text())
    if config.get("method") != METHOD or config.get("historyStart") != START_DATE:
        raise ValueError("Batch configuration is incompatible with this worker")
    # Separate, low-priority process; one numerical thread avoids monopolizing
    # the dashboard's CPU. A renewable cloud lease prevents duplicate workers.
    with exclusive_cloud_operation(f"horizon-backtest:{run_id}"), threadpool_limits(limits=1):
        status = {"runId": run_id, "state": "running", "completed": 0, "successful": 0, "skipped": 0, "failed": 0, "total": config["total"]}
        def progress():
            status["updatedAt"] = utc_now().isoformat()
            _write(folder / "status.json", status)
        progress()
        market = _load_market_data()
        if market.empty or market.index.max() < pd.Timestamp(config["asOf"]):
            refresh_search_prices("SPY", include_market_inputs=True)
            market = _load_market_data()
        market = market.loc[:config["asOf"]]
        rows = []
        new_tasks = 0
        for ticker in config["tickers"]:
            stock_path = folder / "stocks" / f"{ticker}.json"
            stock = json.loads(stock_path.read_text()) if stock_path.exists() else {"ticker": ticker, "results": []}
            existing = {(row["model"], row["target"]): row for row in stock["results"]}
            tasks = [(model, target) for target in config["targets"] for model in config["models"]]
            metadata, features, unavailable = {}, None, None
            if any(task not in existing for task in tasks):
                status["current"] = {"ticker": ticker, "stage": "prepare history"}
                progress()
                try:
                    features, metadata = prepare_features(ticker, config["asOf"], market)
                    prior_fingerprints = {row.get("dataFingerprint") for row in existing.values() if row.get("status") == "ok"}
                    if prior_fingerprints and prior_fingerprints != {metadata["dataFingerprint"]}:
                        raise ValueError("History changed since earlier completed tests for this stock; start a new batch rather than mix revised inputs")
                except Exception as error:
                    unavailable = type(error).__name__
                    if isinstance(error, ValueError):
                        unavailable = str(error)
            for model, target in tasks:
                status["current"] = {"ticker": ticker, "model": model, "target": target, "stage": "backtest"}
                if (model, target) in existing:
                    row = existing[model, target]
                else:
                    progress()
                    if unavailable:
                        row = {"ticker": ticker, "model": model, "target": target, "status": "skipped", "reason": unavailable}
                    else:
                        try:
                            report = _walk_forward_metrics(features, model_type=model, target_key=target, entry_threshold=0., transaction_cost_bps=10.)
                            row = compact_result(ticker, model, target, report, metadata)
                            row["validationFolds"] = report["validation_folds"]
                        except Exception as error:
                            logging.exception("Backtest failed for %s %s %s", ticker, model, target)
                            row = {"ticker": ticker, "model": model, "target": target, "status": "failed", "reason": type(error).__name__}
                    stock["results"].append(row)
                    _write(stock_path, stock)
                    new_tasks += 1
                rows.append(row)
                status["completed"] += 1
                status[{"ok": "successful", "skipped": "skipped", "failed": "failed"}[row["status"]]] += 1
                progress()
                print(json.dumps({**status["current"], "completed": status["completed"], "total": status["total"], "status": row["status"]}), flush=True)
                if max_new_tasks is not None and new_tasks >= max_new_tasks:
                    output = pd.DataFrame([{key: value for key, value in row.items() if key != "validationFolds"} for row in rows]).to_csv(index=False)
                    (folder / "results.csv").write_text(output)
                    status["state"] = "checkpointed"
                    progress()
                    return status
            # A compact CSV remains reviewable while the rest is still running.
            output = pd.DataFrame([{key: value for key, value in row.items() if key != "validationFolds"} for row in rows]).to_csv(index=False)
            (folder / "results.csv").write_text(output)
        status["state"] = "complete"
        status.pop("current", None)
        progress()
        return status


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--initialize", action="store_true")
    parser.add_argument("--run-id")
    parser.add_argument("--max-new-tasks", type=int)
    parser.add_argument("--tickers", nargs="+")
    parser.add_argument("--from-run")
    args = parser.parse_args()
    if args.from_run:
        if not args.tickers:
            parser.error("--from-run requires --tickers")
        print(json.dumps(narrow_batch(args.from_run, args.tickers)))
    elif args.initialize:
        config = initialize(args.tickers)
        print(json.dumps({key: config[key] for key in ("runId", "asOf", "total", "models", "targets")}))
    elif args.run_id:
        try:
            print(json.dumps(run_batch(args.run_id, args.max_new_tasks)))
        except Exception as error:
            logging.exception("Batch worker stopped")
            status_path = ROOT / args.run_id / "status.json"
            if status_path.exists():
                status = json.loads(status_path.read_text())
                status.update(state="interrupted", error=type(error).__name__, updatedAt=utc_now().isoformat())
                _write(status_path, status)
            raise SystemExit(1)
    else:
        parser.error("Choose --initialize or --run-id")


if __name__ == "__main__":
    main()
