"""SEC financial evidence for the fundamental specialist.

Scores here are reproducible accounting rules, not an AI prediction or valuation.
The orchestrator can supply these facts to an actual language-model specialist.
"""

from __future__ import annotations

from collections import OrderedDict
from datetime import date, datetime, timedelta, timezone
import json
import math
import re
import threading
import time
import socket
from contextlib import ExitStack
from urllib.parse import urlparse

import requests

from .data import _normalize_ticker
from .fundamentals import _get_sec_user_agent
from .paths import FUNDAMENTAL_DIR
from .sec_rate_limit import wait_for_sec_slot
from .sec_connection import SecDNSAdapter, SEC_HOSTS

_CACHE_SECONDS = 24 * 3600
_memory_cache: OrderedDict[str, tuple[float, dict]] = OrderedDict()
_cache_lock = threading.Lock()
_request_lock = threading.Lock()
_last_request = 0.0
_ANNUAL_FORMS = {"10-K", "10-K/A", "20-F", "20-F/A", "40-F", "40-F/A"}
_FORMS = _ANNUAL_FORMS | {"10-Q", "10-Q/A", "6-K"}
_CONCEPTS = {
    "revenue": (
        ("us-gaap", "RevenueFromContractWithCustomerExcludingAssessedTax"),
        ("us-gaap", "Revenues"),
        ("us-gaap", "SalesRevenueNet"),
        ("us-gaap", "SalesRevenueGoodsNet"),
        ("ifrs-full", "Revenue"),
    ),
    "net_income": (
        ("us-gaap", "NetIncomeLoss"),
        ("us-gaap", "ProfitLoss"),
        ("ifrs-full", "ProfitLoss"),
    ),
    "operating_income": (
        ("us-gaap", "OperatingIncomeLoss"),
        ("ifrs-full", "ProfitLossFromOperatingActivities"),
    ),
    "operating_cash_flow": (
        ("us-gaap", "NetCashProvidedByUsedInOperatingActivities"),
        ("ifrs-full", "CashFlowsFromUsedInOperatingActivities"),
    ),
    "assets": (("us-gaap", "Assets"), ("ifrs-full", "Assets")),
    "liabilities": (("us-gaap", "Liabilities"), ("ifrs-full", "Liabilities")),
    "equity": (
        ("us-gaap", "StockholdersEquity"),
        (
            "us-gaap",
            "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
        ),
        ("ifrs-full", "Equity"),
    ),
}


def _as_of(value=None):
    if value is None:
        return datetime.now(timezone.utc)
    if isinstance(value, datetime):
        return (
            value.replace(tzinfo=timezone.utc)
            if value.tzinfo is None
            else value.astimezone(timezone.utc)
        )
    stamp = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    return (
        stamp.replace(tzinfo=timezone.utc)
        if stamp.tzinfo is None
        else stamp.astimezone(timezone.utc)
    )


def _day(value):
    try:
        return date.fromisoformat(str(value))
    except (TypeError, ValueError):
        return None


def _sec_json(url):
    """Only fixed SEC endpoints are requested; redirects are never followed."""
    global _last_request
    if not re.fullmatch(
        r"https://(?:www\.sec\.gov/files/company_tickers\.json|data\.sec\.gov/api/xbrl/companyfacts/CIK\d{10}\.json)",
        url,
    ):
        raise ValueError("Unsupported SEC financial data URL.")
    agent = _get_sec_user_agent()
    if not agent:
        raise RuntimeError(
            "Configure SEC_USER_AGENT with your application name and contact email to retrieve SEC financials."
        )
    with _request_lock:
        time.sleep(max(0.0, 0.2 - (time.monotonic() - _last_request)))
        _last_request = time.monotonic()
    wait_for_sec_slot(url)
    with ExitStack() as stack:
        options = dict(
            headers={"User-Agent": agent, "Accept": "application/json"},
            timeout=(4, 20),
            allow_redirects=False,
            stream=True,
        )
        try:
            response = stack.enter_context(requests.get(url, **options))
        except requests.ConnectionError:
            host = urlparse(url).hostname
            if host not in SEC_HOSTS:
                raise
            try:
                socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
            except socket.gaierror:
                session = stack.enter_context(requests.Session())
                session.mount(f"https://{host}/", SecDNSAdapter())
                response = stack.enter_context(session.get(url, **options))
            else:
                raise
        response.raise_for_status()
        if response.is_redirect:
            raise RuntimeError(
                "SEC financial endpoint redirected; no other source was fetched."
            )
        body = bytearray()
        for chunk in response.iter_content(65536):
            body.extend(chunk)
            if len(body) > 32_000_000:
                raise ValueError(
                    "SEC company facts exceed the supported response size."
                )
        payload = json.loads(body)
        if not isinstance(payload, dict):
            raise ValueError("SEC financial endpoint returned an invalid response.")
        return payload


