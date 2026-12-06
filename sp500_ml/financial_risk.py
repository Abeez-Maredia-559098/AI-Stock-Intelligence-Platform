"""Dated SEC financial-risk facts; no generic bank/insurer risk rating."""

import json
import re
from datetime import date as fiscal_date

from .fundamental_agent import _load_company_facts, _as_of, _records, _matching
from .paths import FUNDAMENTAL_DIR

CONCEPTS = {
    "current_assets": ("AssetsCurrent",),
    "current_liabilities": ("LiabilitiesCurrent",),
    "cash": ("CashAndCashEquivalentsAtCarryingValue",),
    "current_debt": ("DebtCurrent",),
    "long_debt": ("LongTermDebtNoncurrent",),
    "current_long_debt": ("LongTermDebtCurrent",),
    "short_debt": ("ShortTermBorrowings",),
    "commercial_paper": ("CommercialPaper",),
    "interest": (
        "InterestExpenseNonOperating",
        "InterestAndDebtExpense",
        "InterestExpense",
        "InterestExpenseDebt",
    ),
    "capex": ("PaymentsToAcquirePropertyPlantAndEquipment",),
}


def analyze_financial_risk(ticker, payload, cutoff, sector=None):
    cutoff = _as_of(cutoff)
    warnings = [
        "Ratios are review evidence, not a credit rating or probability of failure.",
        "Custom XBRL tags, non-USD facts, contractual debt maturities and bank regulatory capital are not inferred.",
    ]
    rows = {
        key: _records(
            payload,
            key,
            cutoff,
            concepts=tuple(("us-gaap", tag) for tag in tags),
            instant=key not in {"interest", "capex"},
        )
        for key, tags in CONCEPTS.items()
    }
    flows = {
        key: _records(payload, key, cutoff)
        for key in ("operating_income", "operating_cash_flow")
    }
    financial = sector == "Financials"
    if financial:
        warnings.append(
            "Bank/insurer and other financial-sector ratios require business-specific capital and funding analysis; generic liquidity/interest flags are suppressed."
        )
    if not sector:
        warnings.append(
            "Sector could not be verified; generic sector-dependent ratio flags are suppressed."
        )
    observations = []
    cik = int(payload.get("cik", 0))

    def add(
        metric,
        label,
        value,
        unit,
        source_rows,
        explanation,
        *,
        flag=False,
        annual=False,
        display=None,
    ):
        fresh = all(
            0
            <= (cutoff.date() - fiscal_date.fromisoformat(row["end"])).days
            <= (550 if annual else 200)
            for row in source_rows
        )
        sources = [
            {
                **row,
                "url": (
                    f"https://www.sec.gov/Archives/edgar/data/{cik}/{row['accession'].replace('-', '')}/{row['accession']}-index.html"
                    if re.fullmatch(r"\d{10}-\d{2}-\d{6}", row.get("accession") or "")
                    else f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json"
                ),
            }
            for row in source_rows
        ]
        observations.append(
            {
                "metric": metric,
                "label": label,
                "value": value,
                "unit": unit,
                "displayValue": display,
                "fresh": fresh,
                "flag": bool(flag and fresh),
                "periodEnd": max(row["end"] for row in source_rows),
                "source": sources,
                "explanation": explanation,
            }
        )

    def instant_at(key, date):
        return next((row for row in rows[key] if row["end"] == date), None)

    def debt_at(date):
        noncurrent = instant_at("long_debt", date)
        current = instant_at("current_debt", date)
        if noncurrent is None:
            return None
        if current is not None:
            if min(current["value"], noncurrent["value"]) < 0:
                return None
            return (
                current["value"] + noncurrent["value"],
                [current, noncurrent],
                current["value"],
            )
        short, long_current = instant_at("short_debt", date), instant_at(
            "current_long_debt", date
        )
        if short is not None and long_current is not None:
            if min(short["value"], long_current["value"], noncurrent["value"]) < 0:
                return None
            current_value = short["value"] + long_current["value"]
            return (
                current_value + noncurrent["value"],
                [short, long_current, noncurrent],
                current_value,
            )
        paper = instant_at("commercial_paper", date)
        if (
            paper is not None
            and long_current is not None
            and min(paper["value"], long_current["value"], noncurrent["value"]) >= 0
        ):
            warning = "Supported borrowings use reported commercial paper and long-term debt components; other unreported short-term borrowings remain unknown. This is a disclosed subset, not a total-debt claim."
            if warning not in warnings:
                warnings.append(warning)
            current_value = paper["value"] + long_current["value"]
            return (
                current_value + noncurrent["value"],
                [paper, long_current, noncurrent],
                current_value,
            )
        return None  # Missing debt components are not silently assumed zero.

    if rows["current_assets"]:
        assets = rows["current_assets"][0]
        liabilities = instant_at("current_liabilities", assets["end"])
        if liabilities and liabilities["value"] > 0 and assets["value"] >= 0:
            ratio = assets["value"] / liabilities["value"]
            add(
                "current_ratio",
                "Current assets / current liabilities",
                ratio,
                "multiple",
                [assets, liabilities],
                "Exactly matching balance-sheet dates. Below one means current liabilities exceed current assets; industry working-capital patterns matter.",
                flag=bool(sector and not financial and ratio < 1),
            )
    debt_dates = sorted(
        {row["end"] for key in ("long_debt", "current_debt") for row in rows[key]},
        reverse=True,
    )
    debt = next(
        ((date, debt_at(date)) for date in debt_dates if debt_at(date) is not None),
        None,
    )
    if debt and debt[1][0] >= 0:
        date, (total, sources, current) = debt
        partial = any(row["concept"].endswith(":CommercialPaper") for row in sources)
        add(
            "reported_debt_usd",
            (
                "Supported borrowing components (partial)"
                if partial
                else "Supported reported borrowings"
            ),
            total,
            "usd",
            sources,
            "Current borrowings plus noncurrent long-term debt on the same date. Not total liabilities; leases and unsupported custom debt tags may be excluded."
            + (
                " Commercial-paper decomposition is only a known subset; other short-term borrowings remain unknown."
                if partial
                else ""
            ),
        )
        observations[-1]["partial"] = partial
        if total > 0:
            add(
                "current_debt_share",
                "Share of supported debt classified current",
                current / total,
                "percent",
                sources,
                "Current share of supported borrowings; this is not a contractual refinancing schedule or an assessment of refinancing ability.",
            )
        cash = instant_at("cash", date)
        if cash and total > 0 and cash["value"] >= 0:
            add(
                "cash_to_supported_debt",
                "Cash / supported borrowings",
                cash["value"] / total,
                "multiple",
                [cash, *sources],
                "Same-date cash and supported borrowings. Cash may be needed for operations; this is not a promise that debt can be repaid.",
            )
    if flows["operating_income"]:
        income = flows["operating_income"][0]
        interest = _matching(rows["interest"], income)
        if interest and interest["value"] > 0:
            ratio = income["value"] / interest["value"]
            add(
                "operating_interest_coverage",
                "Annual operating income / interest expense",
                ratio,
                "multiple",
                [income, interest],
                "Exactly matched annual periods using a supported gross interest/debt-interest tag, never net or tax interest. Operating income is not necessarily EBIT. Generic flags are not applied to financial-sector businesses.",
                annual=True,
                flag=bool(sector and not financial and ratio < 1),
            )
    cash_flows = flows["operating_cash_flow"]
    if cash_flows:
        cash = cash_flows[0]
        capex = _matching(rows["capex"], cash)
        if capex and capex["value"] >= 0:
            free_cash = cash["value"] - capex["value"]
            add(
                "annual_free_cash_flow_usd",
                "Annual operating cash flow less capital expenditure",
                free_cash,
                "usd",
                [cash, capex],
                "Exactly matched annual periods. A simple free-cash-flow proxy; cash-flow conventions differ by business.",
                annual=True,
                flag=bool(sector and not financial and free_cash < 0),
            )
        annual_debt = debt_at(cash["end"])
        if annual_debt and annual_debt[0] >= 0 and cash["value"] > 0:
            add(
                "annual_debt_to_operating_cash_flow",
                "Annual supported borrowings / operating cash flow",
                annual_debt[0] / cash["value"],
                "multiple",
                [*annual_debt[1], cash],
                "Supported year-end borrowing components matched to the annual cash-flow period; may be a partial subset. A coverage proxy, not the number of years required to repay debt.",
                annual=True,
            )
        consecutive = [cash]
        for row in cash_flows[1:]:
            gap = (
                fiscal_date.fromisoformat(consecutive[-1]["end"])
                - fiscal_date.fromisoformat(row["end"])
            ).days
            if gap < 330:
                continue
            if gap > 400:
                break
            consecutive.append(row)
            if len(consecutive) == 3:
                break
        if len(consecutive) == 3:
            positive = sum(row["value"] > 0 for row in consecutive)
            # Older years are deliberately historical context. Freshness applies to the newest annual period.
            latest_fresh = (
                0
                <= (cutoff.date() - fiscal_date.fromisoformat(cash["end"])).days
                <= 550
            )
            add(
                "cash_flow_consistency",
                "Three-year operating cash-flow consistency",
                positive,
                "count",
                consecutive,
                "Three consecutive, separately reported annual periods; no missing year is filled.",
                display=f"{positive}/3 years positive",
            )
            observations[-1].update(
                fresh=latest_fresh,
                flag=bool(latest_fresh and positive < 3 and sector and not financial),
            )
    groups = {
        "borrowings": {"reported_debt_usd"},
        "liquidity": {"current_ratio"},
        "interest coverage": {"operating_interest_coverage"},
        "cash generation": {"annual_free_cash_flow_usd", "cash_flow_consistency"},
    }
    if financial:
        groups = {
            "borrowings context": {"reported_debt_usd"},
            "cash-flow context": {"cash_flow_consistency"},
            "regulatory capital": set(),
            "sector-specific funding liquidity": set(),
        }
    missing = [
        group
        for group, keys in groups.items()
        if not any(
            item["metric"] in keys and item["fresh"] and not item.get("partial")
            for item in observations
        )
    ]
    return {
        "observations": observations,
        "sector": sector,
        "warnings": warnings,
        "coverage": {
            "available": len(groups) - len(missing),
            "total": len(groups),
            "missing": missing,
        },
    }


def extra_financial_health(ticker, cutoff):
    payload, warnings = _load_company_facts(ticker)
    try:
        sector = (
            json.loads((FUNDAMENTAL_DIR / "sector_map.json").read_text())
            .get(ticker, {})
            .get("sector")
        )
    except Exception:
        sector = None
    report = analyze_financial_risk(ticker, payload, cutoff, sector)
    report["warnings"] = warnings + report["warnings"]
    return report
