"""Verified, opt-in prediction-result notifications through Resend."""

import argparse
import hashlib
import hmac
import json
import os
import re
import secrets
import time
from urllib.parse import urlparse
from .security import secure_service_url, reject_service_redirect
import requests
from .prediction_store import load_environment


def setup_issues():
    load_environment()
    key = os.environ.get("RESEND_API_KEY", "").strip()
    sender = os.environ.get("NOTIFICATION_EMAIL_FROM", "").lower()
    if not key:
        email = "Email delivery needs a Resend API key and sender address. In-app notifications still work."
    elif not key.startswith("re_") or key.lower().startswith("your_"):
        email = "Email setup contains an example or invalid API key. Replace RESEND_API_KEY with a real Resend key in the backend environment."
    elif not sender or "your-verified-domain.com" in sender or "@example.com" in sender:
        email = "Replace NOTIFICATION_EMAIL_FROM with a sender on your verified Resend domain. The example address cannot send email."
    else:
        email = None
    return {"email": email}


def providers():
    issues = setup_issues()
    return {channel: issue is None for channel, issue in issues.items()}


def rpc(kind, name, args=None, token=None):
    load_environment()
    url = secure_service_url(os.environ.get("CONVEX_URL", ""))
    if urlparse(url).scheme != "https" and urlparse(url).hostname not in {
        "localhost",
        "127.0.0.1",
        "::1",
    }:
        raise RuntimeError("Notification storage requires a secure Convex connection.")
    response = requests.post(
        url + "/api/" + kind,
        headers={"Authorization": "Bearer " + token} if token else {},
        json={
            "path": "notifications:" + name,
            "args": {**(args or {}), "secret": os.environ["PREDICTION_STORE_SECRET"]},
            "format": "json",
        },
        timeout=30,
        allow_redirects=False,
    )
    reject_service_redirect(response)
    body = response.json()
    if body.get("status") != "success":
        # Expose only known safe error categories, never raw database payloads.

        detail = str(body.get("errorMessage", ""))
        if "Wait one minute before requesting another code" in detail:
            raise ValueError(
                "Please wait one minute after your last verification request before requesting another code."
            )
        if "Daily verification limit reached" in detail:
            raise ValueError(
                "The daily limit of five verification requests has been reached. Try again after the UTC day changes."
            )
        # Function errors may contain contact details; do not echo provider or database payloads.

        raise ValueError(
            "Notification request could not be completed. Verify your contact, wait a minute before resending, or try again later."
        )
    return body["value"]


def destination(value, channel):
    if not isinstance(value, str):
        raise ValueError("Enter a contact address.")
    value = value.strip()
    if (
        channel == "email"
        and len(value) <= 254
        and re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", value)
    ):
        return value
    raise ValueError("Enter a valid email address.")


def send_message(channel, to, title, text, key):
    """Return provider acceptance only; never claim delivery to an inbox/handset."""
    if not providers().get(channel):
        raise ValueError("This delivery service has not been configured yet.")
    if channel != "email":
        raise ValueError("Only email delivery is supported.")
    response = requests.post(
        "https://api.resend.com/emails",
        headers={
            "Authorization": "Bearer " + os.environ["RESEND_API_KEY"],
            "Idempotency-Key": key,
        },
        json={
            "from": os.environ["NOTIFICATION_EMAIL_FROM"],
            "to": [to],
            "subject": title,
            "text": text,
        },
        timeout=30,
        allow_redirects=False,
    )
    reject_service_redirect(response)
    identifier = response.json().get("id")
    if not isinstance(identifier, str) or not identifier:
        raise ValueError("The provider did not confirm acceptance.")
    return identifier


def digest(code, user, channel):
    return hmac.new(
        os.environ["PREDICTION_STORE_SECRET"].encode(),
        f"notification-code:{user}:{channel}:{code}".encode(),
        hashlib.sha256,
    ).hexdigest()


