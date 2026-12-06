"""SEC-filed announcement evidence and a transparent disclosure-tone baseline.

This module does not measure general news/social sentiment. Its lexical score is
an evidence aid for the separately configured language-model specialist, not an
AI prediction or a probability of a stock-price move.
"""

from __future__ import annotations

import copy
import json
import re
import threading
import time
from urllib.parse import urljoin, urlparse

from lxml import etree, html
import pandas as pd

from .data import _normalize_ticker
from .fundamentals import _get_sec_user_agent
from .primary_evidence import PrimaryEvidenceError, _download

_CACHE: dict[str, tuple[float, bytes]] = {}
_CACHE_LOCK = threading.Lock()
MAX_FILINGS = 6
# Allow quarterly reports to remain available across 13-week quarters and filing delays.

LOOKBACK_DAYS = 120
_FORMS = {"8-K", "8-K/A", "6-K", "6-K/A"}
_POSITIVE = (
    (
        "raised_guidance",
        r"\b(?:raised?|increased?)\s+(?:its\s+|the\s+)?(?:full[- ]year\s+|annual\s+)?(?:guidance|outlook)\b",
    ),
    (
        "dividend_increase",
        r"\b(?:raised?|increased?)\s+(?:its\s+|the\s+)?(?:quarterly\s+)?dividend\b",
    ),
    (
        "revenue_growth",
        r"\b(?:revenue|sales)\s+(?:(?:was|were)\s+)?(?:increased?|grew|rose)\b",
    ),
    ("record_revenue", r"\brecord\s+(?:quarterly\s+|annual\s+)?revenue\b"),
    (
        "earnings_growth",
        r"\b(?:net income|earnings per share|operating income)\s+(?:increased?|grew|rose)\b",
    ),
)
_NEGATIVE = (
    (
        "lowered_guidance",
        r"\b(?:lowered?|reduced?|cut)\s+(?:its\s+|the\s+)?(?:full[- ]year\s+|annual\s+)?(?:guidance|outlook)\b",
    ),
    (
        "revenue_decline",
        r"\b(?:revenue|sales)\s+(?:(?:was|were)\s+)?(?:decreased?|declined?|fell)\b",
    ),
    (
        "earnings_decline",
        r"\b(?:net income|earnings per share|operating income)\s+(?:decreased?|declined?|fell)\b",
    ),
    ("material_weakness", r"\bmaterial weakness(?:es)?\b"),
    ("going_concern", r"\bsubstantial doubt\b.{0,100}\b(?:going concern|continue)\b"),
    (
        "bankruptcy",
        r"\b(?:filed|filing)\s+(?:for\s+)?(?:chapter\s+(?:7|11)|bankruptcy)\b",
    ),
    (
        "dividend_suspension",
        r"\b(?:suspended?|eliminated?)\s+(?:its\s+|the\s+)?(?:quarterly\s+)?dividend\b",
    ),
)
# Restrict comparisons to their own clause and metric. An amount followed by
# "up/down" must contain a numeric change, not promotional adjectives.

_COMPARISON_METRICS = r"(?:revenue|revenues|sales|net income|(?:diluted |adjusted )?earnings per share|EPS|operating income)"
_COMPARISON_GAP = rf"(?:(?!\b{_COMPARISON_METRICS}\b)(?:[^.;!?\n]|\.(?=\d))){{0,140}}?"
_NUMERIC_CHANGE = r"\s+(?:by\s+)?(?:approximately\s+|about\s+)?\d+(?:\.\d+)?\s*(?:%|percent|basis points)"
_POSITIVE += (
    (
        "reported_growth",
        rf"\b{_COMPARISON_METRICS}\b{_COMPARISON_GAP}(?:\bup|\ban increase of|\bgrowth of){_NUMERIC_CHANGE}",
    ),
)
_NEGATIVE += (
    (
        "reported_decline",
        rf"\b{_COMPARISON_METRICS}\b{_COMPARISON_GAP}(?:\bdown|\ba decrease of|\ba decline of){_NUMERIC_CHANGE}",
    ),
)
_NEGATION = re.compile(
    r"\b(?:no|not|never|without|neither|denies?|denied|absence of)\b", re.I
)
_UNCERTAIN = re.compile(
    r"\b(?:may|might|could|would|will|expected|projected|forecast|hypothetical|risk factors?|forward[- ]looking|if|expects?|anticipates?)\b",
    re.I,
)
_SUBSTANTIVE = re.compile(
    r"\b(?:revenue|sales|earnings|guidance|outlook|net income|dividend|announc\w*|agreement|acquisit\w*|appoint\w*|resign\w*|merger|litigat\w*|material weakness|going concern|bankrupt\w*|cyber\w*|production|contract|launch\w*|approval|clinical|shareholder meeting)\b",
    re.I,
)


