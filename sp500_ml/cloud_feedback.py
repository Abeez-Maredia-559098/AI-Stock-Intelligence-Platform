"""Shared cloud-backed prospective error calibration for dashboard models."""

import json
import sqlite3
from . import hybrid_feedback as feedback


def apply_feedback(ticker, bundle, fingerprint, frames, forecasts=None):
    from .paths import MODEL_DIR
    from .cloud_data import exclusive_cloud_operation

    ledger = MODEL_DIR / f"feedback_{fingerprint}.sqlite"
    signal = frames[ticker].index[-1]
    with exclusive_cloud_operation(ledger.key):
        db = sqlite3.connect(":memory:")
        db.row_factory = sqlite3.Row
        try:
            if ledger.exists():
                db.deserialize(ledger.read_bytes())
            if not db.execute(
                "SELECT 1 FROM sqlite_master WHERE name='settings'"
            ).fetchone():
                db.close()
                db = feedback.connect(":memory:", fingerprint)
            config = db.execute("SELECT * FROM settings").fetchone()
            if config["fingerprint"] != fingerprint:
                raise ValueError("Learning state does not match this model.")
            status = feedback.run_cycle(bundle, db, frames, forecasts=forecasts)
            version = db.execute(
                "SELECT * FROM versions WHERE state='active'"
            ).fetchone()
            stored = db.execute(
                "SELECT * FROM forecasts WHERE ticker=? AND signal=?",
                (ticker, str(signal.date())),
            ).fetchone()
            base = (
                float(stored["base"])
                if stored
                else (
                    forecasts[ticker]
                    if forecasts is not None
                    else feedback.base_forecast(
                        bundle, ticker, frames[ticker].iloc[[-1]]
                    )
                )
            )
            predicted = (
                float(stored["active"])
                if stored
                else base
                + feedback.correction(json.loads(version["parameters"]), ticker)
            )
            state = {
                "active_version": version["id"],
                "forecast_version": (
                    stored["active_version"] if stored else version["id"]
                ),
                "event": status["learning"]["event"],
                "completed_sessions": status["learning"]["completed_sessions"],
                "learning_sessions": status["learning"].get(
                    "new_learning_sessions",
                    status["learning"].get(
                        "training_sessions",
                        (
                            20
                            if status["learning"]["event"]
                            in {"shadow_testing", "promoted", "rejected"}
                            else 0
                        ),
                    ),
                ),
                "shadow_sessions": status["learning"].get("shadow_sessions", 0),
                "required_learning_sessions": 20,
                "required_shadow_sessions": 20,
                "recorded": bool(stored),
                "recording_note": status.get("recording_note"),
                "correction": predicted - base,
                "base_return": base,
                "target_key": bundle.get("target_key", feedback.TARGET),
                "prospective_scores": status.get("prospective_scores"),
            }
            db.commit()
            ledger.write_bytes(db.serialize())
        finally:
            db.close()
    return predicted, state
