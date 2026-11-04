import copy
import unittest

from sp500_ml.financial_risk import analyze_financial_risk


def fixture():
    facts = {}
    def add(tag, value, end="2026-06-30", start=None, filed="2026-08-01", unit="USD"):
        row = {"val": value, "end": end, "filed": filed, "form": "10-K" if start else "10-Q", "accn": "0000000123-26-000001"}
        if start:
            row["start"] = start
        facts.setdefault(tag, {"units": {}})["units"].setdefault(unit, []).append(row)
    for tag, value in {"AssetsCurrent": 80, "LiabilitiesCurrent": 100, "DebtCurrent": 20, "LongTermDebtNoncurrent": 80, "CashAndCashEquivalentsAtCarryingValue": 25}.items():
        add(tag, value)
    for year, value in [(2023, 10), (2024, -5), (2025, 30)]:
        add("NetCashProvidedByUsedInOperatingActivities", value, f"{year}-12-31", f"{year}-01-01", f"{year + 1}-02-01")
    for tag, value in {"PaymentsToAcquirePropertyPlantAndEquipment": 10, "InterestExpense": 5, "OperatingIncomeLoss": 4}.items():
        add(tag, value, "2025-12-31", "2025-01-01", "2026-02-01")
    add("DebtCurrent", 20, "2025-12-31", filed="2026-02-01")
    add("LongTermDebtNoncurrent", 80, "2025-12-31", filed="2026-02-01")
    return {"cik": 123, "facts": {"us-gaap": facts}}


class FinancialRiskTests(unittest.TestCase):
    def analyze(self, payload=None, sector="Information Technology", cutoff="2026-10-23T22:00:00Z"):
        result = analyze_financial_risk("AAA", payload or fixture(), cutoff, sector)
        return result, {row["metric"]: row for row in result["observations"]}

    def test_ratios_use_matching_periods_and_do_not_treat_liabilities_as_debt(self):
        result, facts = self.analyze()
        self.assertAlmostEqual(facts["current_ratio"]["value"], .8)
        self.assertEqual(facts["reported_debt_usd"]["value"], 100)
        self.assertEqual(facts["annual_free_cash_flow_usd"]["value"], 20)
        self.assertAlmostEqual(facts["operating_interest_coverage"]["value"], .8)
        self.assertAlmostEqual(facts["annual_debt_to_operating_cash_flow"]["value"], 100 / 30)
        self.assertEqual(facts["cash_flow_consistency"]["displayValue"], "2/3 years positive")
        self.assertEqual(result["coverage"]["available"], 4)
        self.assertNotIn("score", result)

    def test_bank_insurer_and_unknown_sector_do_not_receive_generic_ratio_flags(self):
        for sector in ("Financials", None):
            with self.subTest(sector=sector):
                _, facts = self.analyze(sector=sector)
                self.assertFalse(facts["current_ratio"]["flag"])
                self.assertFalse(facts["operating_interest_coverage"]["flag"])

    def test_missing_debt_component_is_not_zero_and_period_mismatch_is_unknown(self):
        payload = fixture()
        del payload["facts"]["us-gaap"]["LongTermDebtNoncurrent"]
        payload["facts"]["us-gaap"]["InterestExpense"]["units"]["USD"][0]["start"] = "2025-01-02"
        _, facts = self.analyze(payload)
        self.assertNotIn("reported_debt_usd", facts)
        self.assertNotIn("annual_debt_to_operating_cash_flow", facts)
        self.assertNotIn("operating_interest_coverage", facts)

    def test_commercial_paper_subset_is_labelled_partial_and_not_full_debt_coverage(self):
        payload = fixture()
        tags = payload["facts"]["us-gaap"]
        del tags["DebtCurrent"]
        template = copy.deepcopy(tags["LongTermDebtNoncurrent"]["units"]["USD"][0])
        tags["LongTermDebtCurrent"] = {"units": {"USD": [{**template, "val": 20}]}}
        tags["CommercialPaper"] = {"units": {"USD": [{**template, "val": 5}]}}
        result, facts = self.analyze(payload)
        self.assertEqual(facts["reported_debt_usd"]["value"], 105)
        self.assertTrue(facts["reported_debt_usd"]["partial"])
        self.assertIn("borrowings", result["coverage"]["missing"])

    def test_future_and_same_day_filings_and_foreign_units_are_excluded(self):
        payload = fixture()
        rows = payload["facts"]["us-gaap"]["DebtCurrent"]["units"]["USD"]
        rows.append({**rows[0], "val": 999, "end": "2026-09-30", "filed": "2026-10-23"})
        _, facts = self.analyze(payload)
        self.assertEqual(facts["reported_debt_usd"]["value"], 100)
        units = payload["facts"]["us-gaap"]["AssetsCurrent"]["units"]
        units["EUR"] = units.pop("USD")
        _, facts = self.analyze(payload)
        self.assertNotIn("current_ratio", facts)

    def test_stale_and_discontinuous_cash_flows_are_not_a_current_three_year_pattern(self):
        payload = fixture()
        rows = payload["facts"]["us-gaap"]["NetCashProvidedByUsedInOperatingActivities"]["units"]["USD"]
        rows[:] = [row for row in rows if row["end"] != "2024-12-31"]
        _, facts = self.analyze(payload)
        self.assertNotIn("cash_flow_consistency", facts)
        _, facts = self.analyze(cutoff="2028-10-23T22:00:00Z")
        self.assertFalse(facts["cash_flow_consistency"]["fresh"])
        self.assertFalse(facts["cash_flow_consistency"]["flag"])


if __name__ == "__main__":
    unittest.main()
