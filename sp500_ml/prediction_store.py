"""Server-only Convex prediction history and delayed market reconciliation.

Run ``python -m sp500_ml.prediction_store`` as a persistent hourly worker.
"""

from __future__ import annotations

import hashlib
import hmac
import base64
import json
import logging
import math
import os
import time
from collections import OrderedDict
from threading import Lock
from pathlib import Path
from urllib.parse import urlparse

import pandas as pd
from .security import secure_service_url, reject_service_redirect
import requests
import yfinance as yf

from .horizons import horizon, target_date_column, target_close_column, purge_sessions
from .sessions import _calendar, execution_window, utc_now, validate_signal_time

log = logging.getLogger(__name__)
_file_environment = {}
_retry_forecasts = OrderedDict()
_retry_lock = Lock()
_SERVER_SETTINGS = {
    "CONVEX_URL",
    "PREDICTION_STORE_SECRET",
    "CLERK_JWT_ISSUER_DOMAIN",
    "CLERK_AUTHORIZED_PARTIES",
    "FINNHUB_API_KEY",
    "API_NINJAS_API_KEY",
    "SEC_USER_AGENT",
    "GEMINI_API_KEY",
    "GEMINI_ANALYSIS_MODEL",
    "RESEND_API_KEY",
    "NOTIFICATION_EMAIL_FROM",
}


def load_environment():
    """Reload file-owned settings while preserving explicit process overrides."""
    path = Path(__file__).resolve().parent.parent / ".env.local"
    settings = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            name, separator, value = line.partition("=")
            if separator and name in _SERVER_SETTINGS:
                settings[name] = value.strip().strip('"').strip("'")
    for name in _SERVER_SETTINGS:
        current = os.environ.get(name)
        if current is None or (
            name in _file_environment and current == _file_environment[name]
        ):
            if name in settings:
                os.environ[name] = settings[name]
                _file_environment[name] = settings[name]
            else:
                os.environ.pop(name, None)
                _file_environment.pop(name, None)


load_environment()


def configured():
    load_environment()
    return bool(
        os.environ.get("CONVEX_URL") and os.environ.get("PREDICTION_STORE_SECRET")
    )


def _save_scope(user_id):
    return [
        os.environ.get("CONVEX_URL"),
        os.environ.get("CLERK_JWT_ISSUER_DOMAIN"),
        user_id,
    ]


def prepare_save(record, fingerprint, user_id, model_type):
    """Authenticate an already-computed forecast across API workers, for five minutes."""
    if not user_id or not configured():
        return None
    payload = {
        "v": 1,
        "scope": _save_scope(user_id),
        "expires": time.time() + 300,
        "record": record,
        "fingerprint": fingerprint,
        "model_type": model_type,
    }
    encoded = base64.urlsafe_b64encode(
        json.dumps(payload, separators=(",", ":"), allow_nan=False).encode()
    ).rstrip(b"=")
    signature = hmac.new(
        os.environ["PREDICTION_STORE_SECRET"].encode(),
        b"forecast-save-v1:" + encoded,
        hashlib.sha256,
    ).hexdigest()
    return encoded.decode() + "." + signature


def _prepared_save(value, user_id, ticker, model_type, target_key):
    if not isinstance(value, str) or len(value) > 8192 or not user_id:
        raise ValueError("Invalid forecast save reference. Search again before saving.")
    try:
        encoded, signature = value.rsplit(".", 1)
        expected = hmac.new(
            os.environ["PREDICTION_STORE_SECRET"].encode(),
            b"forecast-save-v1:" + encoded.encode(),
            hashlib.sha256,
        ).hexdigest()
        if not hmac.compare_digest(signature, expected):
            raise ValueError("Invalid signature")
        payload = json.loads(
            base64.urlsafe_b64decode(encoded + "=" * (-len(encoded) % 4))
        )
        record = payload["record"]
        if (
            payload["v"] != 1
            or payload["scope"] != _save_scope(user_id)
            or not math.isfinite(payload["expires"])
            or time.time() >= payload["expires"]
            or record["ticker"] != ticker
            or record["target_key"] != target_key
            or payload["model_type"] != model_type
        ):
            raise ValueError("Expired or mismatched forecast")
        return record, payload["fingerprint"]
    except (ValueError, KeyError, TypeError, UnicodeError) as error:
        raise ValueError(
            "Forecast save reference expired or could not be verified. Search again."
        ) from error


