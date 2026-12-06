"""Official international reports and documented global earthquakes."""

from datetime import date, datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from urllib.parse import urlparse
from xml.etree import ElementTree
import hashlib, re
from .http_client import http

FEEDS = {
    "un": (
        "https://news.un.org/feed/subscribe/en/news/all/rss.xml",
        "United Nations",
        "UN world report",
        "#9bbef5",
        {"news.un.org"},
    ),
    "who": (
        "https://www.who.int/rss-feeds/news-english.xml",
        "World Health Organization",
        "WHO health report",
        "#cf9ee5",
        {"www.who.int", "who.int"},
    ),
    "ecb": (
        "https://www.ecb.europa.eu/rss/press.html",
        "European Central Bank",
        "ECB announcement",
        "#81c9bb",
        {"www.ecb.europa.eu", "ecb.europa.eu"},
    ),
}
USGS = "https://earthquake.usgs.gov/fdsnws/event/1/query"


def publication(value):
    try:
        result = parsedate_to_datetime(value)
    except (ValueError, TypeError):
        result = datetime.fromisoformat(value.replace("Z", "+00:00"))
    return (
        result.replace(tzinfo=timezone.utc)
        if result.tzinfo is None
        else result.astimezone(timezone.utc)
    )


def parse_reports(content, source, now=None):
    now = now or datetime.now(timezone.utc)
    _, authority, label, color, hosts = FEEDS[source]
    root = ElementTree.fromstring(content)
    records = {}
    for item in root.iter():
        if item.tag.split("}")[-1] not in {"item", "entry"}:
            continue
        fields = {child.tag.split("}")[-1]: child for child in item}
        link = fields.get("link")
        url = ((link.text or "") if link is not None else "").strip() or (
            link.attrib.get("href", "") if link is not None else ""
        )
        parsed = urlparse(url)
        if parsed.scheme != "https" or parsed.hostname not in hosts:
            continue
        rawdate = next(
            (
                fields[key].text
                for key in ["pubDate", "published", "date", "updated"]
                if key in fields and fields[key].text
            ),
            None,
        )
        if not rawdate:
            continue
        try:
            published = publication(rawdate)
        except (ValueError, TypeError, OverflowError):
            continue
        if published > now or published.date() < date(2015, 1, 1):
            continue
        title = fields.get("title")
        title = (
            re.sub("<[^>]+>", "", title.text or "").strip()[:300]
            if title is not None
            else ""
        )
        key = source + "-" + hashlib.sha256(url.encode()).hexdigest()[:14]
        records[key] = {
            "id": key,
            "name": label,
            "start": published.date().isoformat(),
            "end": published.date().isoformat(),
            "color": color,
            "source": url,
            "authority": authority,
            "category": source,
            "autoDiscovered": True,
            "note": f"{title}. Date is the report publication date (UTC), not an inferred incident start or market-impact period.",
        }
    return list(records.values())


def fetch_reports(source, now=None):
    response = http.get(FEEDS[source][0], timeout=30)
    response.raise_for_status()
    if len(response.content) > 4_000_000:
        raise ValueError("Oversized feed")
    records = parse_reports(response.content, source, now)
    if not records:
        raise ValueError("No supported official reports")
    return records


def parse_quakes(payload, now=None):
    now = now or datetime.now(timezone.utc)
    records = []
    for item in payload.get("features", []):
        props = item.get("properties", {})
        try:
            happened = datetime.fromtimestamp(float(props["time"]) / 1000, timezone.utc)
            magnitude = float(props["mag"])
            url = props["url"]
            parsed = urlparse(url)
        except (KeyError, TypeError, ValueError, OverflowError):
            continue
        if (
            happened > now
            or happened.date() < date(2015, 1, 1)
            or magnitude < 7
            or props.get("type") != "earthquake"
        ):
            continue
        if parsed.scheme != "https" or parsed.hostname != "earthquake.usgs.gov":
            continue
        key = "usgs-" + hashlib.sha256(url.encode()).hexdigest()[:14]
        records.append(
            {
                "id": key,
                "name": f"Global earthquake M{magnitude:.1f}",
                "start": happened.date().isoformat(),
                "end": happened.date().isoformat(),
                "color": "#e3a17f",
                "source": url,
                "authority": "USGS",
                "category": "earthquake",
                "autoDiscovered": True,
                "note": f"{props.get('place','Location in linked USGS record')}. Event origin date (UTC), from the official USGS catalog. No stock-market effect is implied.",
            }
        )
    return records


def fetch_quakes(full=False, now=None):
    now = now or datetime.now(timezone.utc)
    start = "2015-01-01" if full else (now - timedelta(days=30)).date().isoformat()
    response = http.get(
        USGS,
        params={
            "format": "geojson",
            "starttime": start,
            "endtime": now.isoformat(),
            "minmagnitude": 7,
            "eventtype": "earthquake",
            "limit": 2000,
            "orderby": "time-asc",
        },
        timeout=40,
    )
    response.raise_for_status()
    if len(response.content) > 5_000_000:
        raise ValueError("Oversized earthquake catalog")
    return parse_quakes(response.json(), now)