def _amount_comparisons(sentence):
    """Compare explicit reported dollar amounts, never targets or estimates."""
    if re.search(
        r"guidance|outlook|estimated|preliminary|projected|forecast|\bexpects?\b|\bwill\b",
        sentence,
        re.I,
    ):
        return []
    pattern = re.compile(
        r"\b(?P<metric>(?:net )?sales|revenues?|net income|operating income)\b"
        r"[^$;!?\n]{0,100}?\$\s*(?P<current>\d[\d,]*(?:\.\d+)?)\s*(?P<unit>billion|million|thousand)\b"
        r"[^$;!?\n]{0,100}?\b(?:versus|compared (?:with|to))\s+\$\s*(?P<prior>\d[\d,]*(?:\.\d+)?)\s*(?P<prior_unit>billion|million|thousand)\b",
        re.I,
    )
    results = []
    for match in pattern.finditer(sentence):
        if match["unit"].lower() != match["prior_unit"].lower():
            continue
        current, prior = (
            float(match[name].replace(",", "")) for name in ("current", "prior")
        )
        if prior <= 0 or current == prior:
            continue
        results.append(("reported_amount_comparison", 1 if current > prior else -1))
    return results


def _stamp(value):
    stamp = pd.Timestamp(value)
    return stamp.tz_localize("UTC") if stamp.tzinfo is None else stamp.tz_convert("UTC")


def _sec_url(url):
    try:
        p = urlparse(url)
        return (
            p.scheme == "https"
            and p.hostname in {"www.sec.gov", "data.sec.gov"}
            and p.port in (None, 443)
            and not p.username
            and not p.password
            and not p.fragment
        )
    except (TypeError, ValueError):
        return False


def _cached_download(url, headers, ttl=900):
    if not _sec_url(url):
        raise PrimaryEvidenceError(
            "unavailable", "Only original SEC.gov sources are allowed."
        )
    with _CACHE_LOCK:
        cached = _CACHE.get(url)
        if cached and cached[0] > time.monotonic():
            return cached[1]
    body = _download(url, headers)
    with _CACHE_LOCK:
        # Bounded process-local cache; never writes to a local data directory.

        if len(_CACHE) >= 64:
            _CACHE.pop(next(iter(_CACHE)))
        while (
            _CACHE
            and sum(len(item[1]) for item in _CACHE.values()) + len(body)
            > 32 * 1024 * 1024
        ):
            _CACHE.pop(next(iter(_CACHE)))
        _CACHE[url] = (time.monotonic() + ttl, body)
    return body


def _json(url, headers, ttl=900):
    value = json.loads(_cached_download(url, headers, ttl))
    if not isinstance(value, dict):
        raise ValueError("SEC metadata must be an object")
    return value


