from contextlib import nullcontext
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import pandas as pd

from sp500_ml import horizon_backtest as batch


def report():
    return {"zero_return_baseline_mean_absolute_return_error": .1, "mean_absolute_return_error": .08,
            "directional_accuracy": .6, "validation_rows": 100, "purge_gap_sessions": 15,
            "validation_folds": [{"validation_start": "2020-01-01", "validation_end": "2021-01-01"}],
            "trading": {"trades": 10, "wins": 6, "losses": 4, "win_rate": .6, "cumulative_return": .1}}


class HorizonBatchTests(unittest.TestCase):
    def test_narrowing_to_apple_reuses_results_and_preserves_original(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            original = root / "original"
            config = {"runId": "original", "method": batch.METHOD, "historyStart": "2015-01-01", "asOf": "2026-10-23", "tickers": ["AAPL", "MSFT"], "models": ["ridge", "hist_gradient_boosting", "hybrid"], "targets": list(batch.TARGETS), "total": 30}
            rows = [{"ticker": "AAPL", "model": model, "target": target, "status": "ok", "directionalAccuracy": .6} for model in config["models"] for target in config["targets"]]
            batch._write(original / "config.json", config)
            batch._write(original / "stocks" / "AAPL.json", {"ticker": "AAPL", "results": rows})
            with patch.object(batch, "ROOT", root), patch.object(batch, "load_environment"):
                status = batch.narrow_batch("original", ["AAPL"])
            self.assertEqual(status["total"], 15)
            self.assertEqual(status["successful"], 15)
            self.assertEqual(status["state"], "complete")
            selected = json.loads((root / status["runId"] / "config.json").read_text())
            self.assertEqual(selected["tickers"], ["AAPL"])
            self.assertEqual(selected["asOf"], config["asOf"])
            self.assertEqual(json.loads((original / "config.json").read_text())["tickers"], ["AAPL", "MSFT"])
            with patch.object(batch, "ROOT", root), patch.object(batch, "load_environment"):
                fresh = batch.narrow_batch("original", ["AAPL"], reuse=False)
            self.assertEqual(fresh["completed"], 0)
            self.assertEqual(fresh["state"], "queued")
            self.assertTrue(json.loads((root / fresh["runId"] / "config.json").read_text())["recomputeForDrawdown"])

    def test_resume_preserves_finished_models_and_completes_remaining(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            folder = root / "testrun"
            batch._write(folder / "config.json", {"method": batch.METHOD, "historyStart": "2015-01-01", "asOf": "2026-10-23", "tickers": ["AAA"], "targets": ["open_to_close_15d"], "models": ["ridge", "hybrid"], "total": 2})
            with patch.object(batch, "ROOT", root), patch.object(batch, "load_environment"), patch.object(batch, "exclusive_cloud_operation", return_value=nullcontext()), patch.object(batch, "refresh_search_prices"), patch.object(batch, "_load_market_data", return_value=pd.DataFrame(index=pd.to_datetime(["2026-10-23"]))), patch.object(batch, "prepare_features", return_value=(pd.DataFrame(), {"dataFingerprint": "fixture"})), patch.object(batch, "_walk_forward_metrics", return_value=report()) as fit:
                first = batch.run_batch("testrun", max_new_tasks=1)
                self.assertEqual(first["completed"], 1)
                self.assertEqual(first["state"], "checkpointed")
                second = batch.run_batch("testrun")
                self.assertEqual(second["state"], "complete")
                self.assertEqual(second["successful"], 2)
                self.assertEqual(fit.call_count, 2)
                self.assertEqual(len(json.loads((folder / "stocks" / "AAA.json").read_text())["results"]), 2)
                self.assertIn("baselineImprovement", (folder / "results.csv").read_text())

    def test_low_sample_and_baseline_are_explicit(self):
        row = batch.compact_result("AAA", "ridge", "open_to_close_15d", report(), {})
        self.assertAlmostEqual(row["baselineImprovement"], .2)
        self.assertIsNotNone(row["independentSampleWarning"])

    def test_shared_cohort_labels_end_before_untouched_holdout(self):
        dates = pd.bdate_range("2015-01-01", periods=2600)
        features = pd.DataFrame({"next_252d_date": pd.Series(dates, index=dates).shift(-252)}, index=dates)
        features.attrs["input_as_of"] = dates[-1]
        prices = pd.DataFrame({"Close": 100.}, index=dates)
        with patch.object(batch, "_ticker_file", return_value=Path(__file__)), patch.object(batch, "read_csv", return_value=prices), patch.object(batch, "_drop_incomplete_session", side_effect=lambda frame: frame), patch.object(batch, "build_features", return_value=features):
            development, metadata = batch.prepare_features("AAA", str(dates[-1].date()), prices)
        self.assertLess(development.next_252d_date.max(), pd.Timestamp(metadata["holdoutStarts"]))


if __name__ == "__main__":
    unittest.main()
