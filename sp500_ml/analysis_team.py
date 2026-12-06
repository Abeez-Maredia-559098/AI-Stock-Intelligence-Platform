"""Three evidence specialists and a reproducible consensus reviewer.

Scores describe the supplied evidence, not calibrated return probabilities.
Reports are informational and do not change models or place trades.
"""

from __future__ import annotations

from collections import OrderedDict
from concurrent.futures import ThreadPoolExecutor
from copy import deepcopy
import json
import math
import threading
import time

import pandas as pd

from .data import _normalize_ticker
from .prediction_store import load_environment

ROLES = ("technical", "fundamental", "sentiment")
_running = threading.BoundedSemaphore(1)
_cache_lock = threading.Lock()
_cache: OrderedDict = OrderedDict()
_CACHE_TTL = 600


class AnalysisBusyError(RuntimeError):
    pass


def _number(value, low, high):
    return (
        isinstance(value, (int, float))
        and not isinstance(value, bool)
        and math.isfinite(value)
        and low <= value <= high
    )


def _unavailable(role, cutoff):
    return {
        "agent": role,
        "status": "error",
        "score": None,
        "confidence": 0.0,
        "summary": f"The {role} evidence could not be loaded.",
        "evidence": [],
        "sources": [],
        "warnings": [
            "This specialist is unavailable; its absence is not a neutral signal."
        ],
        "as_of": cutoff,
        "method": "evidence_unavailable",
    }


def _collect(role, ticker, cutoff):
    try:
        if role == "technical":
            from .technical_agent import analyze_technical

            report = analyze_technical(ticker, as_of=cutoff)
        elif role == "fundamental":
            from .fundamental_agent import analyze_fundamental

            report = analyze_fundamental(ticker, as_of=cutoff)
        else:
            from .sentiment_agent import analyze_sentiment

            report = analyze_sentiment(ticker, as_of=cutoff)
        # Reject malformed/non-finite specialist payloads at the integration boundary.

        json.dumps(report, allow_nan=False)
        if report.get("agent") != role or report.get("status") not in {
            "ok",
            "insufficient_data",
            "error",
        }:
            raise ValueError("Invalid specialist report")
        if report.get("score") is not None and not _number(report["score"], -1, 1):
            raise ValueError("Invalid specialist score")
        if not _number(report.get("confidence"), 0, 1):
            raise ValueError("Invalid evidence coverage")
        report["baseline_score"] = report.get("score")
        report["ai_status"] = "not_requested"
        return report
    except Exception:
        # Do not expose storage credentials, headers, or provider response bodies.

        return _unavailable(role, cutoff)


def combine_reports(reports):
    """Require all specialists; never replace missing evidence with a zero vote."""
    by_role = {r.get("agent"): r for r in reports}
    available = [
        by_role[r]
        for r in ROLES
        if r in by_role
        and by_role[r].get("status") == "ok"
        and _number(by_role[r].get("score"), -1, 1)
        and _number(by_role[r].get("confidence"), 0.25, 1)
    ]
    missing = [r for r in ROLES if r not in {x["agent"] for x in available}]
    verdict = {
        "label": "Insufficient evidence",
        "score": None,
        "coverage": len(available) / 3,
        "missing_agents": missing,
        "disagreement": False,
        "method": "equal_role_evidence_consensus",
        "summary": "A combined outlook requires usable evidence from all three specialists.",
        "score_meaning": "Evidence outlook from -1 to +1; not a return forecast or probability.",
    }
    if missing:
        return verdict
    scores = [r["score"] for r in available]
    positive_votes = 0
    negative_votes = 0
    for score in scores:
        if score >= 0.25:
            positive_votes += 1
        elif score <= -0.25:
            negative_votes += 1

    conflict = positive_votes > 0 and negative_votes > 0
    mean = sum(scores) / 3

    # A directional verdict needs two matching votes and no opposing vote.
    label = "Neutral"
    if positive_votes >= 2 and negative_votes == 0:
        label = "Positive"
    elif negative_votes >= 2 and positive_votes == 0:
        label = "Negative"

    verdict.update(
        label=label,
        score=round(mean, 4),
        disagreement=conflict,
        summary=(
            "The specialists disagree on the direction of the available evidence."
            if conflict
            else f"The three specialist reports indicate a {label.lower()} research outlook."
        ),
    )
    return verdict


def _review_reports(reports, verdict):
    labels = {
        "technical": "Technical",
        "fundamental": "Fundamental",
        "sentiment": "Disclosure sentiment",
    }
    usable = [
        r
        for r in reports
        if r.get("agent") in ROLES
        and r.get("status") == "ok"
        and _number(r.get("score"), -1, 1)
        and _number(r.get("confidence"), 0.25, 1)
    ]
    positive = [labels[r["agent"]] for r in usable if r["score"] >= 0.25]
    negative = [labels[r["agent"]] for r in usable if r["score"] <= -0.25]
    agreements = []
    for names, direction in ((positive, "positive"), (negative, "negative")):
        if len(names) >= 2:
            agreements.append(", ".join(names) + " show " + direction + " evidence.")
    disagreements = (
        [
            "Positive evidence from "
            + ", ".join(positive)
            + " conflicts with negative evidence from "
            + ", ".join(negative)
            + "."
        ]
        if positive and negative
        else []
    )
    limitations = [
        "Technical trends, financial reporting periods, and the 90-day disclosure window cover different horizons.",
        "Rules describe available evidence; they are not calibrated predictions of stock returns.",
    ]
    if verdict["missing_agents"]:
        limitations.append(
            "Usable evidence is missing from: "
            + ", ".join(labels[r] for r in verdict["missing_agents"])
            + "."
        )
    return {
        "summary": verdict["summary"],
        "agreements": agreements,
        "disagreements": disagreements,
        "limitations": limitations,
        "explainer": _explain_disagreement(reports, verdict),
    }