def _table_comparisons(tree):
    """Recognize only explicit, internally consistent annual result comparisons."""
    comparisons = []
    for table in tree.xpath("//table"):
        table_text = table.text_content()
        if not re.search(r"\bended\b", table_text, re.I) or re.search(
            r"guidance|forecast|projected|forward[- ]looking|hypothetical",
            table_text,
            re.I,
        ):
            continue
        rows = table.xpath("./tr|./tbody/tr|./thead/tr")
        header = None
        for row in rows:
            cells = [
                re.sub(r"\s+", " ", cell.text_content()).strip()
                for cell in row.xpath("./td|./th")
            ]
            cells = [cell for cell in cells if cell]
            joined = " ".join(cells)
            years = re.findall(r"\b20\d{2}\b", joined)
            if (
                re.search(r"%\s*Change", joined, re.I)
                and len(years) >= 2
                and int(years[0]) == int(years[1]) + 1
            ):
                header = years[:2]
                continue
            if (
                not header
                or len(cells) < 4
                or not re.fullmatch(
                    r"Revenue|Revenues|Net Income|Operating Income|Diluted (?:EPS|earnings per share)",
                    cells[0],
                    re.I,
                )
            ):
                continue
            # The first three values must be current, prior, and a stated %
            # change. Separate currency/sign cells are joined before parsing.

            values = " ".join(cells[1:])
            match = re.match(
                r"\$?\s*([\d,]+(?:\.\d+)?)\s+\$?\s*([\d,]+(?:\.\d+)?)\s+(\(?-?\d+(?:\.\d+)?\)?)\s*%",
                values,
            )
            if not match:
                continue
            current, prior = (
                float(value.replace(",", "")) for value in match.group(1, 2)
            )
            change = float(match[3].replace("(", "-").replace(")", ""))
            if (
                prior <= 0
                or change == 0
                or abs((current / prior - 1) * 100 - change) > 1
            ):
                continue
            comparisons.append(
                f"Reported table comparison: {cells[0]} was {current:g} in {header[0]} versus {prior:g} in {header[1]}, {'up' if change > 0 else 'down'} {abs(change):g} percent."
            )
    return comparisons


def _document_text(body):
    tree = html.fromstring(body, parser=html.HTMLParser(encoding="utf-8"))
    for node in tree.xpath(
        "//script|//style|//*[local-name()='ix:header' or local-name()='ix:hidden' or local-name()='header' and namespace-uri()='http://www.xbrl.org/2013/inlineXBRL']"
    ):
        node.drop_tree()
    # Keep paragraph/table boundaries so adjacent HTML elements cannot merge
    # an actual result with a separate conditional or safe-harbor paragraph.

    for node in tree.xpath("//p|//div|//tr|//h1|//h2|//h3|//h4|//li|//br"):
        node.tail = "\n" + (node.tail or "")
    text = "\n".join(
        re.sub(r"\s+", " ", line).strip()
        for line in tree.text_content().splitlines()
        if line.strip()
    )
    # Boilerplate conditional risks are not actual announcements. Keep company
    # content preceding the standard safe-harbor section for this baseline.

    text = re.split(
        r"forward[- ]looking statements|safe harbor statement|cautionary note regarding",
        text,
        maxsplit=1,
        flags=re.I,
    )[0]
    comparisons = _table_comparisons(tree)
    return text + ("\n" + "\n".join(comparisons) if comparisons else ""), tree


