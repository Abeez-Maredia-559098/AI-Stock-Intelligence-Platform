"""Cloud-persisted dashboard adapter for the retained feedback-learning hybrid."""

from io import BytesIO
import hashlib
import json

import joblib
import pandas as pd

from . import hybrid_feedback as feedback

TYPE = "self_learning_catboost"
VERSION = feedback.VERSION
NOTE = (
    "Retained CatBoost/logistic hybrid with prospective error-calibration learning. "
    "A correction requires 20 completed learning sessions and 20 later shadow sessions, "
    "and must improve both directional accuracy and MAE before adoption. "
    "No fresh stock-specific validation result is available."
)


def validate_selection(ticker, target="open_to_close"):
    from .peer_confirmed_ridge import validate_selection as validate

    return validate(ticker, target)


def train(
    ticker, target="open_to_close", entry_threshold=0.0, transaction_cost_bps=10.0
):
    from .regime_forward import _load
    from .paths import MODEL_DIR
    from .models import _artifact_prefix, MODEL_TARGETS
    from .artifacts import publish_generation
    from .history import START_DATE

    ticker = validate_selection(ticker, target)
    symbols = sorted(set(feedback.DEFAULT_TICKERS + [ticker]))
    bundle = feedback.fit_base(_load(symbols), symbols, target=target)
    bundle.update(
        ticker=ticker,
        model_type=TYPE,
        target_key=target,
        target=MODEL_TARGETS[target],
        history_start=START_DATE,
        rule_version=VERSION,
        trained_at_utc=bundle["trained_at"],
        trained_through=bundle["settled_through"],
        entry_threshold=entry_threshold,
        transaction_cost_bps_per_side=transaction_cost_bps,
    )
    metrics = dict(
        ticker=ticker,
        model_type=TYPE,
        target_key=target,
        target=MODEL_TARGETS[target],
        self_learning_version=VERSION,
        evaluation_note=NOTE,
        research_benchmarks=[],
        pool_tickers=symbols,
        training_rows=bundle["training_rows"],
    )
    publish_generation(
        MODEL_DIR,
        _artifact_prefix(ticker, TYPE, target),
        bundle,
        metrics,
        {"available": False, "note": NOTE},
        pd.DataFrame(columns=["signal_date"]),
    )
    print(
        json.dumps(
            {
                "ticker": ticker,
                "model_type": TYPE,
                "training_rows": bundle["training_rows"],
            }
        )
    )


def predict(ticker, target="open_to_close", *, model_path=None):
    from .models import _model_artifact_paths, MODEL_TARGETS, ModelRetrainingRequired
    from .paths import MODEL_DIR
    from .history import START_DATE
    from .regime_forward import _load

    ticker = validate_selection(ticker, target)
    path = model_path or _model_artifact_paths(ticker, TYPE, target)[0]
    if not path.exists():
        raise ModelRetrainingRequired("Prepare Self-learning CatBoost hybrid first.")
    payload = path.read_bytes()
    fingerprint = hashlib.sha256(payload).hexdigest()
    bundle = joblib.load(BytesIO(payload))
    if (
        bundle.get("ticker"),
        bundle.get("model_type"),
        bundle.get("target_key"),
        bundle.get("history_start"),
        bundle.get("version"),
    ) != (ticker, TYPE, target, START_DATE, VERSION):
        raise ModelRetrainingRequired(
            "Retrain Self-learning CatBoost hybrid for this selection."
        )
    frames = dict(zip(bundle["tickers"], _load(bundle["tickers"])))
    if frames[ticker].empty:
        raise ValueError("Refresh saved stock prices before forecasting.")
    latest = frames[ticker].iloc[[-1]]
    signal = latest.index[0]
    if signal < pd.Timestamp(bundle["settled_through"]):
        raise ValueError("Refresh saved inputs through calibration.")
    from .cloud_feedback import apply_feedback

    predicted, state = apply_feedback(ticker, bundle, fingerprint, frames)
    return (
        dict(
            ticker=ticker,
            as_of=str(signal.date()),
            last_close=float(latest.close.iloc[0]),
            predicted_return=predicted,
            target_key=target,
            target=MODEL_TARGETS[target],
            model_trained_at_utc=bundle["trained_at"],
            model_trained_through=bundle["settled_through"],
            self_learning=state,
        ),
        fingerprint,
        path,
    )


def run_prepared():
    """Hourly dashboard worker: update only already prepared hybrid selections."""
    from .paths import MODEL_DIR
    from .peer_confirmed_ridge import refresh_prices
    import logging
    from .models import MODEL_TARGETS

    reports = []
    refreshed = set()
    for target in MODEL_TARGETS:
        suffix = f"_self_learning_catboost_{target}_manifest.json"
        for manifest in MODEL_DIR.glob("*" + suffix):
            if not manifest.name.endswith(suffix):
                continue
            ticker = manifest.name.removesuffix(suffix)
            try:
                if ticker not in refreshed:
                    refresh_prices(ticker)
                    refreshed.add(ticker)
                record, _, _ = predict(ticker, target)
                reports.append(
                    {"ticker": ticker, "target_key": target, **record["self_learning"]}
                )
            except Exception:
                logging.getLogger(__name__).exception(
                    "Could not update retained hybrid feedback for %s %s",
                    ticker,
                    target,
                )
    return reports
