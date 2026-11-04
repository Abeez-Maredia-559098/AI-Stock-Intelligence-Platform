import copy
import json
import unittest
import socket
import tempfile
from pathlib import Path
from unittest.mock import Mock
import requests
from unittest.mock import patch

from sp500_ml.fundamental_agent import analyze_fundamental, analyze_fundamentals, _sec_json


def annual(value, year, **changes):
    row = {"val": value, "start": f"{year}-01-01", "end": f"{year}-12-31", "filed": f"{year+1}-02-15", "form": "10-K", "accn": f"0000000123-{str(year+1)[2:]}-000001"}
    return {**row, **changes}


def fixture():
    return {"cik": 123, "entityName": "Test Issuer", "facts": {"us-gaap": {
        "Revenues": {"units": {"USD": [annual(100, 2024), annual(120, 2025)]}},
        "NetIncomeLoss": {"units": {"USD": [annual(10, 2024), annual(18, 2025)]}},
        "NetCashProvidedByUsedInOperatingActivities": {"units": {"USD": [annual(24, 2025)]}},
        "Assets": {"units": {"USD": [{"val": 200, "end": "2026-06-30", "filed": "2026-08-01", "form": "10-Q"}]}},
        "Liabilities": {"units": {"USD": [{"val": 100, "end": "2026-06-30", "filed": "2026-08-01", "form": "10-Q"}]}},
    }}}


def with_quarters():
    payload = fixture()
    gaap = payload["facts"]["us-gaap"]
    gaap["Revenues"]["units"]["USD"].extend([
        annual(20, 2025, start="2025-04-01", end="2025-06-30", filed="2025-08-01", form="10-Q"),
        annual(15, 2026, start="2026-04-01", end="2026-06-30", filed="2026-08-01", form="10-Q"),
    ])
    gaap["NetIncomeLoss"]["units"]["USD"].append(annual(-2, 2026, start="2026-04-01", end="2026-06-30", filed="2026-08-01", form="10-Q"))
    return payload