def _explain_disagreement(reports, verdict):
    """Explain the existing vote without changing scores or inferring new facts."""
    by_role = {r.get("agent"): r for r in reports}
    lenses = {
        "technical": "Price trends and trading volume describe how the stock has traded.",
        "fundamental": "Financial statements describe the company's reported business performance.",
        "sentiment": "SEC-filed announcements describe disclosed developments and their wording.",
    }
    perspectives = []
    for role in ROLES:
        row = by_role.get(role, {})
        usable = (
            row.get("status") == "ok"
            and _number(row.get("score"), -1, 1)
            and _number(row.get("confidence"), 0.25, 1)
        )
        score = row["score"] if usable else None
        direction = (
            "Unavailable"
            if score is None
            else (
                "Positive"
                if score >= 0.25
                else "Negative" if score <= -0.25 else "Neutral"
            )
        )
        perspectives.append(
            {
                "agent": role,
                "direction": direction,
                "score": score,
                "lens": lenses[role],
                "finding": (
                    row.get("summary", "")
                    if usable
                    else "Not enough usable evidence to cast a vote."
                ),
            }
        )
    directions = [row["direction"] for row in perspectives]
    if verdict["missing_agents"]:
        state = "incomplete"
        summary = "Missing evidence prevents a complete comparison; unavailable is not the same as neutral."
        decision = "Insufficient evidence: all three specialists must have usable evidence before a combined outlook is given."
    elif verdict["disagreement"]:
        state = "opposed"
        summary = "At least one specialist sees positive evidence and another sees negative evidence."
        decision = "The combined outlook stays Neutral because opposing evidence blocks a directional consensus. A positive or negative average score does not override that rule."
    elif verdict["label"] in {"Positive", "Negative"}:
        state = "consensus"
        summary = "At least two specialists point in the same direction, with none pointing the other way."
        decision = f"The combined outlook is {verdict['label']}. Any neutral specialist neither supports nor opposes that direction."
    else:
        state = "no_consensus"
        summary = (
            "No specialist has a clear positive or negative evidence score."
            if all(d == "Neutral" for d in directions)
            else "There is no direct opposition, but fewer than two specialists support the same direction."
        )
        decision = "The combined outlook stays Neutral because there are not enough matching directional votes."
    return {
        "state": state,
        "summary": summary,
        "decision": decision,
        "perspectives": perspectives,
        "context": "These specialists examine different evidence and time windows. Prices can strengthen while reported finances weaken, for example. These differences do not establish the cause of this report's disagreement or which specialist will be right.",
        "rule": "Scores of +0.25 or more are Positive; -0.25 or less are Negative; scores between them are Neutral. These are evidence scores, not return percentages or chances of success.",
    }


def run_analysis(ticker, as_of=None, *, use_ai=False):
    """Run reproducible specialists without any language-model provider.

    use_ai is accepted only for compatibility with older clients; no value can
    enable an external model call.
    """
    ticker = _normalize_ticker(ticker)
    if not isinstance(use_ai, bool):
        raise ValueError("use_ai must be a boolean")
    stamp = pd.Timestamp.now(tz="UTC") if as_of is None else pd.Timestamp(as_of)
    if pd.isna(stamp):
        raise ValueError("A valid evidence cutoff is required")
    if stamp.tzinfo is None:
        stamp = stamp.tz_localize("UTC")
    if stamp > pd.Timestamp.now(tz="UTC") + pd.Timedelta(seconds=5):
        raise ValueError("The evidence cutoff cannot be in the future")
    cutoff = stamp.tz_convert("UTC").isoformat()
    load_environment()
    key = (ticker, str(as_of) if as_of is not None else "latest")
    with _cache_lock:
        cached = _cache.get(key)
        if cached and time.monotonic() - cached[0] < _CACHE_TTL:
            return {**deepcopy(cached[1]), "cached": True}
    if not _running.acquire(blocking=False):
        raise AnalysisBusyError(
            "A stock analysis is already running. Please try again shortly."
        )
    try:
        with ThreadPoolExecutor(max_workers=3) as pool:
            futures = [pool.submit(_collect, role, ticker, cutoff) for role in ROLES]
            reports = [f.result() for f in futures]
        for report in reports:
            report["ai_status"] = "not_used"
        verdict = combine_reports(reports)
        result = {
            "ticker": ticker,
            "as_of": cutoff,
            "generated_at": pd.Timestamp.now(tz="UTC").isoformat(),
            "mode": "evidence_only",
            "model": None,
            "ai_requested": False,
            "ai_configured": False,
            "agents": reports,
            "verdict": verdict,
            "review": _review_reports(reports, verdict),
            "reviewer_status": "rules_based",
            "cached": False,
            "cache_ttl_seconds": _CACHE_TTL,
            "warnings": [
                "Technical inputs: Yahoo price/volume. Financial and disclosure inputs: SEC.gov only.",
                "SEC disclosure sentiment covers filed announcements, not comprehensive company news.",
                "All three specialists and the combined review use transparent rules. No external language model is called.",
                "Evidence completeness is not a probability of investment success.",
            ],
            "usable_for_training": False,
            "independently_verified": False,
        }
        json.dumps(result, allow_nan=False)
        if verdict["label"] != "Insufficient evidence":
            with _cache_lock:
                _cache[key] = (time.monotonic(), deepcopy(result))
                _cache.move_to_end(key)
                while len(_cache) > 32:
                    _cache.popitem(last=False)
        return result
    finally:
        _running.release()
