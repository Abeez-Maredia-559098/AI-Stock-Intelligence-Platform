from contextlib import nullcontext
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from sp500_ml import investment_risk as risk
from sp500_ml.sessions import _calendar


EXPECTED = pd.Timestamp("2026-10-22")


def prices(scale=.001, volume=10_000_000):
    calendar = _calendar(EXPECTED.year)
    index = calendar.sessions_in_range(calendar.session_offset(EXPECTED, -252), EXPECTED)
    changes = np.sin(np.arange(253) / 7) * scale
    return pd.DataFrame({"Close": 100 * np.cumprod(1 + changes), "Volume": volume}, index=index)


class InvestmentRiskTests(unittest.TestCase):
    def setUp(self):
        self.cache_patch = patch.object(risk, "_cached_risk", return_value=None)
        self.cache_patch.start()
        self.addCleanup(self.cache_patch.stop)
        self.financial_patch = patch("sp500_ml.financial_risk.extra_financial_health", return_value={"observations": [], "warnings": [], "sector": None, "coverage": {"available": 0, "total": 4, "missing": []}})
        self.financial_patch.start()
        self.addCleanup(self.financial_patch.stop)

    def test_api_routes_require_auth_and_use_new_risk_service(self):
        import asyncio
        from tests.test_auth import invoke_asgi
        from sp500_ml.auth import AuthenticatedUser
        with patch.object(risk, "read_scan", return_value={"scan": None}) as read, patch.object(risk, "scan_batch", return_value={"scan": None}) as scan:
            self.assertEqual(asyncio.run(invoke_asgi("GET", "/api/investment-risk")), 401)
            self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/investment-risk/scan")), 401)
            read.assert_not_called()
            scan.assert_not_called()
            with patch("vercel_app.authenticate", return_value=AuthenticatedUser("alice", "token")):
                self.assertEqual(asyncio.run(invoke_asgi("GET", "/api/investment-risk")), 200)
                self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/investment-risk/scan")), 200)
            read.assert_called_once()
            scan.assert_called_once_with(restart=False, recover=False)

    def test_measures_match_independent_calculations_and_weights(self):
        frame, market = prices(.02), prices(.01)
        report = risk.evaluate_risk(frame, EXPECTED, market)
        factors = {item["id"]: item for item in report["factors"]}
        daily = frame.Close.pct_change(fill_method=None).dropna()
        self.assertAlmostEqual(factors["volatility"]["value"], daily.std() * np.sqrt(252))
        self.assertAlmostEqual(factors["drawdown"]["value"], -(frame.Close / frame.Close.cummax() - 1).min())
        self.assertAlmostEqual(factors["tail_loss"]["value"], -daily[daily <= daily.quantile(.05)].mean())
        self.assertAlmostEqual(factors["liquidity"]["value"], (frame.Close * frame.Volume).tail(20).median())
        self.assertAlmostEqual(factors["beta"]["value"], 2.)
        self.assertEqual(sum(item["weight"] for item in factors.values()), 100)
        self.assertEqual(report["status"], "ready")
        self.assertEqual(report["sessions"], 253)

    def test_large_losses_volatility_and_illiquidity_rank_higher(self):
        market = prices(.01)
        lower = risk.evaluate_risk(prices(.001), EXPECTED, market)
        higher = risk.evaluate_risk(prices(.06, 100), EXPECTED, market)
        self.assertLess(lower["score"], higher["score"])
        self.assertEqual(lower["level"], "Lower")
        self.assertEqual(higher["level"], "Higher")

    def test_future_prices_cannot_change_current_risk(self):
        frame, market = prices(), prices(.01)
        baseline = risk.evaluate_risk(frame, EXPECTED, market)
        future = pd.DataFrame({"Close": [100_000.], "Volume": [1]}, index=pd.to_datetime(["2026-10-23"]))
        self.assertEqual(baseline, risk.evaluate_risk(pd.concat([frame, future]), EXPECTED, pd.concat([market, future])))

    def test_missing_or_short_data_never_looks_low_risk(self):
        frame, market = prices(), prices(.01)
        cases = [(frame.drop(frame.index[50]), market, "incomplete"),
                 (frame.iloc[-30:], market, "limited_history"),
                 (frame.iloc[:-1], market, "stale"),
                 (frame.drop(columns="Volume"), market, "incomplete"),
                 (frame, None, "incomplete")]
        for data, benchmark, status in cases:
            with self.subTest(status=status):
                report = risk.evaluate_risk(data, EXPECTED, benchmark)
                self.assertEqual(report["status"], status)
                self.assertIsNone(report["score"])
                self.assertEqual(report["level"], "Unknown")

    def test_flat_benchmark_has_unknown_beta_not_zero_risk(self):
        market = prices()
        market["Close"] = 100.
        result = risk.evaluate_risk(prices(), EXPECTED, market)
        self.assertEqual(result["coverage"], 90)
        self.assertIsNone(result["score"])

    def test_financial_health_labels_fresh_and_stale_facts_without_debt_claim(self):
        def observation(metric, value, end):
            return {"metric": metric, "value": value, "explanation": "Dated filing fact", "source": {"end": end, "filed": "2026-08-01", "url": "https://www.sec.gov/Archives/example"}}
        source = {"status": "ok", "warnings": [], "evidence": [observation("quarterly_net_margin", -.1, "2026-06-30"),
                  observation("annual_net_margin", -.2, "2023-12-31"), observation("liabilities_to_assets", .95, "2026-06-30")]}
        with patch("sp500_ml.fundamental_agent.analyze_fundamental", return_value=source):
            result = risk.financial_health("AAA", EXPECTED.date().isoformat())
        facts = {item["metric"]: item for item in result["observations"]}
        self.assertTrue(facts["quarterly_net_margin"]["flag"])
        self.assertFalse(facts["annual_net_margin"]["fresh"])
        self.assertFalse(facts["annual_net_margin"]["flag"])
        self.assertFalse(facts["liabilities_to_assets"]["flag"])
        self.assertNotIn("score", result)

    def test_scan_resumes_and_accounts_for_failures_without_inventing_rows(self):
        universe = [f"S{i:03d}" for i in range(400)]
        def analyze(ticker, *args, **kwargs):
            if ticker == universe[0]:
                raise RuntimeError("missing")
            return {"ticker": ticker, "score": 50, "status": "ready"}
        with tempfile.TemporaryDirectory() as directory, patch.object(risk, "PATH", Path(directory) / "scan.json"), patch.object(risk, "exclusive_cloud_operation", return_value=nullcontext()), patch.object(risk, "latest_completed_session", return_value=EXPECTED), patch.object(risk, "get_sp500_tickers", return_value=universe), patch.object(risk, "refresh_search_prices", return_value=({}, prices())), patch.object(risk, "_analyze_stock", side_effect=analyze):
            first = risk.scan_batch()["scan"]
            second = risk.scan_batch()["scan"]
            self.assertEqual(first["processed"], 12)
            self.assertEqual(second["processed"], 24)
            self.assertEqual(second["unavailable"], [universe[0]])
            self.assertEqual(len(second["rows"]) + len(second["unavailable"]), 24)
            self.assertEqual(len({row["ticker"] for row in second["rows"]}), 23)
            self.assertEqual(json.loads(risk.PATH.read_text())["processed"], 24)

    def test_price_gaps_are_repaired_with_full_provider_history(self):
        complete = prices()
        gap = complete.drop(complete.index[50])
        with patch.object(risk, "refresh_search_prices", side_effect=[({}, gap), ({}, complete)]) as refresh:
            report = risk._analyze_stock("AAA", EXPECTED, prices(.01))
        self.assertEqual(report["status"], "ready")
        self.assertEqual(report["coverage"], 100)
        self.assertTrue(report["fullHistoryChecked"])
        self.assertTrue(refresh.call_args.kwargs["force_full_history"])
        self.assertEqual(refresh.call_count, 2)

    def test_short_listings_are_verified_but_not_invented(self):
        short = prices().iloc[-30:]
        with patch.object(risk, "refresh_search_prices", return_value=({}, short)) as refresh:
            report = risk._analyze_stock("NEW", EXPECTED, prices(.01))
        self.assertEqual(report["status"], "limited_history")
        self.assertIsNone(report["score"])
        self.assertTrue(report["fullHistoryChecked"])
        self.assertEqual(report["sessions"], 30)
        self.assertEqual(refresh.call_count, 2)
        self.assertIn("not fabricated", report["issues"][0]["message"])

    def test_failed_incremental_download_retries_full_history(self):
        with patch.object(risk, "refresh_search_prices", side_effect=[RuntimeError("provider failure"), ({}, prices())]) as refresh:
            report = risk._analyze_stock("AAA", EXPECTED, prices(.01))
        self.assertEqual(report["status"], "ready")
        self.assertTrue(report["fullHistoryChecked"])
        self.assertEqual(refresh.call_count, 2)

    def test_recovery_rotates_to_avoid_starving_later_failures(self):
        current = {"rows": [], "unavailable": [f"S{i:03d}" for i in range(20)]}
        with tempfile.TemporaryDirectory() as directory, patch.object(risk, "PATH", Path(directory) / "scan.json"), patch.object(risk, "_market_frame", return_value=prices()), patch.object(risk, "_analyze_stock", side_effect=RuntimeError("still unavailable")) as analyze:
            risk._recover(current, EXPECTED, force=True)
            first = {call.args[0] for call in analyze.call_args_list}
            analyze.reset_mock()
            risk._recover(current, EXPECTED, force=True)
            second = {call.args[0] for call in analyze.call_args_list}
        self.assertEqual(len(first), 12)
        self.assertEqual(len(first | second), 20)

    def test_completed_recovery_targets_only_missing_stocks_and_preserves_healthy_rows(self):
        healthy = {"ticker": "GOOD", "status": "ready", "score": 10}
        current = {"rows": [healthy, {"ticker": "NEW", "status": "limited_history", "fullHistoryChecked": True}], "unavailable": ["BAD"]}
        with tempfile.TemporaryDirectory() as directory, patch.object(risk, "PATH", Path(directory) / "scan.json"), patch.object(risk, "_market_frame", return_value=prices()), patch.object(risk, "_analyze_stock", return_value={"ticker": "BAD", "status": "ready", "score": 50}) as analyze:
            result = risk._recover(current, EXPECTED, force=True)
            self.assertEqual(analyze.call_count, 1)
            self.assertEqual(analyze.call_args.args[0], "BAD")
            self.assertTrue(analyze.call_args.kwargs["force"])
            self.assertEqual(result["unavailable"], [])
            self.assertIn(healthy, result["rows"])
            self.assertEqual(result["recoveryRecovered"], 1)
            risk._recover(result, EXPECTED)
            self.assertEqual(analyze.call_count, 1)


class VerifiedCacheTests(unittest.TestCase):
    def test_current_complete_verified_prices_skip_provider_redownload(self):
        with patch.object(risk, "read_csv", return_value=prices()), patch.object(risk, "_full_refresh_due", return_value=False), patch.object(risk, "refresh_search_prices", side_effect=AssertionError("Do not redownload current prices")):
            report = risk._analyze_stock("AAA", EXPECTED, prices(.01))
        self.assertEqual(report["status"], "ready")
        self.assertTrue(report["reusedVerifiedPrices"])

    def test_stale_incomplete_or_refresh_due_cache_is_not_reused(self):
        for frame, due in [(prices().iloc[:-1], False), (prices().drop(prices().index[20]), False), (prices(), True)]:
            with self.subTest(due=due), patch.object(risk, "read_csv", return_value=frame), patch.object(risk, "_full_refresh_due", return_value=due):
                self.assertIsNone(risk._cached_risk("AAA", EXPECTED, prices(.01)))


if __name__ == "__main__":
    unittest.main()
