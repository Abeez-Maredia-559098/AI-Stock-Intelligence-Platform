"""Dated, retrospective movement explanations; never causal or training labels."""

from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import math
import os
import re

import numpy as np
import pandas as pd

from .cloud_data import read_csv
from .data import _drop_incomplete_session, _normalize_ticker, _ticker_file
from .paths import FUNDAMENTAL_DIR, NEWS_DIR
from .prediction_store import load_environment
from .primary_evidence import (
    fetch_sec_evidence,
    fetch_company_announcements,
    research_window,
)
from .risk import DECLINE_THRESHOLDS, evaluate_risk
from .spikes import evaluate_spikes
from .sessions import utc_now
from .spike_evidence import collect_documents
from .news_sources import publisher_group, publisher_coverage, reddit_discussions

VERSION = "move_reasoning_v2_sources"


def interpret_phase(metrics, evidence):
    """Explain measured relationships without inventing an economic cause."""
    falling = metrics["stockReturn"] < 0
    paragraphs = []
    market = metrics.get("marketReturn")
    if market is None:
        paragraphs.append(
            "Market comparison is missing, so this review cannot separate the stock's move from a broader market move."
        )
    elif falling and market >= 0:
        paragraphs.append(
            "The stock fell while the broad market held steady or rose. A broad-market selloff does not explain this session; company or sector developments need closer examination."
        )
    elif not falling and market < 0:
        paragraphs.append(
            "The stock rose while the broad market fell. Its strength differed from the overall market; the dated company evidence below provides context for that divergence."
        )
    elif falling:
        paragraphs.append(
            "The stock and the broad market both fell. The decline occurred during wider market weakness, although moving together does not establish the cause."
        )
    else:
        paragraphs.append(
            "The stock and the broad market both rose. Part of the background was a rising market, but this alone does not explain the company's gain."
        )
    excess = metrics.get("sectorExcess")
    if excess is not None:
        paragraphs.append(
            "The stock performed worse than its sector benchmark, so the sector's movement alone does not account for its relative weakness."
            if excess < 0
            else (
                "The stock performed better than its sector benchmark, showing relative strength beyond the sector's return."
                if excess > 0
                else "The stock's return matched the sector benchmark over this interval."
            )
        )
    volume = metrics.get("volumeRatio")
    if volume is not None and volume >= 2:
        paragraphs.append(
            "Trading was much heavier than the preceding 20-session average. This shows unusually active participation, but volume alone cannot identify who traded or why."
        )
    elif volume is not None:
        paragraphs.append(
            "Volume did not reach twice its preceding 20-session average. That does not rule out a meaningful announcement or identify the cause of the move."
        )
    candidates = [
        source
        for source in evidence["sources"]
        if source.get("relationship") == "possible_catalyst"
    ]
    if candidates:
        paragraphs.append(
            "The following source excerpts were published during the trading interval and describe possible catalysts. Their timing supports investigating a connection, not a proven cause."
        )
    elif evidence["sources"]:
        paragraphs.append(
            "The available source excerpts provide context, but their timing does not establish what triggered this move. Later reporting and earlier context are identified below."
        )
    else:
        paragraphs.append(
            "No verified catalyst was found in the checked sources. The price pattern can be described, but a company-specific reason cannot be supported from the available evidence."
        )
    selected = sorted(
        evidence["sources"],
        key=lambda source: (
            source.get("relationship") != "possible_catalyst",
            source.get("relationship") == "later_reporting",
            "filing" in source.get("title", "").lower(),
        ),
    )[:2]
    return paragraphs, selected


