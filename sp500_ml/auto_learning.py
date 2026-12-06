"""Weekly background learning with prospective, non-overlapping promotion gates.

Run alongside the local dashboard, or as a persistent worker for cloud hosting.
Private saved predictions are never read or rewritten by this process.
"""

from __future__ import annotations

import argparse
import hashlib
from io import BytesIO
import json
import logging
import time
from uuid import uuid4

import joblib
import numpy as np
import pandas as pd
from sklearn.base import clone
from sklearn.model_selection import GridSearchCV, TimeSeriesSplit
from threadpoolctl import threadpool_limits

from .horizons import horizon, target_date_column, target_close_column, purge_sessions
from .artifacts import activate_generation, exclusive_file, publish_generation
from .backtest import _trade_metrics
from .cloud_data import read_csv
from .history import START_DATE
from .data import _drop_incomplete_session, _normalize_ticker, _ticker_file
from .features import _available_features, _load_market_data, build_features
from .fundamentals import _load_training_fundamentals
from .models import (
    MODEL_TARGET_COLUMNS,
    MODEL_TARGETS,
    _artifact_prefix,
    _model_artifact_paths,
    _new_model,
)
from .paths import MODEL_DIR
from .search_prices import refresh_search_prices
from .sessions import utc_now

log = logging.getLogger(__name__)
MODELS = ("ridge", "hist_gradient_boosting")
MIN_OUTCOMES = 60
MIN_TRAINING_ROWS = 252
WEEK = pd.Timedelta(days=7)
POLICY = "prospective_gate_v1"


def _json(path):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else None


def _audit_path(prefix):
    return MODEL_DIR / f"{prefix}_learning.json"


def _write_audit(prefix, report):
    # Append-only history first, then a compact latest-state pointer.

    path = MODEL_DIR / ".learning" / prefix / f"{uuid4().hex}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(report, indent=2, allow_nan=False), encoding="utf-8")
    _audit_path(prefix).write_text(
        json.dumps(report, indent=2, allow_nan=False), encoding="utf-8"
    )
    return report


def discover_models():
    """Only existing root artifacts; never train every stock on a search request."""
    names = {
        path.name
        for pattern in ("*_manifest.json", "*_next_close.joblib")
        for path in MODEL_DIR.glob(pattern)
    }
    discovered = set()
    for name in names:
        stem = name.removesuffix("_manifest.json").removesuffix("_next_close.joblib")
        for model in MODELS:
            for target in MODEL_TARGETS:
                suffix = f"_{model}_{target}" if model == "ridge" else f"_{target}"
                if stem.endswith(suffix):
                    ticker = stem[: -len(suffix)]
                    try:
                        if _normalize_ticker(ticker) == ticker:
                            discovered.add((ticker, model, target))
                    except ValueError:
                        pass
    return sorted(discovered)


def unseen_outcomes(features, bundle, target_key, previous_end=None):
    """Use signals after actual model deployment, with fully completed labels."""
    trained = pd.Timestamp(bundle.get("trained_at_utc"))
    if pd.isna(trained) or trained.tzinfo is None or trained > utc_now():
        raise ValueError(
            "Verified training timestamp is required for automatic learning"
        )
    cutoff = trained.tz_convert("America/New_York").tz_localize(None).normalize()
    if previous_end:
        cutoff = max(cutoff, pd.Timestamp(previous_end))
    trained_through = pd.Timestamp(bundle.get("trained_through"))
    if (
        pd.isna(trained_through)
        or trained_through.tzinfo is not None
        or trained_through > cutoff
    ):
        raise ValueError("Invalid model training provenance")
    target = MODEL_TARGET_COLUMNS[target_key]
    end = target_date_column(target_key)
    common = features.attrs.get("input_as_of", features.index.max())
    eligible = features.loc[
        (features.index > cutoff) & features[end].notna() & (features[end] <= common)
    ].dropna(subset=[target])
    selected, last_exit = [], None
    for signal, row in eligible.sort_index().iterrows():
        if last_exit is None or row["next_date"] > last_exit:
            selected.append(signal)
            last_exit = row[end]
    return eligible.loc[selected].iloc[:MIN_OUTCOMES]


