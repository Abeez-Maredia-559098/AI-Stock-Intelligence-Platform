import json
import asyncio
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from sp500_ml.risk_indicators import evaluate_indicators, sec_context
from sp500_ml.sessions import _calendar


class RiskIndicatorTests(unittest.TestCase):
    def test_new_listing_gets_separate_limited_assessment_without_full_confirmation(self):
        prices = self.prices().tail(16)
        result = evaluate_indicators(prices, prices.index[-1], prices, prices)
        for direction in ("rise", "fall"):
            assessment = result[direction]
            self.assertEqual(assessment["stage"], "limited_history")
            self.assertEqual(assessment["historySessions"], 16)
            self.assertEqual(assessment["strength"], "limited")
            self.assertLess(assessment["coverage"], 100)
            self.assertAlmostEqual(assessment["limitedMetrics"]["return5"], prices.Close.iloc[-1] / prices.Close.iloc[-6] - 1)
            self.assertTrue(all(r["holdout"]["samples"] == 0 for r in assessment["validation"]))
            self.assertTrue(all(f["status"] == "unknown" for f in assessment["factors"] if f["id"] in {"break", "momentum", "confirmation"}))

    def test_short_history_with_actual_session_gap_is_not_a_limited_listing(self):
        prices = self.prices().tail(16).drop(self.prices().index[-4])
        result = evaluate_indicators(prices, prices.index[-1])
        self.assertEqual(result["rise"]["stage"], "incomplete")
        self.assertNotIn("limitedMetrics", result["rise"])

    def prices(self, sign=1):
        dates = _calendar(2026).sessions_in_range("2025-01-02", "2026-10-19")
        changes = np.random.default_rng(21).normal(0, .004, len(dates))
        changes[-8:] = sign * .02
        close = 100 * np.cumprod(1 + changes)
        frame = pd.DataFrame({"Close": close, "Volume": 100., "High": close + (.1 if sign == 1 else 1), "Low": close - (1 if sign == 1 else .1)}, index=dates)
        frame.loc[dates[-8:], "Volume"] = 400.
        return frame

    def test_both_directions_confirm_and_directional_volume_does_not_vote_twice(self):
        for sign, direction, opposite in [(1, "rise", "fall"), (-1, "fall", "rise")]:
            prices = self.prices(sign)
            result = evaluate_indicators(prices, prices.index[-1], prices, prices, "Technology")
            self.assertEqual(result[direction]["stage"], "confirmed")
            self.assertEqual(result[direction]["factors"][0]["status"], "met")
            self.assertEqual(result[opposite]["factors"][0]["status"], "not_met")
            json.dumps(result, allow_nan=False)

    def test_future_bars_cannot_change_score_or_validation(self):
        prices = self.prices()
        expected = prices.index[-1]
        original = evaluate_indicators(prices, expected, prices)
        future = prices.copy()
        future.loc[expected + pd.Timedelta(days=1)] = [1., 1000000., 2., .1]
        self.assertEqual(original, evaluate_indicators(future, expected, future))

    def test_benchmarks_are_unknown_without_data_and_missing_sessions_are_excluded(self):
        prices = self.prices()
        result = evaluate_indicators(prices, prices.index[-1])
        factors = {f["id"]: f for f in result["rise"]["factors"]}
        self.assertEqual(factors["market"]["status"], "unknown")
        self.assertEqual(factors["sector"]["status"], "unknown")
        self.assertEqual(result["rise"]["coverage"], 70)
        missing = prices.drop(prices.index[-4])
        self.assertEqual(evaluate_indicators(missing, prices.index[-1])["rise"]["stage"], "incomplete")

    def test_relative_strength_compares_aligned_returns_without_forward_fill(self):
        prices = self.prices()
        benchmark = prices.copy()
        benchmark.loc[benchmark.index[-6:], "Close"] = benchmark.Close.iloc[-6]
        result = evaluate_indicators(prices, prices.index[-1], benchmark, benchmark)
        factors = {f["id"]: f for f in result["rise"]["factors"]}
        self.assertEqual(factors["market"]["status"], "met")
        missing = benchmark.drop(benchmark.index[-1])
        factors = {f["id"]: f for f in evaluate_indicators(prices, prices.index[-1], missing)["rise"]["factors"]}
        self.assertEqual(factors["market"]["status"], "unknown")

    def test_holdout_excludes_unsettled_and_overlapping_outcomes(self):
        prices = self.prices()
        result = evaluate_indicators(prices, prices.index[-1])
        for direction in ("rise", "fall"):
            for report in result[direction]["validation"]:
                self.assertLessEqual(report["baseline"]["samples"], int(len(prices) * .3) // report["horizon"] + 1)
                self.assertEqual(report["through"], prices.index[-1].date().isoformat())
                self.assertEqual(report["status"], "insufficient")

    def test_sec_context_uses_signal_close_and_preserves_unknowns(self):
        report = {"agent": "fundamental", "status": "error", "score": None, "summary": "Unavailable", "sources": [], "evidence": []}
        with patch("sp500_ml.risk_indicators._context_cache", {}), patch("sp500_ml.fundamental_agent.analyze_fundamental", return_value=report) as financial, patch("sp500_ml.sentiment_agent.analyze_sentiment", return_value={**report, "agent": "sentiment"}):
            result = sec_context("AMD", "2026-10-19")
            sec_context("AMD", "2026-10-19")
            self.assertEqual(financial.call_count, 2)
        self.assertEqual(result["asOf"], "2026-10-19T20:00:00+00:00")
        self.assertIsNone(result["reports"][0]["score"])
        self.assertEqual(financial.call_args.kwargs["as_of"], result["asOf"])

    def test_new_detail_routes_require_authentication(self):
        from tests.test_auth import invoke_asgi
        for path in ("/api/market-watch/indicator", "/api/market-watch/context"):
            with self.subTest(path=path):
                self.assertEqual(asyncio.run(invoke_asgi("GET", path)), 401)

    def test_first_core_setup_is_early_before_confirmation(self):
        prices = self.prices()
        stages = [evaluate_indicators(prices.iloc[:-i] if i else prices, prices.index[-i-1])["rise"]["stage"] for i in range(7, -1, -1)]
        self.assertIn("early", stages)
        self.assertEqual(stages[-1], "confirmed")