def news_explanations(phases):
    """Lead with what dated sources reported, not generic price commentary."""
    stories = {}
    for phase in phases:
        sources = sorted(
            phase["evidence"]["sources"],
            key=lambda source: (
                source.get("relationship") != "possible_catalyst",
                source.get("basis") == "headline_only",
                "filing" in source.get("title", "").lower()
                and "attached to" not in source.get("title", "").lower(),
            ),
        )
        for source in sources[:2]:
            excerpt = re.sub(r"\s+", " ", str(source.get("summary", ""))).strip()
            if not excerpt:
                continue
            identity = (source["url"], excerpt.casefold())
            if identity not in stories:
                stories[identity] = {
                    "source": source,
                    "explanation": excerpt,
                    "phases": [],
                }
            stories[identity]["phases"].append(
                {"labels": phase["labels"], "date": phase["date"]}
            )
    return list(stories.values())[:10]


def _prices(ticker):
    return _drop_incomplete_session(
        read_csv(_ticker_file(ticker), parse_dates=["Date"], index_col="Date")
    ).sort_index()


def phase_metrics(prices, previous, day, market=None, sector=None):
    """Exact endpoints; no fill-forward of missing benchmark observations."""
    previous, day = pd.Timestamp(previous), pd.Timestamp(day)
    before = prices.loc[prices.index <= previous]
    selected = prices.loc[previous:day]
    if previous not in prices.index or day not in prices.index:
        raise ValueError("Selected movement endpoints are missing from stored prices")
    close = pd.to_numeric(selected.Close, errors="coerce")
    if not np.isfinite(close).all() or (close <= 0).any():
        raise ValueError("Movement prices are invalid")
    result = {
        "from": previous.date().isoformat(),
        "through": day.date().isoformat(),
        "stockReturn": float(close.iloc[-1] / close.iloc[0] - 1),
        "marketReturn": None,
        "sectorReturn": None,
        "marketExcess": None,
        "sectorExcess": None,
        "volumeRatio": None,
        "priorDailyVolatility": None,
    }
    returns = (
        pd.to_numeric(before.Close, errors="coerce")
        .pct_change(fill_method=None)
        .dropna()
        .tail(60)
    )
    if len(returns) >= 20 and np.isfinite(returns).all():
        result["priorDailyVolatility"] = float(returns.std(ddof=1))
    if "Volume" in prices:
        volumes = pd.to_numeric(before.Volume, errors="coerce").tail(20)
        current = pd.to_numeric(
            pd.Series([prices.loc[day, "Volume"]]), errors="coerce"
        ).iloc[0]
        if (
            len(volumes) == 20
            and np.isfinite(volumes).all()
            and (volumes >= 0).all()
            and volumes.mean() > 0
            and np.isfinite(current)
            and current >= 0
        ):
            result["volumeRatio"] = float(current / volumes.mean())
    for name, frame in (("market", market), ("sector", sector)):
        if frame is None:
            continue
        aligned = pd.to_numeric(frame.Close.reindex(selected.index), errors="coerce")
        if not np.isfinite(aligned).all() or (aligned <= 0).any():
            continue
        result[name + "Return"] = float(aligned.iloc[-1] / aligned.iloc[0] - 1)
        result[name + "Excess"] = result["stockReturn"] - result[name + "Return"]
    return result