def call(kind, name, arguments, token=None):
    load_environment()
    url = secure_service_url(os.environ["CONVEX_URL"])
    parsed = urlparse(url)
    if parsed.scheme != "https" and not (
        parsed.scheme == "http" and parsed.hostname in {"127.0.0.1", "localhost", "::1"}
    ):
        raise ValueError("CONVEX_URL must use HTTPS")
    response = requests.post(
        f"{url}/api/{kind}",
        headers={"Authorization": f"Bearer {token}"} if token else {},
        json={
            "path": f"predictions:{name}",
            "args": {**arguments, "secret": os.environ["PREDICTION_STORE_SECRET"]},
            "format": "json",
        },
        timeout=20,
        allow_redirects=False,
    )
    if response.status_code in (401, 403) and token:
        from .auth import AuthenticationError

        raise AuthenticationError(
            "Convex could not verify your sign-in session. Refresh your session and try again."
        )
    reject_service_redirect(response)
    body = response.json()
    if body.get("status") != "success":
        raise RuntimeError(
            "Convex prediction operation failed; check the deployment function logs"
        )
    return body["value"]


def build_prediction(record, model_type, model_hash, now=None):
    now = utc_now() if now is None else now
    entry = validate_signal_time(record["as_of"], now)
    holding_sessions = horizon(record["target_key"])
    calendar = _calendar(entry.year)
    exit_session = calendar.session_offset(entry, holding_sessions - 1)
    signal_close, entry_at, _ = execution_window(record["as_of"])
    trained = record.get("model_trained_through")
    if not trained or pd.Timestamp(trained) > pd.Timestamp(record["as_of"]):
        raise ValueError(
            "Model training provenance is missing or later than the signal"
        )
    trained_at = pd.Timestamp(record.get("model_trained_at_utc"))
    if pd.isna(trained_at) or trained_at.tzinfo is None or trained_at > now:
        raise ValueError("Model creation timestamp is missing or invalid")
    prediction = float(record["predicted_return"])
    if not math.isfinite(prediction):
        raise ValueError("Prediction must be finite")
    identity = [
        record["ticker"],
        model_type,
        model_hash,
        record["target_key"],
        record["as_of"],
    ]
    prediction_record = dict(
        key=hashlib.sha256(json.dumps(identity).encode()).hexdigest(),
        ticker=record["ticker"],
        modelType=model_type,
        modelHash=model_hash,
        targetKey=record["target_key"],
        signalDate=record["as_of"],
        predictedReturn=prediction,
        trainedThrough=trained,
        signalClose=signal_close.timestamp() * 1000,
        entryDate=entry.date().isoformat(),
        exitDate=exit_session.date().isoformat(),
        entryAt=entry_at.timestamp() * 1000,
        exitAt=calendar.session_close(exit_session).timestamp() * 1000,
    )
    if model_type == "hybrid":
        prediction_record["hybrid"] = record["hybrid"]
    return prediction_record


