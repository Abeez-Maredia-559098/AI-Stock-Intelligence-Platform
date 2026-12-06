"""Source-linked official announcement dates, not inferred market-impact windows."""

from datetime import date, datetime, timezone
from pathlib import Path
from urllib.parse import urljoin, urlparse
from html import unescape
import hashlib, json, re, threading
from concurrent.futures import ThreadPoolExecutor
from .cloud_data import RemotePath
from .http_client import http

PATH = RemotePath("news/historical_incidents.json")
CALENDAR = "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
FEED = "https://www.federalreserve.gov/feeds/press_monetary.xml"
_lock = threading.Lock()


def seeds():
    return json.loads(
        Path(__file__).with_name("incident_seed.json").read_text(encoding="utf-8")
    )


def read():
    try:
        return json.loads(PATH.read_text())
    except FileNotFoundError:
        return {"events": seeds(), "checkedAt": None, "archiveChecks": {}}


def current(payload, now=None):
    now = now or datetime.now(timezone.utc)
    try:
        age = (now - datetime.fromisoformat(payload["checkedAt"])).total_seconds()
    except (ValueError, TypeError, KeyError):
        return False
    return (
        payload.get("coverageVersion") == 2
        and 0 <= age < 86400
        and not payload.get("errors")
    )


def parse_page(text, base, today=None):
    today = today or date.today()
    results = {}
    # Only official, dated monetary-policy release URLs; exclude scheduled future dates.

    links = re.findall(
        r'https?://[^\s<>"\']+|(?:/newsevents/[^\s<>"\']+)', unescape(text)
    )
    for raw in links:
        url = urljoin(base, raw)
        parsed = urlparse(url)
        if parsed.scheme != "https" or parsed.hostname not in {
            "www.federalreserve.gov",
            "federalreserve.gov",
        }:
            continue
        match = re.search(
            r"/(?:pressreleases/monetary|press/monetary/)(\d{8})a\.htm$", parsed.path
        )
        if not match:
            continue
        try:
            day = datetime.strptime(match[1], "%Y%m%d").date()
        except ValueError:
            continue
        if day < date(2015, 1, 1) or day > today:
            continue
        key = "fed-" + hashlib.sha256(parsed.path.encode()).hexdigest()[:12]
        results[key] = {
            "id": key,
            "name": "Federal Reserve policy announcement",
            "start": day.isoformat(),
            "end": day.isoformat(),
            "color": "#88b7ed",
            "authority": "Federal Reserve",
            "source": "https://www.federalreserve.gov" + parsed.path,
            "note": "Official release date from the Federal Reserve archive. It is not an inferred market-impact period.",
            "autoDiscovered": True,
        }
    return list(results.values())


def parse_feed(content, today=None):
    from xml.etree import ElementTree

    root = ElementTree.fromstring(content)
    links = " ".join(
        node.text or "" for node in root.iter() if node.tag.split("}")[-1] == "link"
    )
    return parse_page(links, FEED, today)


def refresh():
    with _lock:
        previous = read()
        if current(previous):
            return previous
        now = datetime.now(timezone.utc)
        pages = [CALENDAR, FEED]
        checks = dict(previous.get("archiveChecks", {}))
        for year in range(2015, min(now.year, 2021)):
            checked = checks.get(str(year))
            if not checked or (now - datetime.fromisoformat(checked)).days >= 30:
                pages.append(
                    f"https://www.federalreserve.gov/monetarypolicy/fomchistorical{year}.htm"
                )
        events = {event["id"]: event for event in previous.get("events", seeds())}
        errors = []

        def collect(url):
            response = http.get(
                url, timeout=30, headers={"User-Agent": "Mozilla/5.0 Stock Research"}
            )
            response.raise_for_status()
            if len(response.content) > 3_000_000:
                raise ValueError("Oversized source")
            parsed = (
                parse_feed(response.content, now.date())
                if url == FEED
                else parse_page(response.text, url, now.date())
            )
            if not parsed:
                raise ValueError("No documented dates found")
            return parsed

        with ThreadPoolExecutor(max_workers=3) as pool:
            futures = {url: pool.submit(collect, url) for url in pages}
            for url, future in futures.items():
                try:
                    for event in future.result():
                        events[event["id"]] = event
                    year = re.search(r"historical(\d{4})", url)
                    if year:
                        checks[year[1]] = now.isoformat()
                except Exception:
                    errors.append(
                        {
                            "source": url,
                            "reason": "Could not verify this official source; previously saved dates retained.",
                        }
                    )
        from .world_incidents import FEEDS, fetch_reports, fetch_quakes

        with ThreadPoolExecutor(max_workers=3) as pool:
            futures = {
                source: pool.submit(fetch_reports, source, now) for source in FEEDS
            }
            for source, future in futures.items():
                try:
                    for event in future.result():
                        events[event["id"]] = event
                except Exception:
                    errors.append(
                        {
                            "source": FEEDS[source][0],
                            "reason": "International source unavailable; saved reports retained.",
                        }
                    )
        global_checked = previous.get("globalArchiveCheckedAt")
        try:
            full = (
                not global_checked
                or (now - datetime.fromisoformat(global_checked)).days >= 30
            )
            for event in fetch_quakes(full, now):
                events[event["id"]] = event
            if full:
                global_checked = now.isoformat()
        except Exception:
            errors.append(
                {
                    "source": "https://earthquake.usgs.gov/fdsnws/event/1/",
                    "reason": "Global earthquake archive unavailable; saved records retained.",
                }
            )
        # Curated periods are never overwritten by an article or release publication date.

        for event in seeds():
            events[event["id"]] = event
        payload = {
            "events": sorted(
                events.values(), key=lambda event: (event["start"], event["id"])
            ),
            "checkedAt": now.isoformat() if not errors else previous.get("checkedAt"),
            "attemptedAt": now.isoformat(),
            "archiveChecks": checks,
            "globalArchiveCheckedAt": global_checked,
            "coverageVersion": 2,
            "errors": errors,
            "coverage": "Curated historical incidents; Federal Reserve archives from 2015; international UN, WHO and ECB published reports; and worldwide USGS earthquakes of magnitude 7+ since 2015. News-feed history is limited to available feed entries; coverage is not exhaustive.",
        }
        PATH.write_text(json.dumps(payload))
        if errors:
            raise RuntimeError(
                "Some official incident sources are unavailable. Previous dates were retained; try again later."
            )
        return payload