def _evidence(ticker, previous, day):
    now = utc_now()
    identity = hashlib.sha256(
        f"{VERSION}:{ticker}:{previous}:{day}".encode()
    ).hexdigest()
    path = NEWS_DIR / "move_reasoning" / f"{identity}.json"
    cache_warning = None
    try:
        if path.exists():
            cached = json.loads(path.read_text())
            age = now - pd.Timestamp(cached["retrievedAt"])
            ttl = (
                pd.Timedelta(hours=6)
                if cached.get("sources")
                else pd.Timedelta(minutes=10)
            )
            if cached.get("version") == VERSION and pd.Timedelta(0) <= age < ttl:
                return {**cached, "cached": True}
    except Exception:
        cache_warning = (
            "Stored evidence could not be read; fresh collection was attempted."
        )
    sources, coverage = [], []
    with collect_documents() as documents:
        for provider, fetch in (
            ("SEC EDGAR", fetch_sec_evidence),
            ("Issuer announcements", fetch_company_announcements),
        ):
            try:
                result = fetch(ticker, previous, day, now.isoformat())
                sources.extend(result["sources"])
                coverage.append(
                    {
                        "provider": provider,
                        **{
                            key: result[key]
                            for key in (
                                "status",
                                "message",
                                "documentsChecked",
                                "truncated",
                            )
                        },
                    }
                )
            except Exception:
                coverage.append(
                    {
                        "provider": provider,
                        "status": "unavailable",
                        "message": "Source collection failed; no evidence was inferred.",
                        "documentsChecked": 0,
                        "truncated": False,
                    }
                )
    headlines = []
    if os.environ.get("FINNHUB_API_KEY", "").strip():
        try:
            from .finnhub_news import fetch_company_news_range
            from .spike_research import classify_sources
            from .news_analysis import _company_aliases

            start, end = research_window(previous, day)
            headlines = fetch_company_news_range(
                ticker, start, end, os.environ["FINNHUB_API_KEY"]
            )
            news = classify_sources(
                headlines, _company_aliases(ticker), previous, day, now.isoformat()
            )
            for source in news:
                source["publicationPrecision"] = "timestamp"
                # The existing collector's link detector is rise-specific;
                # never reuse it as a causal label for either direction.
                source["reportedLink"] = False
            sources.extend(news)
            coverage.append(
                {
                    "provider": "Finnhub",
                    "status": "ok" if headlines else "empty",
                    "message": "Provider excerpts / headlines; historical availability is not guaranteed.",
                    "documentsChecked": len(headlines),
                    "truncated": True,
                }
            )
        except Exception:
            coverage.append(
                {
                    "provider": "Finnhub",
                    "status": "unavailable",
                    "message": "Configured news source was unavailable; SEC and issuer research remain separate.",
                    "documentsChecked": 0,
                    "truncated": False,
                }
            )
    else:
        coverage.append(
            {
                "provider": "Finnhub",
                "status": "not_configured",
                "message": "Optional FINNHUB_API_KEY is not configured. No media coverage was inferred.",
                "documentsChecked": 0,
                "truncated": False,
            }
        )
    feed_status = next(
        row["status"] for row in coverage if row["provider"] == "Finnhub"
    )
    coverage.extend(
        publisher_coverage(
            headlines, bool(os.environ.get("FINNHUB_API_KEY", "").strip()), feed_status
        )
    )
    # Filing exhibits and their parent are one disclosure, not independent votes.
    unique = {}
    for source in sources:
        if not re.match(r"^https://", source.get("url", "")):
            continue
        group = (
            re.sub(r"/[^/]+$", "", source["url"])
            if source.get("basis") == "sec_filing"
            else source["url"]
        )
        if group not in unique or "attached to" in source.get("title", "").lower():
            unique[group] = source
    found = len(unique)
    available = list(unique.values())
    preferred = []
    for publisher in ("Reuters", "Bloomberg"):
        match = next(
            (row for row in available if publisher_group(row) == publisher), None
        )
        if match:
            preferred.append(match)
    sources = (preferred + [row for row in available if row not in preferred])[:8]
    for source in sources:
        source["publisherGroup"] = publisher_group(source)
        source["deliveryProvider"] = (
            "Finnhub"
            if source.get("basis") in {"provider_excerpt", "headline_only"}
            else "Original source"
        )
        source["relationship"] = (
            "possible_catalyst"
            if source.get("basis") != "headline_only"
            and source.get("publicationPrecision") == "timestamp"
            and source.get("timing") == "during_move"
            else (
                "later_reporting"
                if source.get("timing") == "after_close"
                or source.get("contextPhase") == "later_reporting"
                else (
                    "earlier_context"
                    if source.get("contextPhase") == "earlier_context"
                    else "timing_unresolved"
                )
            )
        )
    result = {
        "version": VERSION,
        "retrievedAt": now.isoformat(),
        "window": dict(zip(("from", "through"), research_window(previous, day))),
        "sources": sources,
        "sourcesFound": found,
        "sourcesOmitted": max(0, found - len(sources)),
        "coverage": coverage,
        "cached": False,
        "warning": cache_warning,
    }
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        if documents or headlines:
            archive = (
                NEWS_DIR / "move_reasoning_documents" / f"{identity}.{now.value}.json"
            )
            archive.parent.mkdir(parents=True, exist_ok=True)
            archive.write_text(
                json.dumps(
                    {
                        "version": VERSION,
                        "ticker": ticker,
                        "eventDate": day,
                        "retrievedAt": now.isoformat(),
                        "documents": documents,
                        "headlines": headlines,
                    },
                    allow_nan=False,
                )
            )
        path.write_text(json.dumps(result, allow_nan=False))
    except Exception:
        result["warning"] = (
            "Evidence is shown, but caching failed; a later request may need to collect it again."
        )
    return result


