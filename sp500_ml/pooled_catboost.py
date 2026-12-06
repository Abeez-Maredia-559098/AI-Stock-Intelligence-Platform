"""Pooled CatBoost with chronological, horizon-specific error calibration."""

import os
from tempfile import NamedTemporaryFile

import joblib
import pandas as pd

from .cloud_data import read_csv
from .data import _drop_incomplete_session, _normalize_ticker, _ticker_file
from .features import _available_features, _load_market_data, build_features
from .horizons import target_date_column
from .models import MODEL_TARGET_COLUMNS
from .paths import ROOT


def _features(ticker, market):
    prices = read_csv(
        _ticker_file(ticker), parse_dates=["Date"], index_col="Date"
    ).sort_index()
    return build_features(_drop_incomplete_session(prices), market, None)


def _artifact(target):
    return ROOT / "models" / f"pooled_catboost_{target}.joblib"


def fit_pooled(tickers, target):
    try:
        from catboost import CatBoostRegressor
    except ImportError as error:
        raise RuntimeError(
            "Install CatBoost with python -m pip install -r requirements-catboost.txt"
        ) from error
    symbols = sorted({_normalize_ticker(ticker) for ticker in tickers})
    if len(symbols) < 2:
        raise ValueError("Specify at least two distinct tickers for pooled training.")
    market = _load_market_data()
    label = MODEL_TARGET_COLUMNS[target]
    end = target_date_column(target)
    frames = [
        _features(ticker, market).dropna(subset=[label, end]) for ticker in symbols
    ]
    if any(frame.empty for frame in frames):
        raise ValueError("Every selected stock needs completed target history.")
    rows = pd.concat(frames).sort_index()
    dates = rows.index.unique()
    if len(dates) < 160:
        raise ValueError("Pooled training requires at least 160 labeled signal dates.")
    cutoff = dates[-60]
    fit = rows.loc[(rows.index < cutoff) & (rows[end] < cutoff)]
    calibration = rows.loc[rows.index >= cutoff]
    if fit.index.nunique() < 100:
        raise ValueError(
            "Insufficient training dates after purging overlapping targets."
        )
    features = _available_features(fit)
    if not features:
        raise ValueError("No usable pooled training features.")
    model = CatBoostRegressor(
        iterations=300,
        depth=5,
        learning_rate=0.04,
        loss_function="MAE",
        random_seed=42,
        thread_count=2,
        verbose=False,
        allow_writing_files=False,
    )
    model.fit(fit[features], fit[label])
    # Each calibration forecast comes from a model fitted before its signal date.

    residuals = calibration[label] - model.predict(calibration[features])
    bias = float(residuals.groupby(level=0).median().median())
    bundle = {
        "model": model,
        "features": features,
        "tickers": symbols,
        "bias": bias,
        "target": target,
        "settled_through": calibration[end].max(),
        "calibration_dates": calibration.index.nunique(),
        "training_rows": len(fit),
        "trained_through": calibration[end].max().date().isoformat(),
        "trained_at_utc": pd.Timestamp.now(tz="UTC").isoformat(),
    }
    return bundle


def train_pooled(tickers, target):
    bundle = fit_pooled(tickers, target)
    path = _artifact(target)
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(dir=path.parent, delete=False) as temporary:
        temp_path = temporary.name
    try:
        joblib.dump(bundle, temp_path)
        os.replace(temp_path, path)
    finally:
        if os.path.exists(temp_path):
            os.unlink(temp_path)
    return {
        "artifact": str(path),
        "training_rows": bundle["training_rows"],
        "calibration_dates": bundle["calibration_dates"],
        "return_bias": bundle["bias"],
    }


def predict_pooled(ticker, target):
    ticker = _normalize_ticker(ticker)
    path = _artifact(target)
    if not path.exists():
        raise ValueError(f"Train pooled CatBoost for {target} first.")
    bundle = joblib.load(path)
    rows = _features(ticker, _load_market_data())
    if rows.empty or rows.index[-1] < bundle["settled_through"]:
        raise ValueError(
            "Refresh this stock's prices through the calibration cutoff before forecasting."
        )
    raw = float(
        bundle["model"].predict(rows.reindex(columns=bundle["features"]).iloc[[-1]])[0]
    )
    return {
        "ticker": ticker,
        "target": target,
        "signal_date": rows.index[-1].date().isoformat(),
        "raw_return": raw,
        "return_bias": bundle["bias"],
        "predicted_return": raw + bundle["bias"],
    }