def _load_company_facts(ticker):
    """Use a raw Convex/process cache; never substitute third-party financials."""
    with _cache_lock:
        cached = _memory_cache.get(ticker)
        if cached and time.time() - cached[0] < _CACHE_SECONDS:
            return cached[1], []
    path = FUNDAMENTAL_DIR / f"sec_companyfacts_{ticker}.json"
    raw_cache = None
    warnings = []
    try:
        if path.exists():
            raw_cache = json.loads(path.read_text(encoding="utf-8"))
            if time.time() - path.stat().st_mtime < _CACHE_SECONDS:
                return raw_cache, []
    except (OSError, RuntimeError, ValueError, requests.RequestException):
        warnings.append(
            "Persistent SEC raw-facts cache is unavailable; no local-disk fallback is used."
        )
    try:
        mapping_path = FUNDAMENTAL_DIR / "company_tickers.json"
        try:
            mapping = (
                json.loads(mapping_path.read_text(encoding="utf-8"))
                if mapping_path.exists()
                else None
            )
        except (OSError, RuntimeError, ValueError, requests.RequestException):
            mapping = None
        if mapping is None:
            mapping = _sec_json("https://www.sec.gov/files/company_tickers.json")
        company = next(
            (
                row
                for row in mapping.values()
                if isinstance(row, dict)
                and str(row.get("ticker", "")).upper().replace(".", "-") == ticker
            ),
            None,
        )
        if company is None:
            raise ValueError(f"SEC company ticker metadata does not contain {ticker}.")
        cik = int(company["cik_str"])
        if not 0 < cik < 10**10:
            raise ValueError("SEC issuer identifier is invalid.")
        payload = _sec_json(
            f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json"
        )
        if int(payload.get("cik", -1)) != cik:
            raise ValueError("SEC company facts do not match the requested issuer.")
        try:
            mapping_path.write_text(json.dumps(mapping), encoding="utf-8")
        except (OSError, RuntimeError, ValueError, requests.RequestException):
            warnings.append(
                "SEC issuer directory was verified but could not be cached."
            )
        try:
            path.write_text(json.dumps(payload), encoding="utf-8")
        except (OSError, RuntimeError, ValueError, requests.RequestException):
            warnings.append(
                "SEC facts were retrieved but the persistent cache could not be updated."
            )
        with _cache_lock:
            _memory_cache[ticker] = (time.time(), payload)
            _memory_cache.move_to_end(ticker)
            while len(_memory_cache) > 8:
                _memory_cache.popitem(last=False)
        return payload, warnings
    except (requests.RequestException, RuntimeError, ValueError, KeyError, TypeError):
        if raw_cache is not None:
            return raw_cache, warnings + [
                "SEC refresh failed; using cached raw facts. Reporting-period freshness is checked separately."
            ]
        raise


def _records(payload, metric, cutoff, period="annual", *, concepts=None, instant=None):
    flow = (
        metric not in {"assets", "liabilities", "equity"}
        if instant is None
        else not instant
    )
    annual = flow and period == "annual"
    rows = []
    for priority, (namespace, tag) in enumerate(
        _CONCEPTS[metric] if concepts is None else concepts
    ):
        concept = payload.get("facts", {}).get(namespace, {}).get(tag, {})
        # An issuer's EUR/etc. figures cannot be treated as USD.
        for entry in concept.get("units", {}).get("USD", []):
            filed, end, start = (
                _day(entry.get("filed")),
                _day(entry.get("end")),
                _day(entry.get("start")),
            )
            if (
                filed is None
                or end is None
                or end > cutoff.date()
                or entry.get("form") not in (_ANNUAL_FORMS if annual else _FORMS)
            ):
                continue
            # Company Facts dates lack acceptance times. Make same-day filings
            # available conservatively at the next UTC midnight.
            available = datetime.combine(
                filed + timedelta(days=1), datetime.min.time(), timezone.utc
            )
            if available > cutoff:
                continue
            if flow:
                bounds = (330, 380) if annual else (60, 120)
                if start is None or not bounds[0] <= (end - start).days <= bounds[1]:
                    continue
            elif start is not None:
                continue
            try:
                value = float(entry["val"])
            except (KeyError, TypeError, ValueError):
                continue
            if not math.isfinite(value):
                continue
            rows.append(
                {
                    "value": value,
                    "start": start.isoformat() if start else None,
                    "end": end.isoformat(),
                    "filed": filed.isoformat(),
                    "available_at": available.isoformat(),
                    "form": entry["form"],
                    "accession": entry.get("accn"),
                    "concept": f"{namespace}:{tag}",
                    "unit": "USD",
                    "priority": priority,
                }
            )
    # Prefer the first supported concept, then the newest known amendment for
    # precisely the same period. Never use one latest value per filing date.
    selected = {}
    for row in sorted(rows, key=lambda r: (r["end"], -r["priority"], r["filed"])):
        key = (row["start"], row["end"])
        selected[key] = row
    return sorted(selected.values(), key=lambda r: (r["end"], r["filed"]), reverse=True)


