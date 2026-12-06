"""Prospective feedback learning for the retained CatBoost/logistic hybrid.

Run --train once, then run after each saved-price refresh. Corrections learn on
20 completed sessions, shadow-test on 20 later sessions, and promote only if
both directional accuracy and MAE improve. Historical forecasts never change.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import sqlite3
import time
from pathlib import Path
from contextlib import contextmanager
from tempfile import NamedTemporaryFile

import joblib
import numpy as np
import pandas as pd

from .horizons import target_date_column, horizon
from .models import MODEL_TARGET_COLUMNS
from .paths import ROOT
from .sessions import utc_now, validate_signal_time, execution_window, _calendar

TARGET = "open_to_close"
LABEL = MODEL_TARGET_COLUMNS[TARGET]
END = target_date_column(TARGET)
DEFAULT_TICKERS = "AAPL MSFT NVDA JPM XOM JNJ".split()
VERSION = "retained_hybrid_feedback_v1"


def weighted_median(values, weights):
    values, weights = np.asarray(values), np.asarray(weights)
    order = np.argsort(values)
    return float(
        values[order[np.searchsorted(np.cumsum(weights[order]), weights.sum() / 2)]]
    )


def fit_base(frames, tickers, now=None, target=TARGET):
    """Fit only past labels; purge target overlap before calibration."""
    from catboost import CatBoostClassifier, CatBoostRegressor
    from sklearn.impute import SimpleImputer
    from sklearn.linear_model import LogisticRegression
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler
    from .features import _available_features

    LABEL = MODEL_TARGET_COLUMNS[target]
    END = target_date_column(target)
    now = pd.Timestamp(now if now is not None else utc_now())
    if now.tzinfo is None:
        raise ValueError("Training time must include a timezone.")
    labeled = []
    for ticker, frame in zip(tickers, frames):
        f = frame.dropna(subset=[LABEL, END]).copy()
        # A label may be present in an input file before it is admissible.

        f = f.loc[[execution_window(day)[0] <= now for day in f[END]]]
        f["symbol"] = ticker
        labeled.append(f)
    common = sorted(set.intersection(*(set(f.index) for f in labeled)))
    if len(common) < 160:
        raise ValueError(
            "Need 160 completed common signal sessions; refresh saved history."
        )
    cutoff = common[-60]
    rows = pd.concat(labeled).sort_index(kind="stable")
    fit = rows[(rows.index < cutoff) & (rows[END] < cutoff)]
    calibration = rows[rows.index.isin(common[-60:])]
    cols = _available_features(fit)
    if fit.index.nunique() < 100 or not cols:
        raise ValueError("Insufficient purged training data.")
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
    direction = fit[fit[LABEL] != 0]
    if (direction[LABEL] > 0).nunique() != 2:
        raise ValueError("Direction training needs both up and down outcomes.")
    cb = CatBoostClassifier(loss_function="Logloss", **params).fit(
        direction[cols], direction[LABEL] > 0
    )
    lr = make_pipeline(
        SimpleImputer(strategy="median"),
        StandardScaler(),
        LogisticRegression(C=1.0, max_iter=2000, random_state=42),
    )
    lr.fit(direction[cols], direction[LABEL] > 0)
    raw = reg.predict(calibration[cols])
    errors = calibration[LABEL].to_numpy() - 0.1 * raw
    daily = pd.Series(errors, index=calibration.index).groupby(level=0).median()
    ages = {day: len(daily) - 1 - i for i, day in enumerate(daily.index)}
    w = np.array([2 ** (-ages[day] / 40) for day in calibration.index])
    symbols = calibration.symbol.to_numpy()
    ordinary = {s: float(np.median(errors[symbols == s])) for s in tickers}
    recent = {
        s: weighted_median(errors[symbols == s], w[symbols == s]) for s in tickers
    }
    global_bias = float(daily.median())
    bias = lambda s: 0.45 * global_bias + 0.55 * (0.25 * ordinary[s] + 0.75 * recent[s])
    cal_r = 0.1 * raw + np.array([bias(s) for s in symbols])
    bundle = dict(
        version=VERSION,
        target_key=target,
        reg=reg,
        cb=cb,
        lr=lr,
        features=cols,
        tickers=tickers,
        global_bias=global_bias,
        ordinary=ordinary,
        recent=recent,
        magnitude_cap=float(np.max(np.abs(cal_r))),
        trained_at=now.isoformat(),
        settled_through=str(calibration[END].max().date()),
        fit_through=str(fit.index.max().date()),
        calibration_start=str(cutoff.date()),
        training_rows=len(fit),
        market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median()),
        volatility_bounds={},
        volume_cuts={},
    )
    for s in tickers:
        stock = fit[fit.symbol == s]
        bundle["volatility_bounds"][s] = np.quantile(
            stock.volatility_5d.dropna().clip(lower=0.002), [1 / 3, 2 / 3]
        ).tolist()
        bundle["volume_cuts"][s] = float(stock.volume_ratio_20d.dropna().quantile(0.75))
    return bundle


def base_forecast(bundle, ticker, latest):
    if ticker not in bundle["tickers"]:
        raise ValueError(
            "Train this hybrid with the selected ticker before predicting it."
        )
    x = latest[bundle["features"]]
    raw = float(bundle["reg"].predict(x)[0])
    p = 0.925 * float(bundle["cb"].predict_proba(x)[0, 1]) + 0.075 * float(
        bundle["lr"].predict_proba(x)[0, 1]
    )
    r = (
        0.1 * raw
        + 0.45 * bundle["global_bias"]
        + 0.55 * (0.25 * bundle["ordinary"][ticker] + 0.75 * bundle["recent"][ticker])
    )
    row = latest.iloc[0]
    required = [
        row.volatility_5d,
        row.market_volatility_20d,
        row.volume_ratio_20d,
        row.market_return_20d,
        r,
        p,
    ]
    if not np.isfinite(required).all():
        raise ValueError(
            "Hybrid signal inputs are missing or non-finite; refresh history."
        )
    group = int(
        np.searchsorted(
            bundle["volatility_bounds"][ticker], max(float(row.volatility_5d), 0.002)
        )
    )
    hot = row.market_volatility_20d > bundle["market_cut"]
    cut = [0.625, 0.625, 0.575][group] - (0.025 if hot and group != 0 else 0)
    if group == 2 and not hot and r > 0:
        cut -= 0.025
    if group == 2 and hot and r < 0:
        cut -= 0.05
    if group == 2 and hot and row.volume_ratio_20d > bundle["volume_cuts"][ticker]:
        cut += 0.025
    if group == 0 and not hot and r > 0:
        cut -= 0.01
    if group == 1 and not hot and r < 0:
        cut += 0.01
    if group == 2 and hot and r < 0:
        cut -= 0.01
    if group == 2 and hot and r < 0 and row.market_return_20d <= -0.005:
        cut -= 0.025
    support = p if r < 0 else 1 - p
    return float(
        -6 * r if r != 0 and support >= cut and abs(r) <= bundle["magnitude_cap"] else r
    )


def connect(path, fingerprint, train_sessions=20, validation_sessions=20):
    if train_sessions < 20 or validation_sessions < 20:
        raise ValueError(
            "Learning and shadow windows must each span at least 20 sessions."
        )
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(path, timeout=60)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA journal_mode=WAL")
    db.executescript(
        """
        CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK(id=1), fingerprint TEXT NOT NULL,
          train_sessions INTEGER NOT NULL, validation_sessions INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS versions (id INTEGER PRIMARY KEY, created TEXT NOT NULL,
          parameters TEXT NOT NULL, train_end TEXT, state TEXT NOT NULL, assessment TEXT);
        CREATE TABLE IF NOT EXISTS forecasts (signal TEXT NOT NULL, ticker TEXT NOT NULL, execution TEXT NOT NULL,
          created TEXT NOT NULL, base REAL NOT NULL, active REAL NOT NULL, active_version INTEGER NOT NULL,
          shadow REAL, shadow_version INTEGER, actual REAL, settled_at TEXT,
          PRIMARY KEY(signal,ticker));
    """
    )
    config = db.execute("SELECT * FROM settings").fetchone()
    if config and (
        config["fingerprint"],
        config["train_sessions"],
        config["validation_sessions"],
    ) != (fingerprint, train_sessions, validation_sessions):
        db.close()
        raise ValueError(
            "This ledger belongs to another artifact or learning policy. Use a new ledger."
        )
    with db:
        db.execute(
            "INSERT OR IGNORE INTO settings VALUES(1,?,?,?)",
            (fingerprint, train_sessions, validation_sessions),
        )
        db.execute(
            "INSERT OR IGNORE INTO versions VALUES(1,?,?,NULL,'active',NULL)",
            (utc_now().isoformat(), json.dumps({"global": 0.0, "stocks": {}})),
        )
    return db


def correction(parameters, ticker):
    return float(parameters["stocks"].get(ticker, parameters["global"]))


def record(db, forecasts, signal, now, expected_tickers, target=TARGET):
    """One immutable prospective record per ticker/session, atomically."""
    if set(forecasts) != set(expected_tickers) or not all(
        np.isfinite(list(forecasts.values()))
    ):
        raise ValueError("A complete finite ticker panel is required.")
    entry = validate_signal_time(signal, now)
    execution = _calendar(entry.year).session_offset(entry, horizon(target) - 1)
    active = db.execute("SELECT * FROM versions WHERE state='active'").fetchone()
    shadow = db.execute("SELECT * FROM versions WHERE state='shadow'").fetchone()
    for version in [active, shadow]:
        if version and (
            pd.Timestamp(version["created"]) > now
            or (
                version["train_end"]
                and pd.Timestamp(version["train_end"]) > pd.Timestamp(signal)
            )
        ):
            raise ValueError("Learning versions must predate their evaluation signal.")
    params = json.loads(active["parameters"])
    pending = json.loads(shadow["parameters"]) if shadow else None
    with db:
        before = db.total_changes
        for ticker, base in forecasts.items():
            db.execute(
                "INSERT OR IGNORE INTO forecasts VALUES(?,?,?,?,?,?,?,?,?,NULL,NULL)",
                (
                    str(pd.Timestamp(signal).date()),
                    ticker,
                    str(execution.date()),
                    now.isoformat(),
                    base,
                    base + correction(params, ticker),
                    active["id"],
                    base + correction(pending, ticker) if pending else None,
                    shadow["id"] if shadow else None,
                ),
            )
        return db.total_changes - before


def settle(db, frames, now, target=TARGET):
    LABEL = MODEL_TARGET_COLUMNS[target]
    END = target_date_column(target)
    updated = 0
    with db:
        for row in db.execute(
            "SELECT * FROM forecasts WHERE actual IS NULL"
        ).fetchall():
            signal = pd.Timestamp(row["signal"])
            execution = pd.Timestamp(row["execution"])
            if execution_window(execution)[0] > now:
                continue
            frame = frames[row["ticker"]]
            if signal not in frame.index:
                continue
            actual = frame.at[signal, LABEL]
            end = frame.at[signal, END]
            if pd.isna(actual) or pd.Timestamp(end) != execution:
                continue
            if not np.isfinite(actual):
                continue
            db.execute(
                "UPDATE forecasts SET actual=?,settled_at=? WHERE signal=? AND ticker=? AND actual IS NULL",
                (float(actual), now.isoformat(), row["signal"], row["ticker"]),
            )
            updated += 1
    return updated


def metrics(rows, key):
    y = np.array([r["actual"] for r in rows])
    p = np.array([r[key] for r in rows])
    return {
        "n": len(rows),
        "correct": int((np.sign(y) == np.sign(p)).sum()),
        "directional_accuracy": float((np.sign(y) == np.sign(p)).mean()),
        "mae_pp": float(100 * np.abs(p - y).mean()),
    }


def learn(db, tickers, now):
    """Freeze corrections on past outcomes, then evaluate untouched later records."""
    cfg = db.execute("SELECT * FROM settings").fetchone()
    settled = db.execute(
        """SELECT * FROM forecasts WHERE execution IN
        (SELECT execution FROM forecasts GROUP BY execution HAVING COUNT(*)=? AND COUNT(actual)=?)
        ORDER BY execution,ticker""",
        (len(tickers), len(tickers)),
    ).fetchall()
    days = sorted({r["execution"] for r in settled})
    shadow = db.execute("SELECT * FROM versions WHERE state='shadow'").fetchone()
    result = {
        "completed_sessions": len(days),
        "event": "collecting_completed_predictions",
    }
    with db:
        if shadow:
            evaluated = [r for r in settled if r["shadow_version"] == shadow["id"]]
            later = sorted({r["execution"] for r in evaluated})
            result.update(
                event="shadow_testing",
                shadow_sessions=len(later),
                required=cfg["validation_sessions"],
            )
            if len(later) < cfg["validation_sessions"]:
                return result
            validation = set(later[: cfg["validation_sessions"]])
            evaluated = [r for r in evaluated if r["execution"] in validation]
            a, b = metrics(evaluated, "active"), metrics(evaluated, "shadow")
            promote = b["correct"] > a["correct"] and b["mae_pp"] < a["mae_pp"]
            if promote:
                db.execute("UPDATE versions SET state='retired' WHERE state='active'")
            db.execute(
                "UPDATE versions SET state=?,assessment=? WHERE id=?",
                (
                    "active" if promote else "rejected",
                    json.dumps(
                        {"active": a, "candidate": b, "validation_end": max(validation)}
                    ),
                    shadow["id"],
                ),
            )
            # No same-run candidate creation or repeated evaluation of a settled batch.

            return {
                **result,
                "event": "promoted" if promote else "rejected",
                "active_scores": a,
                "candidate_scores": b,
            }
        last = db.execute(
            "SELECT * FROM versions WHERE id>1 ORDER BY id DESC LIMIT 1"
        ).fetchone()
        if last and last["assessment"]:
            after = json.loads(last["assessment"])["validation_end"]
            fresh = [d for d in days if d > after]
        else:
            fresh = days
        if len(fresh) < cfg["train_sessions"]:
            return {
                **result,
                "new_learning_sessions": len(fresh),
                "required": cfg["train_sessions"],
            }
        window = set(fresh[-cfg["train_sessions"] :])
        training = [r for r in settled if r["execution"] in window]
        daily = {
            d: np.median(
                [r["actual"] - r["base"] for r in training if r["execution"] == d]
            )
            for d in sorted(window)
        }
        age = {d: len(daily) - 1 - i for i, d in enumerate(daily)}
        global_error = float(np.median(list(daily.values())))
        stocks = {}
        for ticker in tickers:
            subset = [r for r in training if r["ticker"] == ticker]
            residual = np.array([r["actual"] - r["base"] for r in subset])
            weights = np.array([2 ** (-age[r["execution"]] / 40) for r in subset])
            stocks[ticker] = float(
                np.clip(
                    0.45 * global_error + 0.55 * weighted_median(residual, weights),
                    -0.0025,
                    0.0025,
                )
            )
        parameters = {
            "global": float(np.clip(global_error, -0.0025, 0.0025)),
            "stocks": stocks,
        }
        db.execute(
            "INSERT INTO versions(created,parameters,train_end,state) VALUES(?,?,?,'shadow')",
            (now.isoformat(), json.dumps(parameters), max(window)),
        )
        return {
            **result,
            "event": "candidate_created",
            "training_sessions": len(window),
            "train_end": max(window),
            "correction": parameters,
        }


def run_cycle(bundle, db, frames, now=None, forecasts=None):
    now = pd.Timestamp(now if now is not None else utc_now())
    if now.tzinfo is None:
        raise ValueError("Cycle time must include a timezone.")
    tickers = bundle["tickers"]
    if set(frames) != set(tickers):
        raise ValueError("Missing ticker inputs.")
    if pd.Timestamp(bundle["trained_at"]) > now:
        raise ValueError("Artifact creation is in the future.")
    result = {
        "settled_forecasts": settle(db, frames, now, bundle.get("target_key", TARGET)),
        "learning": learn(db, tickers, now),
        "new_forecasts": 0,
    }
    try:
        latest = {f.index[-1] for f in frames.values() if not f.empty}
        if len(latest) != 1 or any(f.empty for f in frames.values()):
            raise ValueError("Tickers must share the latest saved signal session.")
        signal = latest.pop()
        if signal < pd.Timestamp(bundle["settled_through"]):
            raise ValueError("Saved signal predates model calibration.")
        validate_signal_time(signal, now)
        if forecasts is None:
            forecasts = {
                s: base_forecast(bundle, s, frames[s].loc[[signal]]) for s in tickers
            }
        result["new_forecasts"] = record(
            db, forecasts, signal, now, tickers, bundle.get("target_key", TARGET)
        )
    except ValueError as error:
        result["recording_note"] = str(error)
    active = db.execute(
        "SELECT id,created,parameters FROM versions WHERE state='active'"
    ).fetchone()
    result["active_version"] = dict(active)
    complete = db.execute("SELECT * FROM forecasts WHERE actual IS NOT NULL").fetchall()
    if complete:
        result["prospective_scores"] = {
            "original": metrics(complete, "base"),
            "adaptive": metrics(complete, "active"),
        }
    return result


@contextmanager
def ledger_lock(path):
    """OS lock auto-releases on process exit; prevent concurrent promotions."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with Path(str(path) + ".lock").open("a+b") as handle:
        handle.seek(0, 2)
        if handle.tell() == 0:
            handle.write(b"0")
            handle.flush()
        handle.seek(0)
        try:
            if os.name == "nt":
                import msvcrt

                msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl

                fcntl.flock(handle.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError as error:
            raise ValueError(
                "Another feedback cycle is already running for this ledger."
            ) from error
        try:
            yield
        finally:
            handle.seek(0)
            if os.name == "nt":
                msvcrt.locking(handle.fileno(), msvcrt.LK_UNLCK, 1)
            else:
                fcntl.flock(handle.fileno(), fcntl.LOCK_UN)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--train",
        action="store_true",
        help="Create a new retained hybrid artifact; never overwrite an existing one.",
    )
    parser.add_argument("--target", choices=list(MODEL_TARGET_COLUMNS), default=TARGET)
    parser.add_argument("--tickers", nargs="+", default=DEFAULT_TICKERS)
    parser.add_argument(
        "--artifact", type=Path, default=ROOT / "models/retained_hybrid_feedback.joblib"
    )
    parser.add_argument(
        "--ledger", type=Path, default=ROOT / "models/retained_hybrid_feedback.sqlite"
    )
    parser.add_argument(
        "--watch",
        action="store_true",
        help="Repeat feedback cycles while this terminal process is running.",
    )
    parser.add_argument(
        "--interval",
        type=int,
        default=900,
        help="Seconds between watch cycles; minimum 60.",
    )
    args = parser.parse_args()
    if args.interval < 60:
        parser.error("--interval must be at least 60 seconds")
    if args.train and args.watch:
        parser.error("Train once before starting --watch")
    from .regime_forward import _load
    from .data import _normalize_ticker

    if args.train:
        if args.artifact.exists():
            raise ValueError(
                "Artifact already exists. Use a new artifact and ledger path for retraining."
            )
        tickers = sorted({_normalize_ticker(s) for s in args.tickers})
        if len(tickers) < 2:
            raise ValueError("Select at least two tickers.")
        bundle = fit_base(_load(tickers), tickers, target=args.target)
        args.artifact.parent.mkdir(parents=True, exist_ok=True)
        with NamedTemporaryFile(dir=args.artifact.parent, delete=False) as tmp:
            temp = tmp.name
        try:
            joblib.dump(bundle, temp)
            # Exclusive creation prevents accidental replacement of an existing model.

            with args.artifact.open("xb") as dest:
                dest.write(Path(temp).read_bytes())
        finally:
            os.unlink(temp)
        print(
            json.dumps(
                {
                    "artifact": str(args.artifact),
                    "trained_at": bundle["trained_at"],
                    "calibration_through": bundle["settled_through"],
                    "training_rows": bundle["training_rows"],
                },
                indent=2,
            )
        )
        return
    if not args.artifact.exists():
        raise ValueError("Train the retained hybrid first with --train.")
    payload = args.artifact.read_bytes()
    fingerprint = hashlib.sha256(payload).hexdigest()
    bundle = joblib.load(args.artifact)
    if bundle.get("version") != VERSION:
        raise ValueError("Unsupported retained hybrid artifact version.")
    while True:
        frames = dict(zip(bundle["tickers"], _load(bundle["tickers"])))
        with ledger_lock(args.ledger):
            db = connect(args.ledger, fingerprint)
            try:
                result = run_cycle(bundle, db, frames)
            finally:
                db.close()
        print(json.dumps({"ledger": str(args.ledger), **result}, indent=2), flush=True)
        if not args.watch:
            break
        time.sleep(args.interval)


if __name__ == "__main__":
    main()