def apply_hybrid_feedback(record, fingerprint, token):
    """Adapt only from this owner's genuinely issued, settled component forecasts."""
    if not token:
        from .auth import AuthenticationError

        raise AuthenticationError()
    identity = [
        record["ticker"],
        "hybrid",
        fingerprint,
        record["target_key"],
        record["as_of"],
    ]
    cutoff = execution_window(record["as_of"])[0].timestamp() * 1000
    result = call(
        "query",
        "hybridFeedback",
        {
            "ticker": record["ticker"],
            "targetKey": record["target_key"],
            "modelHash": fingerprint,
            "key": hashlib.sha256(json.dumps(identity).encode()).hexdigest(),
            "signalClose": cutoff,
        },
        token=token,
    )
    existing = result.get("existing")
    if existing:
        if not existing.get("hybrid") or existing.get("signalDate") != record["as_of"]:
            raise RuntimeError(
                "Saved hybrid forecast provenance could not be verified."
            )
        return {
            **record,
            "predicted_return": existing["predictedReturn"],
            "hybrid": existing["hybrid"],
        }
    observations = sorted(result["observations"], key=lambda row: row["entryAt"])
    independent, last_exit = [], float("-inf")
    now_ms = utc_now().timestamp() * 1000
    for row in observations:
        h = row.get("hybrid", {})
        if (
            row.get("modelHash") != fingerprint
            or row.get("status") != "settled"
            or row.get("ticker") != record["ticker"]
            or row.get("targetKey") != record["target_key"]
            or row["exitAt"] > cutoff
            or row.get("settledAt", float("inf")) > now_ms
            or not all(
                math.isfinite(value)
                for value in (
                    row["actualReturn"],
                    h.get("ridgeReturn", float("nan")),
                    h.get("boostingReturn", float("nan")),
                )
            )
        ):
            continue
        if row["entryAt"] >= last_exit:
            independent.append(row)
            last_exit = row["exitAt"]
    independent = independent[-60:]
    h = {**record["hybrid"]}
    if independent:
        ridge_error = sum(
            abs(row["actualReturn"] - row["hybrid"]["ridgeReturn"])
            for row in independent
        ) / len(independent)
        boosting_error = sum(
            abs(row["actualReturn"] - row["hybrid"]["boostingReturn"])
            for row in independent
        ) / len(independent)
        scale = max((ridge_error + boosting_error) / 2, 1e-9)
        ridge_score, boosting_score = math.exp(-ridge_error / scale), math.exp(
            -boosting_error / scale
        )
        learned_weight = ridge_score / (ridge_score + boosting_score)
        confidence = len(independent) / (len(independent) + 10)
        h["ridgeWeight"] = (1 - confidence) * h[
            "ridgeWeight"
        ] + confidence * learned_weight
        h["feedbackSamples"] = len(independent)
        h["feedbackThrough"] = max(row["settledAt"] for row in independent)
    prediction = (
        h["ridgeWeight"] * h["ridgeReturn"]
        + (1 - h["ridgeWeight"]) * h["boostingReturn"]
    )
    return {**record, "predicted_return": prediction, "hybrid": h}


def track(ticker, model_type, target_key, token=None, user_id=None, save_forecast=None):
    """Retry an expired Clerk token without repeating slow forecast preparation.

    Only the API's verified user identity enables reuse. Each retry rechecks the
    recording window and Convex independently authorizes the refreshed token.
    """
    from .auth import AuthenticationError

    load_environment()
    key = (os.environ.get("CONVEX_URL"), user_id, ticker, model_type, target_key)
    prepared = None
    if save_forecast is not None:
        prepared = _prepared_save(
            save_forecast, user_id, ticker, model_type, target_key
        )
    if user_id:
        with _retry_lock:
            cached = _retry_forecasts.pop(key, None)
        if prepared is None and cached and time.monotonic() - cached[0] < 120:
            prepared = cached[1]
    output = []
    try:
        return _track(
            ticker,
            model_type,
            target_key,
            token,
            prepared,
            output,
            feedback_prepared=save_forecast is not None,
        )
    except AuthenticationError:
        if user_id and output:
            with _retry_lock:
                _retry_forecasts[key] = (time.monotonic(), output[0])
                while len(_retry_forecasts) > 32:
                    _retry_forecasts.popitem(last=False)
        raise