def _candidate(training, target_key, model_type):
    """Choose settings and history length entirely before the promotion window."""
    target = MODEL_TARGET_COLUMNS[target_key]
    end = target_date_column(target_key)
    validation = training.tail(63)
    tuning = training.loc[training[end] < validation.index.min()]
    if len(tuning) < MIN_TRAINING_ROWS:
        raise ValueError("Not enough earlier data for candidate tuning")
    columns = _available_features(tuning)
    grid = (
        {"ridge__alpha": [0.1, 1.0, 10.0, 100.0]}
        if model_type == "ridge"
        else {
            "max_iter": [150, 300],
            "max_leaf_nodes": [7, 15],
            "learning_rate": [0.05, 0.1],
            "l2_regularization": [1.0, 5.0],
        }
    )
    best = None
    for window in sorted({min(252, len(tuning)), min(756, len(tuning)), len(tuning)}):
        if window < 3 * purge_sessions(target_key) + 100:
            continue
        sample = tuning.tail(window)
        search = GridSearchCV(
            _new_model(model_type),
            grid,
            scoring="neg_mean_absolute_error",
            cv=TimeSeriesSplit(n_splits=2, gap=purge_sessions(target_key)),
            n_jobs=1,
            error_score="raise",
        )
        search.fit(sample[columns], sample[target])
        predicted = search.predict(validation[columns])
        error = float(np.mean(np.abs(predicted - validation[target].to_numpy())))
        if not np.isfinite(error):
            raise ValueError("Candidate produced invalid validation predictions")
        # Treat the full history option as expanding after promotion.

        selected_window = None if window == len(tuning) else window
        if best is None or error < best[0]:
            best = (
                error,
                clone(search.best_estimator_),
                selected_window,
                search.best_params_,
            )
    if best is None:
        raise ValueError("Not enough history for horizon-purged candidate tuning")
    _, model, window, params = best
    sample = training if window is None else training.tail(window)
    model.fit(sample[columns], sample[target])
    return model, columns, window, params


