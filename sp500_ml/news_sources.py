"""Publisher attribution and read-only, explicitly unverified Reddit context."""

import os
import re
from urllib.parse import urlparse

import pandas as pd
import requests


def publisher_group(row):
    publisher = str(row.get("publisher", "")).strip().lower()
    host = (urlparse(row.get("url", "")).hostname or "").lower()
    for name, domain in (("Reuters", "reuters.com"), ("Bloomberg", "bloomberg.com")):
        if (
            host == domain
            or host.endswith("." + domain)
            or re.fullmatch(name.lower() + r"(?: news)?", publisher)
        ):
            return name
    return row.get("publisher") or "Unknown publisher"


def publisher_coverage(headlines, configured, provider_status="ok"):
    coverage = []
    for publisher in ("Bloomberg", "Reuters"):
        count = sum(publisher_group(row) == publisher for row in headlines)
        coverage.append(
            {
                "provider": publisher,
                "status": (
                    "ok"
                    if count
                    else (
                        "not_returned"
                        if configured and provider_status == "ok"
                        else "feed_unavailable" if configured else "not_configured"
                    )
                ),
                "documentsChecked": count,
                "truncated": True,
                "message": (
                    f"{count} attributed items returned through Finnhub; original publisher links are retained. This is not a direct publisher feed or full archive."
                    if count
                    else "No attributed items were returned through the available feed. Direct publisher access is not configured; historical coverage is not established."
                ),
            }
        )
    return coverage


def reddit_discussions(ticker, start, end, now=None):
    """No post bodies/authors or archive writes; never used as verified catalysts."""
    status = {
        "provider": "Reddit",
        "status": "not_configured",
        "documentsChecked": 0,
        "truncated": True,
        "message": "Approved Reddit API access, REDDIT_ACCESS_TOKEN and REDDIT_USER_AGENT are required. Discussion is unverified community opinion.",
    }
    result = {"coverage": status, "posts": []}
    token, user_agent = (
        os.environ.get("REDDIT_ACCESS_TOKEN", "").strip(),
        os.environ.get("REDDIT_USER_AGENT", "").strip(),
    )
    if not token or not user_agent:
        return result
    now = pd.Timestamp.now(tz="UTC") if now is None else pd.Timestamp(now)
    try:
        response = requests.get(
            "https://oauth.reddit.com/r/stocks+investing+wallstreetbets/search",
            params={
                "q": f'"{ticker}"',
                "restrict_sr": "on",
                "sort": "new",
                "t": "all",
                "limit": 50,
                "raw_json": 1,
            },
            headers={"Authorization": f"Bearer {token}", "User-Agent": user_agent},
            timeout=(4, 12),
            allow_redirects=False,
        )
        if response.status_code in {401, 403, 429}:
            status.update(
                status={401: "unauthorized", 403: "access_denied", 429: "rate_limited"}[
                    response.status_code
                ],
                message="Reddit API access could not complete this request. No discussion was inferred.",
            )
            return result
        response.raise_for_status()
        if response.is_redirect:
            raise ValueError("Unexpected redirect")
        children = response.json().get("data", {}).get("children")
        if not isinstance(children, list):
            raise ValueError("Unexpected listing")
        seen = set()
        for child in children[:50]:
            row = child.get("data", {})
            title = str(row.get("title") or "").strip()
            stamp = pd.to_datetime(
                row.get("created_utc"), unit="s", utc=True, errors="coerce"
            )
            path = str(row.get("permalink", ""))
            if (
                pd.isna(stamp)
                or stamp > now
                or not re.fullmatch(
                    r"/r/[A-Za-z0-9_]+/comments/[a-z0-9]+/[A-Za-z0-9_%.-]*/?", path
                )
            ):
                continue
            if (
                not start
                <= stamp.tz_convert("America/New_York").date().isoformat()
                <= end
            ):
                continue
            # Ambiguous short ticker words are accepted only as explicit cashtags.
            pattern = (
                rf"\${re.escape(ticker)}\b"
                if len(ticker) <= 2
                else rf"(?<!\w)\$?{re.escape(ticker)}(?!\w)"
            )
            if not re.search(pattern, title, re.I) or path in seen:
                continue
            seen.add(path)
            result["posts"].append(
                {
                    "title": title[:300],
                    "url": "https://www.reddit.com" + path,
                    "publishedAt": stamp.isoformat(),
                    "publisher": "Reddit",
                    "label": "Unverified community discussion",
                }
            )
        result["posts"] = result["posts"][:5]
        status.update(
            status="ok" if result["posts"] else "empty",
            documentsChecked=len(children[:50]),
            message="Read-only search of up to 50 recent matching posts in r/stocks, r/investing and r/wallstreetbets. Search is not a complete historical archive. Post titles are shown as unverified discussion, never as verified news or training evidence.",
        )
    except (requests.RequestException, ValueError, TypeError, AttributeError):
        status.update(
            status="unavailable",
            message="Reddit discussion could not be retrieved. No private error details or credentials are displayed.",
        )
    return result
