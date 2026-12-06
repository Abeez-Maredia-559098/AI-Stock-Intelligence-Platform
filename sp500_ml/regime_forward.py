"""Prospective tracking for the frozen market-regime CatBoost blend."""

import json
import sqlite3
from functools import lru_cache
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import pandas as pd

from . import features as feature_module
from .horizons import target_date_column
from .models import MODEL_TARGET_COLUMNS
from .paths import ROOT
from .pooled_catboost import _features
from .sessions import utc_now, validate_signal_time

EVALUATION = "AAPL MSFT NVDA JPM XOM JNJ".split()
EXTRA = "AMD AMZN GOOGL META BAC V MA UNH CVX CAT PG KO WMT NEE AMT LIN".split()
TARGET = "open_to_close"
LABEL = MODEL_TARGET_COLUMNS[TARGET]
END = target_date_column(TARGET)
LEDGER = ROOT / "models" / "regime_forward.sqlite"


def _load(symbols):
    market = feature_module._load_market_data()
    original = feature_module._load_sector_data
    cached = lru_cache(maxsize=1)(original)
    cached()
    feature_module._load_sector_data = cached
    try:
        with ThreadPoolExecutor(max_workers=4) as pool:
            return list(pool.map(lambda ticker: _features(ticker, market), symbols))
    finally:
        feature_module._load_sector_data = original


def _freeze(frames):
    import pickle
    from catboost import CatBoostClassifier, CatBoostRegressor

    labeled = [frame.dropna(subset=[LABEL, END]) for frame in frames]
    dates = sorted(set.intersection(*(set(frame.index) for frame in labeled[:6])))
    if len(dates) < 160:
        raise ValueError("Need at least 160 completed common dates.")
    cutoff = dates[-60]

    def training(frame):
        return frame[(frame.index < cutoff) & (frame[END] < cutoff)]

    rows = pd.concat(labeled[:6]).sort_index()
    fit = training(rows)
    calibration = rows.loc[rows.index.isin(dates[-60:])]
    cols = feature_module._available_features(fit)
    params = dict(
        iterations=300,
        depth=5,
        learning_rate=0.04,
        random_seed=42,
        thread_count=2,
        verbose=False,
        allow_writing_files=False,
    )
    reg = CatBoostRegressor(loss_function="MAE", **params).fit(fit[cols], fit[LABEL])
    bias = float(
        (calibration[LABEL] - reg.predict(calibration[cols]))
        .groupby(level=0)
        .median()
        .median()
    )
    wide = pd.concat([fit, *[training(frame) for frame in labeled[6:]]]).sort_index()
    wide = wide[wide[LABEL] != 0]
    weights = np.exp2(-(wide.index.max() - wide.index).days.to_numpy() / (365.25 * 3))
    weights /= weights.mean()
    equal, recent = [
        CatBoostClassifier(loss_function="Logloss", **params).fit(
            wide[cols], wide[LABEL] > 0, sample_weight=w
        )
        for w in [None, weights]
    ]
    volatility = fit["market_volatility_20d"].groupby(level=0).first().median()
    bundle = (
        reg,
        equal,
        recent,
        cols,
        bias,
        volatility,
        calibration[END].max(),
        utc_now(),
    )
    return pickle.dumps(bundle)


def run():
    import pickle

    LEDGER.parent.mkdir(exist_ok=True)
    with sqlite3.connect(LEDGER, timeout=60) as db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS frozen (id INTEGER PRIMARY KEY CHECK (id=1), bundle BLOB NOT NULL)"
        )
        db.execute(
            """CREATE TABLE IF NOT EXISTS forecasts (
            signal TEXT NOT NULL, ticker TEXT NOT NULL, execution TEXT NOT NULL,
            created TEXT NOT NULL, regime REAL NOT NULL, balanced REAL NOT NULL,
            actual REAL, PRIMARY KEY (signal,ticker))"""
        )
        saved = db.execute("SELECT bundle FROM frozen WHERE id=1").fetchone()
        frames = _load(EVALUATION if saved else EVALUATION + EXTRA)
        if not saved:
            bundle = _freeze(frames)
            db.execute("INSERT OR IGNORE INTO frozen VALUES (1,?)", (bundle,))
            db.commit()
        blob = db.execute("SELECT bundle FROM frozen WHERE id=1").fetchone()[0]
        reg, equal, recent, cols, bias, volatility, settled_through, frozen_at = (
            pickle.loads(blob)
        )
        stock_frames = dict(zip(EVALUATION, frames))
        for signal, ticker, execution in db.execute(
            "SELECT signal,ticker,execution FROM forecasts WHERE actual IS NULL"
        ).fetchall():
            frame = stock_frames[ticker]
            day = pd.Timestamp(signal)
            if day in frame.index and frame.at[day, END] == pd.Timestamp(execution):
                actual = frame.at[day, LABEL]
                if pd.notna(actual):
                    db.execute(
                        "UPDATE forecasts SET actual=? WHERE signal=? AND ticker=?",
                        (float(actual), signal, ticker),
                    )
        db.commit()

        latest = {frame.index[-1] for frame in stock_frames.values()}
        added = 0
        reason = None
        try:
            if len(latest) != 1:
                raise ValueError(
                    "The six stocks do not share the latest saved signal date."
                )
            signal = latest.pop()
            if signal < settled_through:
                raise ValueError("Latest prices precede the calibration cutoff.")
            x = pd.concat([frame.loc[[signal]] for frame in stock_frames.values()])
            base = 0.30 * (reg.predict(x[cols]) + bias)
            e, r = [m.predict_proba(x[cols])[:, 1] for m in [equal, recent]]
            w = np.where(x["market_volatility_20d"].to_numpy() > volatility, 0.25, 0.5)

            def forecast(prob):
                flip = ((base < 0) & (prob >= 0.575)) | (
                    (base > 0) & (1 - prob >= 0.575)
                )
                return np.where(flip, -base, base)

            regime, balanced = forecast((1 - w) * e + w * r), forecast((e + r) / 2)
            created = utc_now()
            execution = validate_signal_time(signal, created)
            records = [
                (
                    str(signal.date()),
                    ticker,
                    str(execution.date()),
                    created.isoformat(),
                    float(p),
                    float(q),
                )
                for ticker, p, q in zip(EVALUATION, regime, balanced)
            ]
            added = db.executemany(
                "INSERT OR IGNORE INTO forecasts VALUES (?,?,?,?,?,?,NULL)", records
            ).rowcount
        except ValueError as exc:
            reason = str(exc)
        settled = db.execute(
            """SELECT regime,balanced,actual FROM forecasts
            WHERE execution IN (SELECT execution FROM forecasts GROUP BY execution
            HAVING COUNT(*)=6 AND COUNT(actual)=6)"""
        ).fetchall()
        result = {
            "ledger": str(LEDGER),
            "frozen_at": str(frozen_at),
            "calibration_through": str(settled_through.date()),
            "new_forecasts": added,
            "recording_note": reason,
            "completed_sessions": len(settled) // 6,
        }
        if settled:
            regime, balanced, y = np.asarray(settled).T
            result["scores"] = {
                name: {
                    "directional_accuracy": float((np.sign(p) == np.sign(y)).mean()),
                    "mae_pp": (
                        None
                        if name == "always_up"
                        else float(100 * np.abs(p - y).mean())
                    ),
                }
                for name, p in [
                    ("market_regime", regime),
                    ("fixed_blend", balanced),
                    ("zero_return", np.zeros_like(y)),
                    ("always_up", np.ones_like(y)),
                ]
            }
        print(json.dumps(result, indent=2))


if __name__ == "__main__":
    run()
