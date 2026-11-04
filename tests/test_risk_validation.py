import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from sp500_ml import investment_risk as risk
from sp500_ml import risk_validation as validation


def prices(start="2008-01-02", end="2027-04-01"):
    import exchange_calendars as xcals
    calendar = xcals.get_calendar("XNYS", start=start, end=end)
    index = calendar.sessions_in_range(start, end)
    close = 100 * np.cumprod(1 + np.sin(np.arange(len(index)) / 17) * .004)
    return pd.DataFrame({"Close": close, "Open": close * .999, "Volume": 10_000_000}, index=index)


class RiskValidationTests(unittest.TestCase):
    def test_different_horizons_have_correct_lengths_and_no_future_inputs(self):
        frame = prices()
        expected = pd.Timestamp("2026-10-23")
        windows = risk.evaluate_windows(frame, expected, frame)["windows"]
        for years in (1, 3, 5):
            self.assertEqual(windows[str(years)]["sessions"], 252 * years + 1)
            self.assertEqual(windows[str(years)]["requiredSessions"], 252 * years + 1)
            self.assertEqual(windows[str(years)]["asOf"], "2026-10-23")
        with self.assertRaises(ValueError): risk.evaluate_risk(frame, expected, frame, years=2)

    def test_historical_check_only_passes_prior_data_to_scoring_and_never_validates_small_samples(self):
        frame = prices()
        calls = []
        def score(data, cutoff, market, years):
            self.assertLessEqual(data.index.max(), cutoff)
            self.assertLessEqual(market.index.max(), cutoff)
            calls.append(cutoff)
            return {"score": 50, "level": "Moderate"}
        with patch.object(risk, "evaluate_risk", side_effect=score):
            result = validation.historical_check(frame, frame, pd.Timestamp("2026-10-23"))
        self.assertGreater(len(calls), 10)
        self.assertEqual(result["status"], "exploratory")
        self.assertFalse(result["laterPeriod"]["sufficient"])
        self.assertFalse(result["laterPeriod"]["orderedLosses"])
        self.assertIn("not established", result["conclusion"])

    def test_snapshot_is_immutable_and_prospective_outcomes_wait_for_completion(self):
        with tempfile.TemporaryDirectory() as directory, patch.object(validation, "OBSERVATIONS", Path(directory)), patch.object(validation, "utc_now", return_value=pd.Timestamp("2026-10-23T22:00:00Z")):
            scan = {"version": risk.VERSION, "complete": True, "expectedSession": "2026-10-23", "rows": [{"ticker": "AAA", "windows": {"1": {"score": 50, "level": "Moderate"}}}]}
            validation.record_snapshot(scan)
            file = next(Path(directory).glob("*.json"))
            original = file.read_bytes()
            scan["rows"][0]["windows"]["1"]["score"] = 99
            validation.record_snapshot(scan)
            self.assertEqual(file.read_bytes(), original)
            frame = prices()
            pending = validation.prospective_check("AAA", frame, pd.Timestamp("2026-10-23"))
            self.assertEqual(pending["matureSamples"], 0)
            self.assertEqual(pending["status"], "collecting")
            snapshot = json.loads(original)
            mature = validation.prospective_check("AAA", frame, pd.Timestamp(snapshot["exitDate"]))
            self.assertEqual(mature["matureSamples"], 1)
            self.assertEqual(mature["groups"][1]["samples"], 1)
            self.assertFalse(mature["groups"][1]["sufficient"])

    def test_missing_future_outcomes_are_not_treated_as_zero_loss(self):
        frame = prices()
        signal = pd.Timestamp("2026-10-23")
        calendar = risk._risk_calendar(2026)
        entry, end = calendar.next_session(signal), calendar.session_offset(signal, 63)
        self.assertIsNone(validation._outcome(frame.Close.drop(entry), signal, entry, end, calendar))


if __name__ == "__main__":
    unittest.main()
