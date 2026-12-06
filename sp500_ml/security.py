"""Small fail-closed guards for credential-bearing service connections."""

import os
from urllib.parse import urlsplit
import requests


def secure_service_url(value: str) -> str:
    if not isinstance(value, str) or any(
        ord(char) <= 32 or ord(char) == 127 for char in value
    ):
        raise ValueError("CONVEX_URL must be a secure service origin.")
    parsed = urlsplit(value)
    try:
        parsed.port
    except ValueError:
        raise ValueError("CONVEX_URL has an invalid port.") from None
    local = parsed.scheme == "http" and parsed.hostname in {
        "localhost",
        "127.0.0.1",
        "::1",
    }
    if (
        not parsed.hostname
        or parsed.username is not None
        or parsed.password is not None
        or parsed.query
        or parsed.fragment
        or parsed.path not in {"", "/"}
        or (parsed.scheme != "https" and not local)
    ):
        raise ValueError(
            "CONVEX_URL must use HTTPS (HTTP is allowed only for local development)."
        )
    return value.rstrip("/")


def reject_service_redirect(response):
    # Requests preserves POST bodies across 307/308 responses. Never forward a
    # service secret or verification payload to a redirected destination.

    if response.is_redirect is True:
        raise requests.HTTPError(
            "Service redirected a privileged request; no redirect was followed.",
            response=response,
        )
    response.raise_for_status()


class PrivateAPIHeaders:
    """Apply private-response headers without buffering or changing ASGI bodies."""

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope.get("type") != "http" or not scope.get("path", "").startswith("/api/"):
            return await self.app(scope, receive, send)
        protected = {
            b"cache-control": b"no-store",
            b"x-content-type-options": b"nosniff",
            b"referrer-policy": b"no-referrer",
        }

        async def guarded_send(message):
            if message["type"] == "http.response.start":
                message = {
                    **message,
                    "headers": [
                        (key, value)
                        for key, value in message.get("headers", [])
                        if key.lower() not in protected
                    ]
                    + list(protected.items()),
                }
            await send(message)

        await self.app(scope, receive, guarded_send)


def redact_diagnostic(message: str) -> str:
    values = {
        value
        for name, value in os.environ.items()
        if value
        and any(
            marker in name.upper()
            for marker in ("SECRET", "TOKEN", "PASSWORD", "API_KEY")
        )
        and not name.startswith(("VITE_", "PUBLIC_", "NEXT_PUBLIC_"))
    }
    for value in sorted(values, key=len, reverse=True):
        message = message.replace(value, "[redacted]")
    return message
