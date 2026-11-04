import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import Mock, patch

import numpy as np
import pandas as pd

import dashboard_server
from sp500_ml import training


class ResultsSpeedTests(unittest.TestCase):
    def test_dashboard_fast_path_skips_unused_details_and_reuses_loaded_inputs(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prices = root / "AAA.csv"
            pd.DataFrame({"Close": [100., 101.], "Volume": [100, 100]}, index=pd.to_datetime(["2026-01-05", "2026-01-06"])).to_csv(prices, index_label="Date")
            model, metrics = root / "model.joblib", root / "metrics.json"
            model.write_bytes(b"verified model")
            metrics.write_text(json.dumps({"ticker": "AAA", "model_type": "ridge", "target_key": "open_to_close", "target": "next-session open-to-close return"}))
            forecast = {"predicted_return": .01, "as_of": "2026-01-06"}
            with patch.object(dashboard_server.sp500_ml, "_ticker_file", return_value=prices), patch.object(dashboard_server.sp500_ml, "_model_artifact_paths", return_value=(model, metrics, root / "trades.csv")) as resolve, patch.object(dashboard_server.sp500_ml, "_load_latest_prediction", return_value=(forecast, "hash")) as predict, patch("dashboard_server._read_model_inspection", side_effect=AssertionError("Unused inspection loaded")) as inspect, patch.object(dashboard_server.sp500_ml, "_price_files", side_effect=AssertionError("Unused inventory loaded")) as inventory, patch.object(dashboard_server.sp500_ml, "MODEL_DIR", root), patch.object(dashboard_server.sp500_ml, "NEWS_DIR", root):
                state = dashboard_server._read_dashboard_state("AAA", "ridge", include_paper=False, include_details=False)
            self.assertEqual(state["forecast"], forecast)
            self.assertTrue(state["modelReady"])
            self.assertEqual(state["quote"]["close"], 101.)
            self.assertEqual(state["metrics"]["ticker"], "AAA")
            self.assertEqual(resolve.call_count, 2)  # Initial and final active-generation verification.
            inspect.assert_not_called()
            inventory.assert_not_called()
            self.assertEqual(predict.call_args.kwargs["model_path"], model)
            self.assertEqual(len(predict.call_args.kwargs["prices"]), 2)

    def test_dashboard_fast_path_still_rejects_a_model_changed_during_loading(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prices = root / "AAA.csv"
            pd.DataFrame({"Close": [100.], "Volume": [100]}, index=pd.to_datetime(["2026-01-06"])).to_csv(prices, index_label="Date")
            model = root / "missing.joblib"
            paths = (model, root / "metrics.json", root / "trades.csv")
            with patch.object(dashboard_server.sp500_ml, "_ticker_file", return_value=prices), patch.object(dashboard_server.sp500_ml, "_model_artifact_paths", side_effect=[paths, (root / "replacement.joblib", paths[1], paths[2])]), patch.object(dashboard_server.sp500_ml, "MODEL_DIR", root), patch.object(dashboard_server.sp500_ml, "NEWS_DIR", root):
                with self.assertRaisesRegex(RuntimeError, "changed while loading"):
                    dashboard_server._read_dashboard_state("AAA", "ridge", include_paper=False, include_details=False)

    def test_hybrid_reuses_prices_and_predicts_each_component_once_at_common_session(self):
        with tempfile.TemporaryDirectory() as directory:
            model_path = Path(directory) / "model.joblib"
            model_path.write_bytes(b"verified hybrid model")
            dates = pd.to_datetime(["2026-01-05", "2026-01-06"])
            prices = pd.DataFrame({"Close": [100., 101.]}, index=dates)
            features = pd.DataFrame({"close": [100., 101.]}, index=dates)
            features.attrs["input_as_of"] = dates[0]
            estimator = Mock(ridge_weight_=.25)
            estimator.predict.side_effect = AssertionError("Hybrid components must not be predicted twice")
            estimator.predict_components.return_value = (np.array([.02]), np.array([.04]))
            bundle = {"ticker": "AAA", "model_type": "hybrid", "target_key": "open_to_close", "model": estimator,
                      "features": ["close"], "history_start": "2015-01-01", "trained_through": "2026-01-02", "trained_at_utc": "2026-01-05T00:00:00Z"}
            with patch.object(training, "_model_artifact_paths", side_effect=AssertionError("Model already resolved")), patch.object(training, "read_csv", side_effect=AssertionError("Prices already loaded")), patch.object(training.joblib, "load", return_value=bundle), patch.object(training, "_drop_incomplete_session", side_effect=lambda value: value), patch.object(training, "_load_market_data"), patch.object(training, "build_features", return_value=features) as build:
                record, fingerprint, path = training._forecast_latest_close("AAA", "hybrid", model_path=model_path, prices=prices)
            self.assertEqual(record["as_of"], "2026-01-05")
            self.assertAlmostEqual(record["predicted_return"], .035)
            self.assertEqual(record["hybrid"]["ridgeReturn"], .02)
            self.assertEqual(record["hybrid"]["boostingReturn"], .04)
            self.assertEqual(path, model_path)
            self.assertEqual(len(fingerprint), 64)
            self.assertEqual(estimator.predict_components.call_count, 1)
            self.assertEqual(build.call_count, 1)


if __name__ == "__main__":
    unittest.main()