def _fetch_filings(ticker, cutoff):
    ua = _get_sec_user_agent()
    if not ua:
        raise PrimaryEvidenceError(
            "not_configured",
            "Configure SEC_USER_AGENT before requesting SEC announcements.",
        )
    headers = {"User-Agent": ua, "Accept-Encoding": "gzip, deflate"}
    mapping = _json("https://www.sec.gov/files/company_tickers.json", headers, 86400)
    company = next(
        (
            r
            for r in mapping.values()
            if isinstance(r, dict)
            and str(r.get("ticker", "")).upper().replace(".", "-") == ticker
        ),
        None,
    )
    if company is None:
        raise PrimaryEvidenceError(
            "not_listed", "No SEC issuer mapping was found for this ticker."
        )
    cik = int(company["cik_str"])
    if not 0 < cik < 10**10:
        raise ValueError("Invalid SEC issuer identifier")
    metadata_url = f"https://data.sec.gov/submissions/CIK{cik:010d}.json"
    recent = _json(metadata_url, headers).get("filings", {}).get("recent", {})
    rows = []
    for i, form in enumerate(recent.get("form", [])):
        if form not in _FORMS:
            continue
        row = {
            k: values[i]
            for k, values in recent.items()
            if isinstance(values, list) and len(values) > i
        }
        try:
            # SEC acceptance time is availability, not the issuer's original
            # press-release publication time. Date-only fallback is conservative.

            accepted = row.get("acceptanceDateTime")
            available = (
                _stamp(accepted)
                if accepted
                else _stamp(row["filingDate"]) + pd.Timedelta(days=1)
            )
        except (ValueError, TypeError, KeyError):
            continue
        if cutoff - pd.Timedelta(days=LOOKBACK_DAYS) <= available <= cutoff:
            rows.append((available, row))
    rows.sort(key=lambda pair: pair[0], reverse=True)
    warnings = [
        f"SEC-only disclosure coverage: at most {MAX_FILINGS} current reports and two linked announcement exhibits per report over {LOOKBACK_DAYS} days; this is not complete company news coverage."
    ]
    if len(rows) > MAX_FILINGS:
        warnings.append(
            f"Only {MAX_FILINGS} of {len(rows)} recent current reports were sampled."
        )
    # Reserve space for recent results reports. Busy issuers can otherwise
    # crowd earnings out with financing, appointments, and routine notices.

    earnings = [
        pair for pair in rows if re.search(r"\b2\.02\b", str(pair[1].get("items", "")))
    ][:2]
    sampled = list(earnings)
    sampled.extend(pair for pair in rows if pair not in sampled)
    sampled = sorted(sampled[:MAX_FILINGS], key=lambda pair: pair[0], reverse=True)
    documents = []
    for available, row in sampled:
        accession = row.get("accessionNumber", "")
        primary = row.get("primaryDocument", "")
        if not re.fullmatch(r"\d{10}-\d{2}-\d{6}", accession) or not re.fullmatch(
            r"[A-Za-z0-9_.-]+", primary
        ):
            warnings.append(
                "A filing had an unsupported document identifier and was skipped."
            )
            continue
        base = f"https://www.sec.gov/Archives/edgar/data/{cik}/{accession.replace('-', '')}/"
        url = base + primary
        common = {
            "form": row["form"],
            "filing_date": row.get("filingDate"),
            "acceptance_datetime": available.isoformat(),
            "accession_number": accession,
        }
        try:
            body = _cached_download(url, headers, 86400)
            text, tree = _document_text(body)
            documents.append(
                {
                    **common,
                    "url": url,
                    "text": text,
                    "description": f"{row['form']} current report",
                }
            )
            exhibits = []
            for anchor in tree.xpath("//a[@href]"):
                href = urljoin(url, anchor.get("href"))
                description = re.sub(r"\s+", " ", anchor.getparent().text_content())[
                    :400
                ]
                if (
                    href != url
                    and href.startswith(base)
                    and _sec_url(href)
                    and re.search(
                        r"99[._-]?1|earnings|press release",
                        href + " " + description,
                        re.I,
                    )
                    and href not in exhibits
                ):
                    exhibits.append(href)
            for href in exhibits[:2]:
                try:
                    text, _ = _document_text(_cached_download(href, headers, 86400))
                    documents.append(
                        {
                            **common,
                            "url": href,
                            "text": text,
                            "description": f"Announcement exhibit to {row['form']}",
                        }
                    )
                except (PrimaryEvidenceError, ValueError, etree.ParserError):
                    warnings.append(
                        "An SEC announcement exhibit was unavailable; coverage is incomplete."
                    )
        except (PrimaryEvidenceError, ValueError, etree.ParserError):
            warnings.append(
                "An SEC current-report document was unavailable; coverage is incomplete."
            )
    return documents, warnings, metadata_url