def read(token):
    return {
        **rpc("query", "read", token=token),
        "providers": providers(),
        "setupIssues": setup_issues(),
    }


def action(token, user, body):
    if not token or not user:
        raise ValueError("Sign in to manage notifications.")
    if not isinstance(body, dict):
        raise ValueError("Invalid notification request.")
    name = body.get("action")
    if name == "read":
        args = {"id": body["id"]} if body.get("id") else {}
        return rpc("mutation", "markRead", args, token)
    channel = body.get("channel")
    if channel != "email":
        raise ValueError("Only email delivery is supported.")
    if name == "preferences":
        if type(body.get("enabled")) is not bool:
            raise ValueError("Choose whether alerts are enabled.")
        return rpc(
            "mutation",
            "preferences",
            {"channel": channel, "enabled": body["enabled"]},
            token,
        )
    if name == "challenge":
        to = destination(body.get("destination"), channel)
        if not providers()[channel]:
            raise ValueError(
                "This delivery service is not configured. Contact the app administrator."
            )
        code = f"{secrets.randbelow(1000000):06d}"
        hashed = digest(code, user, channel)
        rpc(
            "mutation",
            "beginChallenge",
            {"channel": channel, "destination": to, "digest": hashed},
            token,
        )
        try:
            send_message(
                channel,
                to,
                "Verify stock notifications",
                f"Your Stock Intelligence verification code is {code}. It expires in 10 minutes. Do not share it.",
                "verify-" + hashed,
            )
        except Exception as error:
            status = getattr(getattr(error, "response", None), "status_code", None)
            if channel == "email" and status in {400, 401}:
                message = "Resend rejected the email configuration. Check the real API key and sender address in the backend settings."
            elif channel == "email" and status == 403:
                message = "Resend refused this sender or recipient. Verify your sender domain; the resend.dev test sender can only send to your Resend account email."
            elif status == 429:
                message = "The delivery provider rate limit was reached. Wait before requesting another code."
            else:
                message = "The verification request was not confirmed. Check your contact and wait one minute before trying again."
            raise ValueError(message) from error
        return {
            "requested": True,
            "message": "Verification requested. Enter the code when it arrives.",
        }
    if name == "verify":
        code = body.get("code", "")
        if not isinstance(code, str) or not re.fullmatch(r"\d{6}", code):
            raise ValueError("Enter the six-digit code.")
        result = rpc(
            "mutation",
            "verifyChallenge",
            {"channel": channel, "digest": digest(code, user, channel)},
            token,
        )
        if not result["verified"]:
            raise ValueError("Invalid or expired code. Request another code if needed.")
        return result
    raise ValueError("Unknown notification action.")


def dispatch_once(limit=50):
    ready = [channel for channel, enabled in providers().items() if enabled]
    if not ready:
        return {"accepted": 0, "unavailable": True}
    accepted = 0
    for _ in range(limit):
        job = rpc("mutation", "claim", {"channels": ready})
        if not job:
            break
        state = "unknown"
        identifier = None
        error = None
        try:
            text = job["body"] + " Manage alerts in the app's Notifications page."
            identifier = send_message(
                job["channel"],
                job["destination"],
                job["title"],
                text,
                "result-" + job["_id"],
            )
            state = "accepted"
            accepted += 1
        except requests.HTTPError:
            state = "failed"
            error = "Delivery service rejected this request. Check configuration or contact preferences."
        except Exception:
            # Timeouts/connection errors may follow provider acceptance. Never resend blindly.

            error = "Provider acceptance is unknown; no automatic resend was attempted."
        args = {"id": job["_id"], "state": state}
        if identifier:
            args["providerId"] = identifier
        if error:
            args["error"] = error
        rpc("mutation", "finish", args)
    return {"accepted": accepted}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--once", action="store_true")
    args = parser.parse_args()
    while True:
        print(json.dumps(dispatch_once()), flush=True)
        if args.once:
            break
        time.sleep(60)


if __name__ == "__main__":
    main()