class FundamentalEvidenceTests(unittest.TestCase):
    def test_financial_downloader_recovers_sec_dns_with_original_https_url(self):
        response = Mock(status_code=200, is_redirect=False)
        response.iter_content.return_value = [json.dumps(fixture()).encode()]
        with patch("sp500_ml.fundamental_agent._get_sec_user_agent", return_value="Research contact@example.com"), patch("sp500_ml.fundamental_agent.requests.get", side_effect=requests.ConnectionError), patch("sp500_ml.fundamental_agent.socket.getaddrinfo", side_effect=socket.gaierror), patch("sp500_ml.fundamental_agent.requests.Session") as session:
            session.return_value.__enter__.return_value.get.return_value.__enter__.return_value = response
            self.assertEqual(_sec_json("https://data.sec.gov/api/xbrl/companyfacts/CIK0000000123.json")["cik"], 123)
            recovered = session.return_value.__enter__.return_value
            recovered.mount.assert_called_once()
            self.assertEqual(recovered.get.call_args.args[0], "https://data.sec.gov/api/xbrl/companyfacts/CIK0000000123.json")
            self.assertFalse(recovered.get.call_args.kwargs["allow_redirects"])

    def test_financial_downloader_does_not_recover_non_dns_connection_errors(self):
        with patch("sp500_ml.fundamental_agent._get_sec_user_agent", return_value="Research contact@example.com"), patch("sp500_ml.fundamental_agent.requests.get", side_effect=requests.ConnectionError), patch("sp500_ml.fundamental_agent.socket.getaddrinfo", return_value=[]), patch("sp500_ml.fundamental_agent.requests.Session") as session:
            with self.assertRaises(requests.ConnectionError):
                _sec_json("https://www.sec.gov/files/company_tickers.json")
            session.assert_not_called()

    def test_verified_issuer_directory_and_company_facts_are_persisted(self):
        from sp500_ml.fundamental_agent import _load_company_facts
        mapping = {"0": {"ticker": "TEST", "cik_str": 123}}
        with tempfile.TemporaryDirectory() as directory, patch("sp500_ml.fundamental_agent.FUNDAMENTAL_DIR", Path(directory)), patch("sp500_ml.fundamental_agent._memory_cache", {}), patch("sp500_ml.fundamental_agent._sec_json", side_effect=[mapping, fixture()]):
            # Ordered memory cache is part of the production implementation.
            from collections import OrderedDict
            with patch("sp500_ml.fundamental_agent._memory_cache", OrderedDict()):
                payload, _ = _load_company_facts("TEST")
            self.assertEqual(payload["cik"], 123)
            self.assertEqual(json.loads((Path(directory) / "company_tickers.json").read_text()), mapping)
            self.assertTrue((Path(directory) / "sec_companyfacts_TEST.json").exists())

    def test_comparable_annual_flows_and_separate_balance_instants(self):
        result = analyze_fundamentals("TEST", fixture(), "2026-10-21")
        self.assertEqual(result["status"], "ok")
        self.assertAlmostEqual(result["metrics"]["annual_revenue_growth"], 0.2)
        self.assertAlmostEqual(result["metrics"]["annual_net_margin"], 0.15)
        self.assertEqual(result["metrics"]["liabilities_to_assets"], 0.5)
        self.assertGreater(result["score"], 0)
        margin = next(e for e in result["evidence"] if e["metric"] == "annual_net_margin")
        self.assertEqual({s["start"] for s in margin["source"]}, {"2025-01-01"})
        self.assertTrue(all(s["url"].startswith("https://www.sec.gov/") for s in margin["source"]))
        json.dumps(result, allow_nan=False)

    def test_quarter_and_ytd_never_replace_annual_revenue(self):
        payload = fixture()
        payload["facts"]["us-gaap"]["Revenues"]["units"]["USD"].extend([
            annual(9999, 2026, start="2026-04-01", end="2026-06-30", filed="2026-08-01", form="10-Q"),
            annual(9999, 2026, start="2026-01-01", end="2026-06-30", filed="2026-08-01", form="10-Q"),
        ])
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertEqual(result["metrics"]["annual_revenue_usd"], 120)

    def test_future_and_same_day_amendments_are_not_known(self):
        payload = fixture()
        payload["facts"]["us-gaap"]["Revenues"]["units"]["USD"].extend([
            annual(180, 2025, filed="2026-10-21", form="10-K/A"),
            annual(240, 2025, filed="2026-11-01", form="10-K/A"),
        ])
        before = analyze_fundamentals("TEST", payload, "2026-10-21T23:59:59Z")
        after = analyze_fundamentals("TEST", payload, "2026-10-22T00:00:00Z")
        self.assertEqual(before["metrics"]["annual_revenue_usd"], 120)
        self.assertEqual(after["metrics"]["annual_revenue_usd"], 180)

    def test_mismatched_income_period_does_not_create_margin(self):
        payload = fixture()
        payload["facts"]["us-gaap"]["NetIncomeLoss"]["units"]["USD"] = [annual(18, 2025, start="2024-12-01", end="2025-11-30")]
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertNotIn("annual_net_margin", result["metrics"])
        self.assertNotIn("annual_cash_conversion", result["metrics"])

    def test_different_currency_is_not_treated_as_usd(self):
        payload = fixture()
        concept = payload["facts"]["us-gaap"]["Revenues"]
        concept["units"]["EUR"] = concept["units"].pop("USD")
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertEqual(result["status"], "insufficient_data")
        self.assertIsNone(result["score"])
        self.assertNotIn("annual_revenue_usd", result["metrics"])

    def test_non_adjacent_annual_periods_have_no_growth(self):
        payload = fixture()
        payload["facts"]["us-gaap"]["Revenues"]["units"]["USD"] = [annual(100, 2023), annual(120, 2025)]
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertNotIn("annual_revenue_growth", result["metrics"])

    def test_nonmatching_balance_instants_have_no_leverage_ratio(self):
        payload = fixture()
        payload["facts"]["us-gaap"]["Liabilities"]["units"]["USD"][0]["end"] = "2026-03-31"
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertNotIn("liabilities_to_assets", result["metrics"])

    def test_stale_annual_operating_data_withholds_current_score(self):
        result = analyze_fundamentals("TEST", fixture(), "2028-10-21")
        self.assertEqual(result["status"], "insufficient_data")
        self.assertIsNone(result["score"])
        self.assertEqual(result["confidence"], 0)
        self.assertTrue(any("550" in warning for warning in result["warnings"]))

    def test_missing_and_nonfinite_facts_are_not_neutral_votes(self):
        payload = fixture()
        payload["facts"]["us-gaap"] = {"Revenues": {"units": {"USD": [annual(float("inf"), 2025)]}}}
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertIsNone(result["score"])
        self.assertEqual(result["confidence"], 0)
        json.dumps(result, allow_nan=False)

    def test_ifrs_usd_annual_facts_are_supported(self):
        payload = {"cik": 123, "facts": {"ifrs-full": {
            "Revenue": {"units": {"USD": [annual(100, 2024, form="20-F"), annual(110, 2025, form="20-F")]}},
            "ProfitLoss": {"units": {"USD": [annual(11, 2025, form="20-F")]}},
        }}}
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertEqual(result["status"], "ok")
        self.assertAlmostEqual(result["metrics"]["annual_net_margin"], 0.1)

    def test_recent_comparable_quarter_overrides_positive_annual_operating_score(self):
        result = analyze_fundamentals("TEST", with_quarters(), "2026-10-21")
        self.assertEqual(result["scoring_basis"], "latest_comparable_discrete_quarter")
        self.assertEqual(result["scoring_period_end"], "2026-06-30")
        self.assertEqual(result["metrics"]["annual_revenue_usd"], 120)
        self.assertEqual(result["metrics"]["quarterly_revenue_usd"], 15)
        self.assertEqual(result["metrics"]["quarterly_net_income_usd"], -2)
        self.assertAlmostEqual(result["metrics"]["quarterly_revenue_growth_yoy"], -0.25)
        self.assertAlmostEqual(result["metrics"]["quarterly_net_margin"], -2 / 15)
        self.assertLess(result["score"], 0)
        evidence = next(e for e in result["evidence"] if e["metric"] == "quarterly_net_margin")
        self.assertEqual({s["start"] for s in evidence["source"]}, {"2026-04-01"})
        self.assertEqual({s["end"] for s in evidence["source"]}, {"2026-06-30"})

    def test_ytd_income_and_revenue_do_not_become_discrete_quarters(self):
        payload = fixture()
        gaap = payload["facts"]["us-gaap"]
        for name in ("Revenues", "NetIncomeLoss", "NetCashProvidedByUsedInOperatingActivities"):
            gaap[name]["units"]["USD"].append(annual(9999, 2026, start="2026-01-01", end="2026-06-30", filed="2026-08-01", form="10-Q"))
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertNotIn("quarterly_revenue_usd", result["metrics"])
        self.assertNotIn("quarterly_net_margin", result["metrics"])
        self.assertEqual(result["scoring_basis"], "annual_context")

    def test_quarterly_margin_does_not_mix_annual_or_mismatched_quarter_income(self):
        payload = with_quarters()
        rows = payload["facts"]["us-gaap"]["NetIncomeLoss"]["units"]["USD"]
        rows[-1]["start"] = "2026-03-15"
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertIn("quarterly_revenue_growth_yoy", result["metrics"])
        self.assertNotIn("quarterly_net_margin", result["metrics"])
        self.assertEqual(result["scoring_basis"], "annual_context")

    def test_future_quarterly_amendment_is_ignored_until_following_utc_day(self):
        payload = with_quarters()
        payload["facts"]["us-gaap"]["Revenues"]["units"]["USD"].append(annual(99, 2026, start="2026-04-01", end="2026-06-30", filed="2026-10-21", form="10-Q/A"))
        before = analyze_fundamentals("TEST", payload, "2026-10-21T23:59:59Z")
        after = analyze_fundamentals("TEST", payload, "2026-10-22T00:00:00Z")
        self.assertEqual(before["metrics"]["quarterly_revenue_usd"], 15)
        self.assertEqual(after["metrics"]["quarterly_revenue_usd"], 99)

    def test_fresh_quarter_can_score_without_annual_context(self):
        payload = with_quarters()
        for concept in payload["facts"]["us-gaap"].values():
            concept["units"]["USD"] = [r for r in concept["units"]["USD"] if r["form"] == "10-Q"]
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertEqual(result["status"], "ok")
        self.assertEqual(result["scoring_basis"], "latest_comparable_discrete_quarter")
        self.assertNotIn("annual_revenue_usd", result["metrics"])

    def test_old_quarter_is_context_only_even_when_other_evidence_is_fresh(self):
        result = analyze_fundamentals("TEST", with_quarters(), "2027-02-01")
        self.assertEqual(result["scoring_basis"], "annual_context")
        self.assertTrue(any("200 days" in w for w in result["warnings"]))

    def test_sequential_quarter_is_not_a_prior_year_comparator(self):
        payload = with_quarters()
        rows = payload["facts"]["us-gaap"]["Revenues"]["units"]["USD"]
        rows[-2] = annual(20, 2026, start="2026-01-01", end="2026-03-31", filed="2026-05-01", form="10-Q")
        result = analyze_fundamentals("TEST", payload, "2026-10-21")
        self.assertNotIn("quarterly_revenue_growth_yoy", result["metrics"])

    @patch("sp500_ml.fundamental_agent._load_company_facts", side_effect=RuntimeError("storage unavailable"))
    def test_wrapper_exposes_failure_without_fabricating_analysis(self, _load):
        result = analyze_fundamental("TEST", "2026-10-21")
        self.assertEqual(result["status"], "error")
        self.assertIsNone(result["score"])
        self.assertNotIn("storage unavailable", json.dumps(result))

    @patch("sp500_ml.fundamental_agent.requests.get")
    def test_downloader_rejects_non_sec_and_unapproved_sec_urls(self, get):
        for url in ("https://example.com/companyfacts.json", "https://data.sec.gov/redirect", "http://www.sec.gov/files/company_tickers.json"):
            with self.assertRaises(ValueError):
                _sec_json(url)
        get.assert_not_called()

    @patch("sp500_ml.fundamental_agent._load_company_facts")
    def test_wrapper_preserves_source_and_cache_warning(self, load):
        load.return_value = (copy.deepcopy(fixture()), ["SEC refresh failed; using cached raw facts."])
        result = analyze_fundamental("TEST", "2026-10-21")
        self.assertEqual(result["status"], "ok")
        self.assertIn("cached raw facts", " ".join(result["warnings"]))
        self.assertTrue(result["sources"][0]["url"].startswith("https://data.sec.gov/"))


if __name__ == "__main__":
    unittest.main()