def analyze_sentiment(ticker, as_of=None, *, filings=None):
    """Analyze SEC disclosure tone; ``filings`` optionally injects SEC documents.

    Confidence expresses evidence coverage only, never prediction probability.
    Filing existence and form type do not themselves create a sentiment score.
    """
    ticker = _normalize_ticker(ticker)
    cutoff = _stamp(as_of if as_of is not None else pd.Timestamp.now(tz="UTC"))
    result = {
        "agent": "sentiment",
        "ticker": ticker,
        "status": "insufficient_data",
        "score": None,
        "confidence": 0.0,
        "text_available": False,
        "summary": "No sufficient directional evidence from SEC-filed announcement text.",
        "method": "transparent SEC disclosure-tone rules; not a language-model analysis",
        "evidence": [],
        "metrics": {"documents_analyzed": 0},
        "sources": [],
        "warnings": [
            "SEC-filed announcements do not cover all press releases, media news, or investor sentiment; filing time can follow the original announcement."
        ],
        "as_of": cutoff.isoformat(),
    }
    try:
        if filings is None:
            filings, warnings, metadata_url = _fetch_filings(ticker, cutoff)
            result["warnings"].extend(warnings)
            result["sources"].append(
                {
                    "url": metadata_url,
                    "publisher": "SEC EDGAR",
                    "description": "Issuer submissions metadata",
                }
            )
        elif not isinstance(filings, list):
            raise ValueError("Filings must be a list")
        seen_urls, seen_sentences = set(), set()
        signs = []
        checked = ignored = 0
        accessions = set()
        for filing in filings[: MAX_FILINGS * 3]:
            url = filing.get("url", "")
            if (
                filing.get("form") not in _FORMS
                or not _sec_url(url)
                or url in seen_urls
            ):
                ignored += 1
                continue
            try:
                accepted = filing.get("acceptance_datetime") or filing.get(
                    "acceptanceDateTime"
                )
                available = (
                    _stamp(accepted)
                    if accepted
                    else _stamp(filing["filing_date"]) + pd.Timedelta(days=1)
                )
            except (ValueError, TypeError, KeyError):
                ignored += 1
                continue
            if not cutoff - pd.Timedelta(days=LOOKBACK_DAYS) <= available <= cutoff:
                ignored += 1
                continue
            text = str(filing.get("text") or "")
            text, _ = (
                _document_text(text.encode("utf-8"))
                if text.strip().startswith("<")
                else (
                    "\n".join(
                        re.sub(r"\s+", " ", line).strip()
                        for line in text.splitlines()
                        if line.strip()
                    ),
                    None,
                )
            )
            text = re.split(
                r"forward[- ]looking statements|safe harbor statement|cautionary note regarding",
                text,
                maxsplit=1,
                flags=re.I,
            )[0]
            if len(text) < 80 or not _SUBSTANTIVE.search(text):
                ignored += 1
                continue
            seen_urls.add(url)
            checked += 1
            accession = filing.get("accession_number") or filing.get("accessionNumber")
            if accession:
                accessions.add(accession)
            source = {
                "url": url,
                "publisher": "SEC EDGAR",
                "form": filing["form"],
                "accession_number": accession,
                "available_at": available.isoformat(),
                "description": filing.get("description", "SEC current-report document"),
            }
            result["sources"].append(source)
            sentences = re.split(r"\n+|(?<=[.!?])\s+", text)
            document_signals = 0
            for sentence in sentences:
                normalized = sentence.casefold().strip()
                if normalized in seen_sentences or _UNCERTAIN.search(sentence):
                    continue
                sentence_signs = set()
                for sign, rules in ((1, _POSITIVE), (-1, _NEGATIVE)):
                    matched_labels = set()
                    for label, pattern in rules:
                        if label.startswith("reported_") and matched_labels:
                            continue
                        match = re.search(pattern, sentence, re.I)
                        if not match:
                            continue
                        prefix = " ".join(sentence[: match.start()].split()[-5:])
                        suffix = " ".join(sentence[match.end() :].split()[:4])
                        if _NEGATION.search(prefix) or (
                            label == "material_weakness"
                            and re.search(
                                r"(?:was|were|is|are)\s+not\b|(?:has|have)\s+not\s+been\b|(?:has|have)\s+been\s+(?:remediated|resolved)",
                                suffix,
                                re.I,
                            )
                        ):
                            continue
                        signs.append(sign)
                        sentence_signs.add(sign)
                        matched_labels.add(label)
                        document_signals += 1
                        quote = " ".join(sentence.split()[:45])[:350]
                        result["evidence"].append(
                            {
                                "metric": label,
                                "value": sign,
                                "explanation": quote,
                                "source": url,
                                "available_at": available.isoformat(),
                            }
                        )
                if not _NEGATION.search(sentence):
                    for label, sign in _amount_comparisons(sentence):
                        if sign in sentence_signs:
                            continue
                        signs.append(sign)
                        sentence_signs.add(sign)
                        document_signals += 1
                        result["evidence"].append(
                            {
                                "metric": label,
                                "value": sign,
                                "explanation": sentence[:500],
                                "source": url,
                                "available_at": available.isoformat(),
                            }
                        )
                seen_sentences.add(normalized)
                if document_signals >= 6:
                    break
            # Excerpts remain available to the language-model specialist even
            # when the small baseline lexicon cannot establish a direction.

            relevant = [
                s
                for s in sentences
                if re.search(
                    r"revenue|results|earnings|guidance|announc|agreement|dividend|acquis|material|loss|income",
                    s,
                    re.I,
                )
                and not _UNCERTAIN.search(s)
            ]
            excerpt = " ".join(relevant[:4])[:1600] or text[:1000]
            result["evidence"].append(
                {
                    "metric": "filing_excerpt",
                    "value": None,
                    "explanation": excerpt,
                    "source": url,
                    "available_at": available.isoformat(),
                }
            )
        result["text_available"] = bool(checked)
        result["metrics"] = {
            "documents_checked": checked,
            "documents_analyzed": checked,
            "filings_checked": len(accessions),
            "ignored_documents": ignored,
            "positive_signals": signs.count(1),
            "negative_signals": signs.count(-1),
            "lookback_days": LOOKBACK_DAYS,
            "latest_directional_at": max(
                (
                    e["available_at"]
                    for e in result["evidence"]
                    if e.get("value") in (-1, 1)
                ),
                default=None,
            ),
        }
        if checked:
            result["confidence"] = round(
                min(
                    0.65,
                    0.15 + 0.1 * max(1, len(accessions)) + 0.025 * min(8, len(signs)),
                ),
                3,
            )
        if signs:
            score = sum(signs) / len(signs)
            result.update(
                status="ok",
                score=round(score, 4),
                summary=f"SEC-filed disclosure tone is {'positive' if score > 0 else 'negative' if score < 0 else 'mixed'} in the sampled text ({len(signs)} directional rule matches). This is not a forecast of price movement.",
            )
        elif checked:
            result["summary"] = (
                "SEC filing text was retrieved, but the transparent rules found no reliable directional tone. Source excerpts remain available for review; absence of matches is not neutral sentiment."
            )
            result["warnings"].append(
                "Substantive text is available, but the limited rule lexicon did not establish sentiment; review the source excerpts."
            )
        else:
            result["warnings"].append(
                "No accessible, eligible current-report text was available in the analysis window."
            )
        if ignored:
            result["warnings"].append(
                "Some supplied documents were excluded because they were duplicate, non-SEC, unsupported, unavailable, undated, outside the window, or not yet available."
            )
    except (
        PrimaryEvidenceError,
        ValueError,
        TypeError,
        KeyError,
        AttributeError,
        etree.ParserError,
        json.JSONDecodeError,
    ):
        result.update(
            status="error",
            summary="SEC announcement evidence could not be retrieved or parsed. No sentiment score was inferred.",
            confidence=0.0,
        )
        result["warnings"].append(
            "Check SEC_USER_AGENT configuration and SEC access; no external news source was substituted."
        )
    return copy.deepcopy(result)
