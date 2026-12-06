"""Dashboard adapter for pooled, bias-corrected CatBoost regression."""

from io import BytesIO
import hashlib
import json

import joblib
import numpy as np
import pandas as pd

TYPE = "pooled_catboost"
VERSION = "pooled_mae_bias_v1"
NOTE = (
    "Pooled CatBoost regressor with chronological bias correction. "
    "This is not the CatBoost direction classifier. "
    "No stock-specific fresh holdout result is available for this artifact."
)


def validate_selection(ticker, target="open_to_close"):
    from .peer_confirmed_ridge import validate_selection as validate_stock

    ticker = validate_stock(ticker, "open_to_close")
    if target != "open_to_close":
        raise ValueError(
            "Pooled CatBoost currently supports next-session forecasts only."
        )
    return ticker


def train(
    ticker, target="open_to_close", entry_threshold=0.0, transaction_cost_bps=10.0
):
    from .pooled_catboost import fit_pooled
    from .peer_confirmed_ridge import SYMBOLS
    from .models import _artifact_prefix, MODEL_TARGETS
    from .paths import MODEL_DIR
    from .artifacts import publish_generation
    from .history import START_DATE

    ticker = validate_selection(ticker, target)
    # The original local experiment is preserved. Dashboard runs publish a
    # separate verified generation with actual training provenance.
    pooled = fit_pooled(SYMBOLS, target)
    bundle = dict(
        model=pooled["model"],
        features=pooled["features"],
        bias=pooled["bias"],
        pool_tickers=pooled["tickers"],
        ticker=ticker,
        model_type=TYPE,
        target_key=target,
        target=MODEL_TARGETS[target],
        history_start=START_DATE,
        rule_version=VERSION,
        trained_at_utc=pooled["trained_at_utc"],
        trained_through=pooled["trained_through"],
        training_rows=pooled["training_rows"],
        entry_threshold=entry_threshold,
        transaction_cost_bps_per_side=transaction_cost_bps,
    )
    metrics = dict(
        ticker=ticker,
        model_type=TYPE,
        target_key=target,
        target=MODEL_TARGETS[target],
        pooled_catboost_version=VERSION,
        evaluation_note=NOTE,
        research_benchmarks=[],
        pool_tickers=pooled["tickers"],
        calibration_dates=pooled["calibration_dates"],
        return_bias=pooled["bias"],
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
                "training_rows": pooled["training_rows"],
            }
        )
    )


def predict(ticker, target="open_to_close", *, model_path=None):
    from .models import _model_artifact_paths, MODEL_TARGETS, ModelRetrainingRequired
    from .pooled_catboost import _features
    from .features import _load_market_data
    from .history import START_DATE

    ticker = validate_selection(ticker, target)
    path = model_path or _model_artifact_paths(ticker, TYPE, target)[0]
    if not path.exists():
        raise ModelRetrainingRequired(
            "Prepare Pooled CatBoost through the dashboard first."
        )
    raw_bytes = path.read_bytes()
    bundle = joblib.load(BytesIO(raw_bytes))
    if (
        bundle.get("ticker"),
        bundle.get("model_type"),
        bundle.get("target_key"),
        bundle.get("history_start"),
        bundle.get("rule_version"),
    ) != (ticker, TYPE, target, START_DATE, VERSION):
        raise ModelRetrainingRequired("Retrain the selected Pooled CatBoost model.")
    created = pd.Timestamp(bundle.get("trained_at_utc"))
    through = pd.Timestamp(bundle.get("trained_through"))
    if (
        pd.isna(created)
        or created.tzinfo is None
        or created > pd.Timestamp.now(tz="UTC")
        or pd.isna(through)
        or through.tzinfo is not None
    ):
        raise ModelRetrainingRequired("Pooled CatBoost training provenance is invalid.")
    rows = _features(ticker, _load_market_data())
    rows = rows.loc[rows.index <= rows.attrs.get("input_as_of", rows.index.max())]
    if rows.empty or through > rows.index[-1]:
        raise ValueError(
            "Refresh this stock and market inputs through the model calibration date."
        )
    if not set(bundle["features"]).issubset(rows.columns):
        raise ModelRetrainingRequired(
            "Retrain CatBoost for the current feature schema."
        )
    latest = rows.iloc[[-1]]
    raw = float(bundle["model"].predict(latest[bundle["features"]])[0])
    predicted = raw + float(bundle["bias"])
    if not np.isfinite(predicted):
        raise ValueError("CatBoost produced a non-finite forecast.")
    record = dict(
        ticker=ticker,
        as_of=latest.index[0].date().isoformat(),
        last_close=float(latest.close.iloc[0]),
        predicted_return=predicted,
        target_key=target,
        target=MODEL_TARGETS[target],
        model_trained_at_utc=bundle["trained_at_utc"],
        model_trained_through=bundle["trained_through"],
        catboost={"raw_return": raw, "return_bias": float(bundle["bias"])},
    )
    return record, hashlib.sha256(raw_bytes).hexdigest(), path