def _track(
    ticker,
    model_type,
    target_key,
    token=None,
    prepared=None,
    output=None,
    *,
    feedback_prepared=False,
):
    if not token:
        from .auth import AuthenticationError

        raise AuthenticationError()
    if not configured():
        return {
            "status": "unconfigured",
            "message": "Live prediction history needs a Convex connection.",
            "rows": [],
        }
    from .training import _load_latest_prediction

    message = "Prediction saved before the market opened."
    record = None
    try:
        record, fingerprint = (
            prepared
            if prepared is not None
            else _load_latest_prediction(ticker, model_type, target_key)
        )
        if output is not None:
            output.append((record, fingerprint))
        if model_type == "hybrid" and not feedback_prepared:
            record = apply_hybrid_feedback(record, fingerprint, token)
        prediction = build_prediction(record, model_type, fingerprint)
    except ValueError as error:
        prediction = None
        message = f"Not recorded as a live prediction: {error}"
        if record is not None and "signal session closes" in str(error):
            message = (
                f"Not saved: this forecast uses prices through {record['as_of']}, "
                "and its recording window has passed. Update market data, then search again "
                "after the latest session closes and before the next session opens."
            )
    save_status = "ready" if prediction is not None else "invalid_forecast"
    next_window = None
    next_window_ends = None
    if (
        prediction is None
        and record is not None
        and "recording window has passed" in message
    ):
        save_status = "window_closed"
        now = utc_now()
        calendar = _calendar(now.year)
        day = now.tz_convert("America/New_York").tz_localize(None).normalize()
        session = calendar.date_to_session(day, direction="next")
        ready_at = calendar.session_close(session) + pd.Timedelta(minutes=30)
        if now >= ready_at:
            session = calendar.next_session(session)
            ready_at = calendar.session_close(session) + pd.Timedelta(minutes=30)
        next_window = ready_at.isoformat()
        next_window_ends = calendar.session_open(
            calendar.next_session(session)
        ).isoformat()
        message = (
            f"This forecast uses {record['as_of']} closing prices. Its next-session entry time has passed, "
            "so it cannot be added as a new live prediction. Existing saved predictions remain available. "
            "Refresh prices and search again during the next recording window."
        )
    receipt = None
    if prediction is not None:
        receipt = call("mutation", "record", {"prediction": prediction}, token=token)
        if (
            not isinstance(receipt, dict)
            or not receipt.get("id")
            or not isinstance(receipt.get("created"), bool)
        ):
            raise RuntimeError("Database did not provide a valid save confirmation")
    # Current Convex functions return the stored row from the write transaction.
    # Fall back to readback for older deployments and closed-window lookups.

    rows = (
        [receipt["prediction"]]
        if receipt and isinstance(receipt.get("prediction"), dict)
        else call(
            "query",
            "history",
            {"ticker": ticker, "modelType": model_type, "targetKey": target_key},
            token=token,
        )
    )
    # A forecast already saved overnight remains confirmed after the market opens.
    # Do not attempt a new, late insertion just to redisplay its receipt.

    if receipt is None and record is not None:
        identity = [
            record["ticker"],
            model_type,
            fingerprint,
            record["target_key"],
            record["as_of"],
        ]
        existing_key = hashlib.sha256(json.dumps(identity).encode()).hexdigest()
        existing = next(
            (
                row
                for row in rows
                if row.get("key") == existing_key
                and row.get("predictedReturn") == record.get("predicted_return")
            ),
            None,
        )
        if existing is not None:
            prediction = {"key": existing_key}
            receipt = {"id": existing["_id"], "created": False}
    confirmed = bool(
        receipt
        and any(
            row.get("_id") == receipt["id"] and row.get("key") == prediction["key"]
            for row in rows
        )
    )
    if receipt and not confirmed:
        raise RuntimeError("Prediction write could not be confirmed by reading it back")
    if confirmed:
        saved_row = next(row for row in rows if row.get("_id") == receipt["id"])
        if isinstance(receipt.get("prediction"), dict) and (
            saved_row.get("ticker") != ticker
            or saved_row.get("modelType") != model_type
            or saved_row.get("targetKey") != target_key
            or saved_row.get("modelHash") != fingerprint
            or saved_row.get("signalDate") != record["as_of"]
        ):
            raise RuntimeError("Saved prediction identity could not be verified")
        message = (
            "Prediction saved and verified in Convex."
            if receipt["created"]
            else "This prediction is already saved in Convex. No duplicate was added."
        )
    deployment = urlparse(os.environ["CONVEX_URL"]).hostname
    response = {
        "status": "connected",
        "deployment": deployment,
        "saved": confirmed,
        "saveStatus": "saved" if confirmed else save_status,
        "nextRecordingAt": None if confirmed else next_window,
        "nextRecordingBefore": None if confirmed else next_window_ends,
        "recordId": receipt["id"] if confirmed else None,
        "created": receipt["created"] if confirmed else False,
        "message": f"Convex ({deployment}). {message}",
        "rows": rows,
    }
    if model_type == "hybrid" and confirmed:
        saved_row = next(
            row
            for row in rows
            if row.get("_id") == receipt["id"] and row.get("key") == prediction["key"]
        )
        if (
            saved_row.get("ticker") != ticker
            or saved_row.get("modelType") != "hybrid"
            or saved_row.get("targetKey") != target_key
            or saved_row.get("signalDate") != record.get("as_of")
            or not saved_row.get("hybrid")
        ):
            raise RuntimeError("Saved hybrid forecast identity could not be verified")
        response["forecast"] = {
            **record,
            "predicted_return": saved_row["predictedReturn"],
            "hybrid": saved_row["hybrid"],
        }
    return response