def explain_move(ticker, kind, date, years=5, threshold=0.2):
    load_environment()
    ticker = _normalize_ticker(ticker)
    if (
        kind not in {"incline", "decline"}
        or not isinstance(date, str)
        or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date)
    ):
        raise ValueError("Select an incline or decline date in YYYY-MM-DD format")
    if (
        type(years) is not int
        or years not in {0, 1, 3, 5, 10}
        or threshold not in DECLINE_THRESHOLDS
    ):
        raise ValueError("Unsupported history window or decline threshold")
    prices = _prices(ticker)
    phases = []
    if kind == "incline":
        event = next(
            (
                row
                for row in evaluate_spikes(prices, years)["events"]
                if row["date"] == date
            ),
            None,
        )
        if not event:
            raise ValueError(
                "The selected date is not a detected incline in the saved history"
            )
        phases = [("Incline", event["previousDate"], date)]
        start, end = event["previousDate"], date
    else:
        event = next(
            (
                row
                for row in evaluate_risk(prices, years, threshold)["events"]
                if row["startDate"] == date
            ),
            None,
        )
        if not event:
            raise ValueError(
                "The selected date is not a detected decline in the selected history"
            )
        start, end = (
            event["peakDate"],
            event["recoveryDate"] or prices.index[-1].date().isoformat(),
        )
        phases = [("Onset", event["peakDate"], date)]
        losses = (
            prices.Close.pct_change(fill_method=None)
            .loc[date : event["troughDate"]]
            .nsmallest(3)
        )
        days = [
            ("Major drop", stamp.date().isoformat())
            for stamp, change in losses.items()
            if math.isfinite(change) and change < 0
        ]
        days += [("Trough", event["troughDate"])]
        if event["recoveryDate"]:
            days.append(("Recovery", event["recoveryDate"]))
        for label, day in days:
            position = prices.index.get_loc(pd.Timestamp(day))
            if position > 0:
                phases.append(
                    (label, prices.index[position - 1].date().isoformat(), day)
                )
    grouped = {}
    for label, previous, day in phases:
        grouped.setdefault((previous, day), []).append(label)
    market = sector = None
    warnings = []
    try:
        market = prices if ticker == "SPY" else _prices("SPY")
    except Exception:
        warnings.append("SPY price comparison is unavailable.")
    sector_name = sector_etf = None
    try:
        mapping = json.loads((FUNDAMENTAL_DIR / "sector_map.json").read_text()).get(
            ticker, {}
        )
        sector_name, sector_etf = mapping.get("sector"), mapping.get("etf")
        if sector_etf and re.fullmatch(r"XL[A-Z]", sector_etf):
            sector = _prices(sector_etf)
    except Exception:
        warnings.append("Sector price comparison is unavailable.")

    def phase(item):
        (previous, day), labels = item
        evidence = _evidence(ticker, previous, day)
        discussion = reddit_discussions(
            ticker, evidence["window"]["from"], evidence["window"]["through"]
        )
        candidates = [
            row
            for row in evidence["sources"]
            if row["relationship"] == "possible_catalyst"
        ]
        metrics = phase_metrics(prices, previous, day, market, sector)
        explanation_paragraphs, explanation_sources = interpret_phase(metrics, evidence)
        observations = [
            f"The stock moved {metrics['stockReturn']:+.1%} during this interval."
        ]
        if metrics["marketExcess"] is not None:
            observations.append(
                f"Its return was {metrics['marketExcess'] * 100:+.1f} percentage points relative to SPY."
            )
        if metrics["volumeRatio"] is not None:
            observations.append(
                f"Trading volume was {metrics['volumeRatio']:.2f} times the prior 20-session average."
            )
        if candidates:
            topics = sorted(
                {
                    topic
                    for source in candidates
                    for topic in source.get("categories", [])
                }
            )
            explanation = f"Dated disclosures about {', '.join(topics) or 'company developments'} coincide with this trading interval. They are possible catalysts; neither causation nor impact direction is established."
        elif evidence["sources"]:
            explanation = "Related documents were found, but their timing does not establish a catalyst for this move."
        else:
            explanation = "No verified catalyst was identified in the checked sources. This does not establish that no news occurred."
        return {
            "labels": labels,
            "date": day,
            "metrics": metrics,
            "evidence": evidence,
            "communityDiscussion": discussion,
            "explanation": explanation_paragraphs,
            "explanationSources": explanation_sources,
            "strength": (
                "Dated source context"
                if candidates
                else (
                    "Timing unresolved / contextual evidence"
                    if evidence["sources"]
                    else "No verified catalyst found"
                )
            ),
            "reasoning": " ".join(observations + [explanation]),
        }

    # Bounded parallel collection; SEC download rate limits remain enforced.
    with ThreadPoolExecutor(max_workers=2) as pool:
        reports = list(
            pool.map(phase, sorted(grouped.items(), key=lambda item: item[0][1]))
        )
    if kind == "decline":
        overview = [
            f"This was a peak-to-trough decline, not a single-day loss. The stock lost {abs(event['decline']):.1%} from its prior peak before reaching its lowest point.",
            (
                f"It subsequently regained its prior peak after {event['daysUnderwater']:,} calendar days. The full-period stock return includes that rebound, so it can be positive even after a deep decline."
                if event["recoveryDate"]
                else "It had not regained its prior peak by the end of this dataset. The full-period return and maximum decline describe different parts of the episode."
            ),
            "A long decline can have several drivers. The phase explanations below separate the initial fall, major drop days, the trough and any recovery; no single headline is assumed to explain the entire episode.",
        ]
    else:
        overview = [
            "This was a single-session price increase. The explanation below compares it with the market and sector, then identifies what the dated sources actually reported."
        ]
    return {
        "version": VERSION,
        "ticker": ticker,
        "kind": kind,
        "date": date,
        "asOf": prices.index[-1].date().isoformat(),
        "sector": sector_name,
        "sectorETF": sector_etf,
        "eventMove": event["return"] if kind == "incline" else event["decline"],
        "period": phase_metrics(prices, start, end, market, sector),
        "overview": overview,
        "newsExplanation": news_explanations(reports),
        "phases": reports,
        "recovered": bool(event.get("recoveryDate")) if kind == "decline" else None,
        "warnings": warnings,
        "method": "Source-grounded extractive research; no external language model is called.",
        "limits": [
            "Retrospective context, not causal proof or a stock-return prediction. Retrieved now; never used as historical training labels.",
            "Each phase checks a bounded window: up to seven calendar days before and three after the event, at most three SEC reports and two exhibits per report. Later reporting is labeled separately.",
            "SEC acceptance time can follow the original announcement. Date-only sources cannot establish intraday timing. A matched topic does not establish the direction of its impact.",
            "Direct issuer archives cover only supported companies; SEC exhibits provide broader issuer coverage. Optional configured media sources provide excerpts or headlines, not comprehensive news, analyst, or social-media coverage.",
            "Sector comparison uses the current sector mapping, which may differ from historical classification. Excess returns are arithmetic differences, not causal attribution.",
            "Major drops are the three largest daily losses before the selected trough. A long decline can have additional catalysts outside these sampled windows.",
        ],
    }
