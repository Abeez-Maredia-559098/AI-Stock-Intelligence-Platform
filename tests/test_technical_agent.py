"""Offline coverage for technical evidence and unavailable-data safeguards."""
import json
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from sp500_ml.sessions import _calendar
from sp500_ml.technical_agent import analyze_technical


class TechnicalAgentTests(unittest.TestCase):
    def prices(self, end="2026-10-20", count=90, direction=1):
        index = _calendar(pd.Timestamp(end).year).sessions_in_range("2026-01-01", end)[-count:]
        close = np.linspace(100, 140 if direction > 0 else (70 if direction < 0 else 100), len(index))
        return pd.DataFrame({"Open": close, "High": close + 1, "Low": close - 1, "Close": close, "Volume": 1000.0}, index=index)

    def test_complete_history_yields_explained_json_safe_evidence(self):
        prices = self.prices()
        original = prices.copy()
        result = analyze_technical("aapl", "2026-10-20", prices=prices)
        self.assertEqual(result["status"], "ok", result)
        self.assertGreater(result["score"], .5)
        self.assertEqual(result["metrics"]["rsi14"], 100)
        self.assertEqual(result["metrics"]["relative_volume20"], 1)
        self.assertEqual(result["metrics"]["lag_sessions"], 0)
        self.assertTrue(all(e["source"].startswith("https://finance.yahoo.com/") for e in result["evidence"]))
        json.dumps(result, allow_nan=False)
        pd.testing.assert_frame_equal(prices, original)

    def test_falling_history_is_negative_and_flat_history_is_neutral(self):
        falling = analyze_technical("AAPL", "2026-10-20", prices=self.prices(direction=-1))
        flat = analyze_technical("AAPL", "2026-10-20", prices=self.prices(direction=0))
        self.assertLess(falling["score"], -.5)
        self.assertEqual(flat["score"], 0)
        self.assertEqual(flat["metrics"]["rsi14"], 50)

    def test_intraday_spike_is_not_used_until_session_completes(self):
        bars = self.prices(end="2026-10-21")
        bars.iloc[-1, bars.columns.get_loc("Close")] = 10000
        bars.iloc[-1, bars.columns.get_loc("High")] = 10001
        result = analyze_technical("AAPL", "2026-10-21T18:00:00Z", prices=bars)
        self.assertEqual(result["status"], "ok", result)
        self.assertEqual(result["metrics"]["latest_session"], "2026-10-20")
        self.assertLess(result["metrics"]["close"], 200)
        self.assertTrue(any("not-yet-completed" in warning for warning in result["warnings"]))

    def test_early_close_buffer_and_weekend_use_exchange_calendar(self):
        bars = self.prices(end="2026-11-27")
        before = analyze_technical("AAPL", "2026-11-27T18:15:00Z", prices=bars)
        after = analyze_technical("AAPL", "2026-11-27T18:31:00Z", prices=bars)
        weekend = analyze_technical("AAPL", "2026-11-29", prices=bars)
        self.assertEqual(before["metrics"]["latest_session"], "2026-11-25")
        self.assertEqual(after["metrics"]["latest_session"], "2026-11-27")
        self.assertEqual(weekend["metrics"]["lag_sessions"], 0)

    def test_stale_history_cannot_produce_directional_score(self):
        result = analyze_technical("AAPL", "2026-10-20", prices=self.prices(end="2026-10-01"))
        self.assertEqual(result["status"], "insufficient_data")
        self.assertIsNone(result["score"])
        self.assertGreater(result["metrics"]["lag_sessions"], 2)

    def test_missing_recent_bars_fail_even_if_latest_is_present(self):
        bars = self.prices().drop(self.prices().index[-5:-2])
        result = analyze_technical("AAPL", "2026-10-20", prices=bars)
        self.assertEqual(result["status"], "insufficient_data")
        self.assertIsNone(result["score"])
        self.assertEqual(result["metrics"]["missing_recent_sessions"], 3)

    def test_invalid_prices_volume_and_duplicate_dates_fail_closed(self):
        for column, value in (("Close", 0), ("Volume", -10), ("Close", float("inf")), ("High", 1)):
            bars = self.prices()
            bars.iloc[-1, bars.columns.get_loc(column)] = value
            result = analyze_technical("AAPL", "2026-10-20", prices=bars)
            self.assertEqual(result["status"], "insufficient_data", (column, result))
            self.assertIsNone(result["score"])
        bars = self.prices()
        duplicate = pd.concat([bars, bars.tail(1)])
        self.assertIsNone(analyze_technical("AAPL", "2026-10-20", prices=duplicate)["score"])

    def test_zero_volume_is_explicitly_unavailable_not_infinite(self):
        bars = self.prices()
        bars["Volume"] = 0
        result = analyze_technical("AAPL", "2026-10-20", prices=bars)
        self.assertEqual(result["status"], "ok", result)
        self.assertIsNone(result["metrics"]["relative_volume20"])
        json.dumps(result, allow_nan=False)

    def test_storage_failure_is_safe_and_no_yahoo_download_occurs(self):
        with patch("sp500_ml.technical_agent.read_csv", side_effect=RuntimeError("private cloud token")), patch("yfinance.download") as download:
            result = analyze_technical("AAPL", "2026-10-20")
        self.assertEqual(result["status"], "insufficient_data")
        self.assertNotIn("private cloud token", json.dumps(result))
        download.assert_not_called()


if __name__ == "__main__":
    unittest.main()