def my_predictions(token, cursor=None):
    if not token:
        from .auth import AuthenticationError

        raise AuthenticationError()
    if cursor is not None and (not isinstance(cursor, str) or len(cursor) > 8192):
        raise ValueError("Invalid prediction history cursor")
    result = call(
        "query",
        "mine",
        {"paginationOpts": {"numItems": 20, "cursor": cursor}},
        token=token,
    )
    return {
        "rows": result["page"],
        "hasMore": not result["isDone"],
        "cursor": result["continueCursor"] if not result["isDone"] else None,
    }


def prediction_result(token, record_id):
    if not token:
        from .auth import AuthenticationError

        raise AuthenticationError()
    if not isinstance(record_id, str) or not record_id or len(record_id) > 256:
        raise ValueError("Invalid prediction identifier")
    return {"prediction": call("query", "result", {"id": record_id}, token=token)}


def prediction_summary(token, cursor=None):
    if not token:
        from .auth import AuthenticationError

        raise AuthenticationError()
    if cursor is not None and (not isinstance(cursor, str) or len(cursor) > 8192):
        raise ValueError("Invalid prediction history cursor")
    result = call(
        "query",
        "summary",
        {"paginationOpts": {"numItems": 200, "cursor": cursor}},
        token=token,
    )
    return {
        key: result[key]
        for key in (
            "wins",
            "losses",
            "pending",
            "unknown",
            "total",
            "isDone",
            "continueCursor",
        )
    }


def reconcile_once():
    if not configured():
        raise RuntimeError(
            "Set CONVEX_URL and PREDICTION_STORE_SECRET before starting the comparison worker"
        )
    count = 0
    for row in call("query", "due", {}):
        try:
            start, end = row["entryDate"], row["exitDate"]
            prices = yf.Ticker(row["ticker"]).history(
                start=start,
                end=(pd.Timestamp(end) + pd.Timedelta(days=1)).date().isoformat(),
                auto_adjust=True,
            )
            if prices.empty:
                continue
            prices.index = pd.Index(
                [stamp.date().isoformat() for stamp in prices.index]
            )
            if prices.index.has_duplicates:
                raise ValueError("Duplicate market price dates")
            if start not in prices.index or end not in prices.index:
                continue  # Never substitute another session for missing data.
            opening, closing = float(prices.loc[start, "Open"]), float(
                prices.loc[end, "Close"]
            )
            if not all(math.isfinite(x) and x > 0 for x in (opening, closing)):
                raise ValueError("Invalid market prices")
            call(
                "mutation",
                "settle",
                {
                    "id": row["_id"],
                    "entryDate": start,
                    "exitDate": end,
                    "entryOpen": opening,
                    "exitClose": closing,
                },
            )
            count += 1
        except Exception:
            log.exception("Could not reconcile prediction %s", row["_id"])
    return count


def worker():
    while True:
        try:
            reconcile_once()
        except Exception:
            log.exception("Prediction comparison sync failed; retrying in an hour")
        try:
            from .notifications import dispatch_once

            dispatch_once()
        except Exception:
            log.exception("Notification delivery worker failed; retrying in an hour")
        time.sleep(3600)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--once", action="store_true")
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO)
    if not configured():
        raise SystemExit("Set CONVEX_URL and PREDICTION_STORE_SECRET first")
    if args.once:
        print(f"Settled {reconcile_once()} predictions")
    else:
        worker()