def promotion_gate(actual, incumbent, candidate, *, block_size=5):
    """Require material, consistent improvement, including a paired block check."""
    actual, incumbent, candidate = [
        np.asarray(values, dtype=float) for values in (actual, incumbent, candidate)
    ]
    if any(values.ndim != 1 for values in (actual, incumbent, candidate)) or not (
        len(actual) == len(incumbent) == len(candidate)
    ):
        raise ValueError("Mismatched evaluation predictions")
    if len(actual) < MIN_OUTCOMES or not all(
        np.isfinite(values).all() for values in (actual, incumbent, candidate)
    ):
        raise ValueError("Promotion requires sixty finite, completed outcomes")
    old_error, new_error = np.abs(actual - incumbent), np.abs(actual - candidate)
    old_mae, new_mae = float(old_error.mean()), float(new_error.mean())
    old_direction = float(np.mean(np.sign(actual) == np.sign(incumbent)))
    new_direction = float(np.mean(np.sign(actual) == np.sign(candidate)))
    blocks = np.array_split(old_error - new_error, max(1, len(actual) // block_size))
    block_means = np.array([part.mean() for part in blocks])
    rng = np.random.default_rng(42)
    bootstrap = rng.choice(
        block_means, size=(2000, len(block_means)), replace=True
    ).mean(axis=1)
    lower = float(np.quantile(bootstrap, 0.025))
    folds = [
        {
            "incumbent_mae": float(old_error[part].mean()),
            "candidate_mae": float(new_error[part].mean()),
        }
        for part in np.array_split(np.arange(len(actual)), 3)
    ]
    wins = sum(fold["candidate_mae"] < fold["incumbent_mae"] for fold in folds)
    baseline = float(np.abs(actual).mean())
    passed = (
        old_mae > 0
        and new_mae <= old_mae * 0.98
        and new_mae < baseline
        and new_direction >= max(0.5, old_direction)
        and wins >= 2
        and lower > 0
    )
    return {
        "passed": bool(passed),
        "outcomes": len(actual),
        "incumbent_mae": old_mae,
        "candidate_mae": new_mae,
        "baseline_mae": baseline,
        "incumbent_directional_accuracy": old_direction,
        "candidate_directional_accuracy": new_direction,
        "paired_block_improvement_lower_95": lower,
        "folds": folds,
        "note": "Experimental promotion check; not a guarantee of future accuracy or profit.",
    }


def evaluate_model(ticker, model_type, target_key, *, force=False):
    if model_type not in MODELS or target_key not in MODEL_TARGETS:
        raise ValueError("Automatic learning supports Ridge and Gradient Boosting only")
    ticker = _normalize_ticker(ticker)
    prefix = _artifact_prefix(ticker, model_type, target_key)
    with exclusive_file(MODEL_DIR / f".{prefix}.learning.lock"), threadpool_limits(
        limits=1
    ):
        previous = _json(_audit_path(prefix)) or {}
        now = utc_now()
        checked = previous.get("checked_at")
        cooldown = pd.Timedelta(hours=1) if previous.get("status") == "error" else WEEK
        if not force and checked and now - pd.Timestamp(checked) < cooldown:
            return {**previous, "due": False}
        report = {
            "policy": POLICY,
            "ticker": ticker,
            "model_type": model_type,
            "target_key": target_key,
            "checked_at": now.isoformat(),
            "next_check_at": (now + WEEK).isoformat(),
            "status": "checking",
            "consumed_through": previous.get("consumed_through"),
            "last_promotion": previous.get("last_promotion"),
        }
        try:
            return _evaluate(prefix, ticker, model_type, target_key, report)
        except Exception as error:
            log.exception("Automatic learning failed for %s", prefix)
            report.update(
                status="error",
                reason=type(error).__name__,
                next_check_at=(now + pd.Timedelta(hours=1)).isoformat(),
            )
            return _write_audit(prefix, report)


def _evaluate(prefix, ticker, model_type, target_key, report):
    model_path, metrics_path, trades_path = _model_artifact_paths(
        ticker, model_type, target_key
    )
    model_bytes = model_path.read_bytes()
    digest = hashlib.sha256(model_bytes).hexdigest()
    bundle = joblib.load(BytesIO(model_bytes))
    if bundle.get("history_start") != START_DATE:
        raise ValueError(
            "Model requires initial retraining under the 2015-onward history policy"
        )
    if (bundle.get("ticker"), bundle.get("model_type"), bundle.get("target_key")) != (
        ticker,
        model_type,
        target_key,
    ):
        raise ValueError("Incumbent model identity mismatch")
    report["incumbent_sha256"] = digest
    refresh_search_prices(ticker)
    prices = _drop_incomplete_session(
        read_csv(
            _ticker_file(ticker), parse_dates=["Date"], index_col="Date"
        ).sort_index()
    )
    fundamentals, warning = _load_training_fundamentals(ticker, prices.index)
    features = build_features(prices, _load_market_data(), fundamentals)
    report["fundamentals_warning"] = warning
    evaluation = unseen_outcomes(
        features, bundle, target_key, report.get("consumed_through")
    )
    report["available_outcomes"] = len(evaluation)
    if len(evaluation) < MIN_OUTCOMES:
        report.update(
            status="waiting",
            reason="Need 60 new non-overlapping completed outcomes after model training",
        )
        return _write_audit(prefix, report)
    target = MODEL_TARGET_COLUMNS[target_key]
    end = target_date_column(target_key)
    training = features.loc[features[end] < evaluation.index.min()].dropna(
        subset=[target]
    )
    candidate, columns, window, params = _candidate(training, target_key, model_type)
    incumbent_predictions = bundle["model"].predict(evaluation[bundle["features"]])
    candidate_predictions = candidate.predict(evaluation[columns])
    gate = promotion_gate(
        evaluation[target],
        incumbent_predictions,
        candidate_predictions,
        block_size=5 if target_key == "open_to_close" else 1,
    )
    for fold, part in zip(gate["folds"], np.array_split(np.arange(len(evaluation)), 3)):
        fold.update(
            validation_start=evaluation.index[part[0]].date().isoformat(),
            validation_end=evaluation.index[part[-1]].date().isoformat(),
            training_target_end=training[end].max().date().isoformat(),
        )
    report.update(
        gate=gate,
        evaluation_start=evaluation.index.min().date().isoformat(),
        evaluation_end=evaluation[end].max().date().isoformat(),
        consumed_through=evaluation[end].max().date().isoformat(),
        candidate_params=params,
        history_rows=window,
    )
    if not gate["passed"]:
        report.update(
            status="retained",
            reason="Candidate did not pass every promotion requirement",
        )
        return _write_audit(prefix, report)
    # Refit only after the gate. Completed evaluation data may now become training data.

    labeled = features.loc[
        features[end] <= features.attrs.get("input_as_of", features.index.max())
    ].dropna(subset=[target])
    final_training = labeled if window is None else labeled.tail(window)
    candidate = clone(candidate).fit(final_training[columns], final_training[target])
    old_metrics = _json(metrics_path) or {}
    old_holdout = _json(model_path.with_name(f"{prefix}_holdout.json")) or {
        "status": "unavailable"
    }
    old_trades = read_csv(trades_path)
    # Archive even legacy incumbents, so rollback never depends on overwritten root files.

    backup = publish_generation(
        MODEL_DIR,
        prefix,
        bundle,
        old_metrics,
        old_holdout,
        old_trades,
        activate=False,
        expected_model_sha256=digest,
    )
    report["previous_run_id"] = backup[0].parent.name
    threshold = float(bundle.get("entry_threshold", 0))
    cost = float(bundle.get("transaction_cost_bps_per_side", 10))
    metrics = {
        "ticker": ticker,
        "model_type": model_type,
        "target_key": target_key,
        "target": MODEL_TARGETS[target_key],
        "fundamentals_included": fundamentals is not None,
        "fundamentals_warning": warning,
        "final_model_best_params": params,
        "auto_learning": report,
        "evaluation_note": "Prospective comparison used for promotion; not an untouched final holdout.",
        "development_walk_forward": {
            "model_type": model_type,
            "target_key": target_key,
            "validation_rows": len(evaluation),
            "validation_folds": gate["folds"],
            "mean_absolute_return_error": gate["candidate_mae"],
            "zero_return_baseline_mean_absolute_return_error": gate["baseline_mae"],
            "directional_accuracy": gate["candidate_directional_accuracy"],
            "trading": _trade_metrics(
                candidate_predictions, evaluation, threshold, cost, target_key
            ),
        },
    }
    new_bundle = {
        "model": candidate,
        "features": columns,
        "ticker": ticker,
        "model_type": model_type,
        "target_key": target_key,
        "target": MODEL_TARGETS[target_key],
        "best_params": params,
        "trained_at_utc": utc_now().isoformat(),
        "trained_through": labeled.index.max().date().isoformat(),
        "training_rows": len(final_training),
        "history_start": START_DATE,
        "entry_threshold": threshold,
        "transaction_cost_bps_per_side": cost,
        "auto_learning_policy": POLICY,
        "ridge_alpha": params.get("ridge__alpha"),
    }
    # No retrospective final-holdout claim for a model chosen using the promotion data.

    holdout = {
        "status": "not_evaluated",
        "note": "Await new completed sessions for this version.",
    }
    paths = publish_generation(
        MODEL_DIR,
        prefix,
        new_bundle,
        metrics,
        holdout,
        pd.DataFrame(columns=["date", "return"]),
        expected_model_sha256=digest,
    )
    report.update(
        status="promoted",
        reason="Passed prospective comparison",
        promoted_run_id=paths[0].parent.name,
        promoted_sha256=hashlib.sha256(paths[0].read_bytes()).hexdigest(),
    )
    report["last_promotion"] = {
        key: report[key]
        for key in ("previous_run_id", "promoted_run_id", "promoted_sha256")
    }
    return _write_audit(prefix, report)


def rollback_model(ticker, model_type, target_key):
    prefix = _artifact_prefix(_normalize_ticker(ticker), model_type, target_key)
    with exclusive_file(MODEL_DIR / f".{prefix}.learning.lock"):
        report = _json(_audit_path(prefix)) or {}
        promotion = report.get("last_promotion")
        if not promotion:
            raise ValueError("No latest automatic promotion is available to roll back")
        activate_generation(
            MODEL_DIR,
            prefix,
            promotion["previous_run_id"],
            expected_model_sha256=promotion["promoted_sha256"],
        )
        report.update(
            status="rolled_back",
            checked_at=utc_now().isoformat(),
            reason="Restored previous verified model",
        )
        report["last_promotion"] = None
        return _write_audit(prefix, report)


def run_once(*, limit=None, force=False):
    models = discover_models()
    if limit is not None:
        models = models[:limit]
    reports = []
    for ticker, model, target in models:
        try:
            reports.append(evaluate_model(ticker, model, target, force=force))
        except Exception:
            log.exception(
                "Could not acquire or inspect learning state for %s %s %s",
                ticker,
                model,
                target,
            )
    return reports


def worker():
    # Separate process: background fitting cannot change request thread CPU limits.

    while True:
        try:
            run_once()
        except Exception:
            log.exception("Automatic learning worker failed; retrying in an hour")
        try:
            from .learning_dashboard import run_prepared

            run_prepared()
            from .peer_confirmed_ridge import run_prepared_learning

            run_prepared_learning()
        except Exception:
            log.exception("Retained hybrid feedback cycle failed; retrying in an hour")
        time.sleep(3600)


def main():
    from .prediction_store import configured, load_environment

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--once", action="store_true")
    parser.add_argument("--limit", type=int)
    parser.add_argument("--ticker")
    parser.add_argument("--model", choices=MODELS)
    parser.add_argument(
        "--target", choices=tuple(MODEL_TARGETS), default="open_to_close"
    )
    parser.add_argument("--rollback", action="store_true")
    args = parser.parse_args()
    load_environment()
    if not configured():
        parser.error("Convex dataset storage must be configured")
    logging.basicConfig(level=logging.INFO)
    if args.rollback:
        if not args.ticker or not args.model:
            parser.error("Rollback requires --ticker and --model")
        print(
            json.dumps(rollback_model(args.ticker, args.model, args.target), indent=2)
        )
    elif args.ticker:
        if not args.model:
            parser.error("A stock check requires --model")
        print(
            json.dumps(evaluate_model(args.ticker, args.model, args.target), indent=2)
        )
    elif args.once:
        print(json.dumps(run_once(limit=args.limit), indent=2))
    else:
        worker()


if __name__ == "__main__":
    main()
