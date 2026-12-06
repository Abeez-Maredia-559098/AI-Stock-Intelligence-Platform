"""Explain a simulated trade's position-balance effects without inventing price forecasts."""

from datetime import date, datetime
from zoneinfo import ZoneInfo

POSITION_WARNING_PCT = 30.0  # Application review threshold, not a regulatory limit.
MAX_PRICE_AGE_DAYS = 7


def assess_trade(before, after, trade, *, today=None):
    today = today or datetime.now(ZoneInfo("America/New_York")).date()
    old = before["holdings"]
    new = after["holdings"]
    symbol = trade["symbol"]
    action = trade["action"]
    old_max = max((row["weightPct"] for row in old), default=0)
    new_max = max((row["weightPct"] for row in new), default=0)
    old_target = next((row["weightPct"] for row in old if row["symbol"] == symbol), 0)
    new_target = next((row["weightPct"] for row in new if row["symbol"] == symbol), 0)
    old_hhi = sum((row["weightPct"] / 100) ** 2 for row in old)
    new_hhi = sum((row["weightPct"] / 100) ** 2 for row in new)
    improves = bool(new) and new_hhi < old_hhi - 0.0001
    worsens = bool(new) and new_hhi > old_hhi + 0.0001
    positives, cautions = [], []
    evidence = [
        f"{symbol}'s share of the stock portfolio changes from {old_target:.2f}% to {new_target:.2f}%.",
        f"The largest stock position changes from {old_max:.2f}% to {new_max:.2f}%.",
    ]

    if not new:
        evidence[1] = (
            "No stock holdings remain after this hypothetical sale. This is an exit to cash, not a diversification improvement."
        )
        cautions.append(
            "This sale exits every stock holding. Whether that fits depends on when you need the money and what you plan to do with the cash."
        )
    elif improves:
        positives.append(
            "The remaining stock values are spread more evenly across companies."
        )
    elif worsens:
        cautions.append(
            "The remaining stock portfolio becomes more concentrated in fewer companies."
        )
    else:
        evidence.append(
            "The trade makes little or no change to the balance between stock positions."
        )
    if action == "BUY" and old_target == 0:
        positives.append(
            f"It adds {symbol} as a new company holding; sector overlap and correlations have not been checked."
        )
    if action == "SELL" and new and new_target < old_target:
        positives.append(f"It reduces the amount tied to {symbol}.")
    if new and new_max > POSITION_WARNING_PCT:
        largest = max(new, key=lambda row: row["weightPct"])
        cautions.append(
            f"{largest['symbol']} would still make up {new_max:.2f}% of stock holdings, above this app's {POSITION_WARNING_PCT:g}% review threshold."
        )
    if action == "BUY":
        cautions.append(
            f"The purchase requires ${trade['tradeValue']:,.2f}. Available cash was not provided, so affordability is not confirmed."
        )
    else:
        evidence.append(
            f"The sale releases ${trade['cashFlow']:,.2f} before fees and taxes. Cash is excluded from the stock-weight comparison."
        )
        if trade["realizedProfitLoss"] is not None:
            evidence.append(
                f"The hypothetical realized gain/loss is ${trade['realizedProfitLoss']:,.2f} before taxes; that alone does not determine whether selling is sensible."
            )

    adds_to_concentrated = (
        action == "BUY"
        and old_target > POSITION_WARNING_PCT
        and new_target >= old_target - 0.0001
    )
    if not new:
        verdict, headline = "mixed", "Mixed — a full exit needs a plan"
        recommendation = "Decide how the sale proceeds would be used and whether leaving stocks fits your time horizon."
    elif adds_to_concentrated or worsens:
        verdict, headline = "caution", "Not favorable for stock-portfolio balance"
        recommendation = "Review the trade size and the resulting concentration before deciding. A sale to raise cash may still serve a separate goal."
    elif improves and new_max <= POSITION_WARNING_PCT:
        verdict, headline = "favorable", "Potentially good for stock-portfolio balance"
        recommendation = "This improves position balance. Check funding, investment goals, company fundamentals and costs before acting."
    elif improves:
        verdict, headline = "mixed", "Mixed — better balance, but concentration remains"
        recommendation = "The direction helps balance, but review the position sizes that remain above the app's threshold."
    else:
        verdict, headline = "neutral", "No clear portfolio-balance advantage"
        recommendation = "Check the investment case and your goals; the position-balance change alone gives no clear reason to trade."

    try:
        age = (today - date.fromisoformat(before["priceDate"])).days
    except (ValueError, TypeError):
        age = None
    if age is None or age < 0 or age > MAX_PRICE_AGE_DAYS:
        verdict, headline = "insufficient", "Not enough current data to judge"
        recommendation = "Refresh stored market prices and run the simulation again before using this assessment."
        cautions.insert(
            0,
            f"Saved price date: {before['priceDate']}. This app requires a date no more than {MAX_PRICE_AGE_DAYS} calendar days old and not in the future for a current assessment.",
        )

    return {
        "verdict": verdict,
        "headline": headline,
        "recommendation": recommendation,
        "basis": "Stock-position balance at one saved closing date; this is not a stock valuation or a buy/sell timing forecast.",
        "positives": positives,
        "cautions": cautions,
        "evidence": evidence,
        "metrics": {
            "largestWeightBefore": old_max,
            "largestWeightAfter": new_max,
            "targetWeightBefore": old_target,
            "targetWeightAfter": new_target,
            "effectiveHoldingsBefore": before["summary"]["effectiveHoldings"],
            "effectiveHoldingsAfter": after["summary"]["effectiveHoldings"],
        },
        "priceDate": before["priceDate"],
        "priceAgeDays": age,
        "assessedOn": today.isoformat(),
        "limits": [
            "Future prices, company valuation, sector overlap and correlations have not been assessed.",
            "Your cash balance, goals, risk tolerance, fees and taxes are not included.",
            "A realized profit does not automatically make selling good; a realized loss does not automatically make it bad.",
        ],
        "method": {
            "name": "position_balance_v1",
            "positionReviewThresholdPct": POSITION_WARNING_PCT,
            "maxPriceAgeCalendarDays": MAX_PRICE_AGE_DAYS,
        },
        "reference": {
            "label": "Investor.gov: asset allocation and diversification",
            "url": "https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset",
        },
    }