def _matching(rows, period):
    return next(
        (
            r
            for r in rows
            if r["end"] == period["end"] and r["start"] == period["start"]
        ),
        None,
    )


def analyze_fundamentals(ticker, company_facts, as_of=None):
    """Analyze supplied SEC Company Facts without performing network I/O."""
    ticker = _normalize_ticker(ticker)
    cutoff = _as_of(as_of)
    result = {
        "agent": "fundamental",
        "ticker": ticker,
        "status": "insufficient_data",
        "score": None,
        "confidence": 0.0,
        "as_of": cutoff.isoformat(),
        "method": "transparent_accounting_rules",
        "summary": "Insufficient comparable SEC financial evidence.",
        "evidence": [],
        "metrics": {},
        "sources": [],
        "warnings": [
            "Accounting-rule score is evidence context, not a valuation, price forecast, or predictive probability.",
            "Annual and discrete quarterly flows are kept separate; year-to-date flows are excluded. Company Facts filing dates are conservatively available the following UTC day.",
        ],
    }
    if not isinstance(company_facts, dict):
        return result
    try:
        cik = int(company_facts.get("cik", 0))
    except (ValueError, TypeError):
        cik = 0
    facts_url = (
        f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json"
        if cik > 0
        else None
    )
    if facts_url:
        result["sources"].append(
            {"title": "SEC Company Facts", "url": facts_url, "issuer_cik": cik}
        )
    records = {name: _records(company_facts, name, cutoff) for name in _CONCEPTS}
    scores = []
    quarter_scores = []
    balance_scores = []

    def add(metric, value, explanation, rows, signal=None):
        sources = []
        for row in rows:
            item = {
                key: row[key]
                for key in (
                    "start",
                    "end",
                    "filed",
                    "available_at",
                    "form",
                    "accession",
                    "concept",
                    "unit",
                )
            }
            accession = row.get("accession") or ""
            item["url"] = (
                f"https://www.sec.gov/Archives/edgar/data/{cik}/{accession.replace('-', '')}/{accession}-index.html"
                if cik and re.fullmatch(r"\d{10}-\d{2}-\d{6}", accession)
                else facts_url
            )
            sources.append(item)
        result["metrics"][metric] = value
        result["evidence"].append(
            {
                "metric": metric,
                "value": value,
                "explanation": explanation,
                "source": sources[0] if len(sources) == 1 else sources,
            }
        )
        if signal is not None:
            scores.append(signal)

    revenue = records["revenue"][0] if records["revenue"] else None
    if revenue:
        add(
            "annual_revenue_usd",
            revenue["value"],
            "Reported annual revenue; not a quarterly or year-to-date figure.",
            [revenue],
        )
        current_duration = (_day(revenue["end"]) - _day(revenue["start"])).days
        previous = next(
            (
                r
                for r in records["revenue"][1:]
                if 330 <= (_day(revenue["end"]) - _day(r["end"])).days <= 400
                and abs((_day(r["end"]) - _day(r["start"])).days - current_duration)
                <= 14
            ),
            None,
        )
        if previous and previous["value"] > 0:
            growth = revenue["value"] / previous["value"] - 1
            add(
                "annual_revenue_growth",
                growth,
                "Growth between adjacent, similar-duration annual fiscal periods.",
                [revenue, previous],
                max(-1.0, min(1.0, growth / 0.20)),
            )
            if revenue["concept"] != previous["concept"]:
                result["warnings"].append(
                    "Revenue growth spans a reporting-tag change; inspect the cited filings for accounting comparability."
                )
        elif records["revenue"]:
            result["warnings"].append(
                "No comparable adjacent annual revenue period; revenue growth was not computed."
            )
        income = _matching(records["net_income"], revenue)
        if income and revenue["value"] > 0:
            margin = income["value"] / revenue["value"]
            add(
                "annual_net_margin",
                margin,
                "Annual net income divided by revenue with exactly matching fiscal start/end dates.",
                [income, revenue],
                max(-1.0, min(1.0, margin / 0.20)),
            )
            previous_income = (
                _matching(records["net_income"], previous) if previous else None
            )
            if previous_income and previous_income["value"] > 0:
                add(
                    "annual_net_income_growth",
                    income["value"] / previous_income["value"] - 1,
                    "Year-over-year net income change; omitted when prior profit is zero or negative.",
                    [income, previous_income],
                )
        cash = _matching(records["operating_cash_flow"], revenue)
        if cash:
            add(
                "annual_operating_cash_flow_usd",
                cash["value"],
                "Operating cash flow for the same annual period as revenue.",
                [cash],
                1.0 if cash["value"] > 0 else (-1.0 if cash["value"] < 0 else 0.0),
            )
            if income and income["value"] > 0:
                add(
                    "annual_cash_conversion",
                    cash["value"] / income["value"],
                    "Operating cash flow divided by positive net income for exactly the same annual period.",
                    [cash, income],
                )
    else:
        result["warnings"].append(
            "No supported USD annual revenue fact; other currencies were not converted or treated as USD."
        )
    quarters = {
        name: _records(company_facts, name, cutoff, "quarterly")
        for name in ("revenue", "net_income", "operating_cash_flow")
    }
    quarter = quarters["revenue"][0] if quarters["revenue"] else None
    if quarter:
        add(
            "quarterly_revenue_usd",
            quarter["value"],
            "Reported discrete 60–120-day quarterly revenue. Year-to-date totals and derived Q4 figures are not substituted.",
            [quarter],
        )
        duration = (_day(quarter["end"]) - _day(quarter["start"])).days
        prior_quarter = next(
            (
                r
                for r in quarters["revenue"][1:]
                if 350 <= (_day(quarter["end"]) - _day(r["end"])).days <= 380
                and abs((_day(r["end"]) - _day(r["start"])).days - duration) <= 14
            ),
            None,
        )
        if prior_quarter and prior_quarter["value"] > 0:
            growth = quarter["value"] / prior_quarter["value"] - 1
            add(
                "quarterly_revenue_growth_yoy",
                growth,
                "Year-over-year revenue growth between comparable discrete quarters approximately one fiscal year apart, not sequential-quarter or YTD growth.",
                [quarter, prior_quarter],
            )
            quarter_scores.append(max(-1.0, min(1.0, growth / 0.20)))
            if quarter["concept"] != prior_quarter["concept"]:
                result["warnings"].append(
                    "Quarterly revenue growth spans a reporting-tag change; inspect the cited filings for accounting comparability."
                )
        else:
            result["warnings"].append(
                "No comparable prior-year discrete quarter; quarterly revenue growth was not computed."
            )
        quarter_income = _matching(quarters["net_income"], quarter)
        if quarter_income:
            add(
                "quarterly_net_income_usd",
                quarter_income["value"],
                "Net income with exactly the same discrete-quarter start/end dates as quarterly revenue.",
                [quarter_income],
            )
            if quarter["value"] > 0:
                margin = quarter_income["value"] / quarter["value"]
                add(
                    "quarterly_net_margin",
                    margin,
                    "Discrete quarterly net income divided by revenue for exactly matching dates; annual or YTD net income is never used.",
                    [quarter_income, quarter],
                )
                quarter_scores.append(max(-1.0, min(1.0, margin / 0.20)))
        quarter_cash = _matching(quarters["operating_cash_flow"], quarter)
        if quarter_cash:
            add(
                "quarterly_operating_cash_flow_usd",
                quarter_cash["value"],
                "An explicitly reported operating-cash-flow fact for the exact discrete quarter, not a six- or nine-month total.",
                [quarter_cash],
            )
            quarter_scores.append(
                1.0
                if quarter_cash["value"] > 0
                else (-1.0 if quarter_cash["value"] < 0 else 0.0)
            )
    else:
        result["warnings"].append(
            "No supported discrete USD quarterly revenue fact; annual context is retained without inventing a quarter."
        )
    assets = records["assets"][0] if records["assets"] else None
    if assets and assets["value"] > 0:
        liabilities = _matching(records["liabilities"], assets)
        if liabilities and liabilities["value"] >= 0:
            ratio = liabilities["value"] / assets["value"]
            balance_signal = max(-1.0, min(1.0, (0.70 - ratio) / 0.30))
            balance_fresh = (cutoff.date() - _day(assets["end"])).days <= 200
            add(
                "liabilities_to_assets",
                ratio,
                "Same-date balance-sheet liabilities divided by assets. This is not a debt ratio; industry context matters.",
                [liabilities, assets],
                balance_signal if balance_fresh else None,
            )
            if balance_fresh:
                balance_scores.append(balance_signal)
            else:
                result["warnings"].append(
                    "Balance-sheet period ended more than 200 days ago; leverage is context only and does not contribute to the score."
                )
        equity = _matching(records["equity"], assets)
        if equity:
            add(
                "equity_to_assets",
                equity["value"] / assets["value"],
                "Same-date balance-sheet equity divided by assets; not mixed with an annual flow figure.",
                [equity, assets],
            )
    result["warnings"].append(
        "Industry-specific accounting, issuer-specific custom tags, non-GAAP measures, and price-based valuation are not covered."
    )
    # Operational scores prefer well-covered recent quarters. Annual operating
    # context remains available and is not averaged into that quarterly score.
    quarter_fresh = (
        quarter is not None and (cutoff.date() - _day(quarter["end"])).days <= 200
    )
    annual_fresh = (
        revenue is not None and (cutoff.date() - _day(revenue["end"])).days <= 550
    )
    if quarter_fresh and len(quarter_scores) >= 2:
        selected_scores = quarter_scores + balance_scores
        result["scoring_basis"] = "latest_comparable_discrete_quarter"
        result["scoring_period_end"] = quarter["end"]
    elif annual_fresh and len(scores) >= 2:
        selected_scores = scores
        result["scoring_basis"] = "annual_context"
        result["scoring_period_end"] = revenue["end"]
        if quarter:
            result["warnings"].append(
                "Quarterly scoring coverage is incomplete or older than 200 days; the score uses annual context and must not be treated as a latest-quarter assessment."
            )
    else:
        selected_scores = []
    if revenue and not annual_fresh:
        result["warnings"].append(
            "Latest supported annual revenue period ended more than 550 days ago; a current fundamental score is withheld."
        )
        if quarter_fresh and len(quarter_scores) >= 2:
            result["warnings"][
                -1
            ] = "Annual revenue context ended more than 550 days ago; only the recent well-covered discrete quarter contributes operating signals."
    if quarter and not quarter_fresh:
        result["warnings"].append(
            "Latest supported discrete quarter ended more than 200 days ago; quarterly evidence is context only."
        )
    if selected_scores:
        result["status"] = "ok"
        result["score"] = round(sum(selected_scores) / len(selected_scores), 4)
        result["confidence"] = round(min(0.85, 0.30 + 0.12 * len(selected_scores)), 2)
        tone = (
            "positive"
            if result["score"] > 0.15
            else ("negative" if result["score"] < -0.15 else "mixed")
        )
        basis = (
            "the latest comparable discrete quarter"
            if result["scoring_basis"] == "latest_comparable_discrete_quarter"
            else "annual context"
        )
        result["summary"] = (
            f"SEC accounting evidence is {tone} across {len(selected_scores)} available measures using {basis}; valuation and future stock returns are not established."
        )
    else:
        result["warnings"].append(
            "At least two supported scoring measures and a recent quarterly or annual revenue anchor are required; missing evidence is not neutral evidence."
        )
    return result


def analyze_fundamental(ticker, as_of=None):
    """Fetch/cache SEC Company Facts and return a JSON-safe evidence report."""
    ticker = _normalize_ticker(ticker)
    cutoff = _as_of(as_of)
    try:
        payload, warnings = _load_company_facts(ticker)
        result = analyze_fundamentals(ticker, payload, cutoff)
        result["warnings"].extend(warnings)
        return result
    except (requests.RequestException, RuntimeError, ValueError, KeyError, TypeError):
        result = analyze_fundamentals(ticker, {}, cutoff)
        result.update(
            status="error",
            summary="SEC financial data could not be retrieved or verified; no fundamental score was produced.",
        )
        result["warnings"].append(
            "Check SEC_USER_AGENT, SEC availability, and the raw-facts cache connection."
        )
        return result
