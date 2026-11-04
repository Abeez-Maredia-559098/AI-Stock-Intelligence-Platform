"""Legacy artifacts should trigger the dashboard's retraining flow before saving."""
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import pandas as pd

from sp500_ml.models import ModelRetrainingRequired
from sp500_ml.training import _forecast_latest_close


class TrainingProvenanceTests(unittest.TestCase):
    def forecast(self, metadata):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            model_path = root / "model.joblib"
            prices = root / "prices.csv"
            model_path.write_bytes(b"model")
            prices.write_text("Date,Close\n2026-01-06,100\n")
            estimator = Mock()
            estimator.predict.return_value = [.01]
            bundle = dict(ticker="AAA", model_type="ridge", target_key="open_to_close",
                          features=["close"], model=estimator, history_start="2015-01-01", **metadata)
            features = pd.DataFrame({"close": [100.]}, index=pd.to_datetime(["2026-01-06"]))
            with patch("sp500_ml.training._model_artifact_paths", return_value=(model_path, None, None)), patch("sp500_ml.training._ticker_file", return_value=prices), patch("sp500_ml.training.joblib.load", return_value=bundle), patch("sp500_ml.training._drop_incomplete_session", side_effect=lambda value: value), patch("sp500_ml.training._load_market_data"), patch("sp500_ml.training.build_features", return_value=features):
                return _forecast_latest_close("AAA", "ridge")[0]

    def test_missing_or_invalid_provenance_requires_retraining(self):
        valid = dict(trained_through="2026-01-05", trained_at_utc="2026-01-06T18:00:00Z")
        cases = [{}, {"trained_through": valid["trained_through"]}]
        for field, values in {"trained_through": [None, "NaT", "bad-date", "2026-01-05T12:00:00Z"], "trained_at_utc": [None, "NaT", "bad-date", "2026-01-06", "2099-01-01T00:00:00Z"]}.items():
            cases.extend({**valid, field: value} for value in values)
        for metadata in cases:
            with self.subTest(metadata=metadata), self.assertRaises(ModelRetrainingRequired):
                self.forecast(metadata)

    def test_valid_provenance_is_preserved(self):
        record = self.forecast(dict(trained_through="2026-01-05", trained_at_utc="2026-01-06T18:00:00Z"))
        self.assertEqual(record["model_trained_through"], "2026-01-05")
        self.assertEqual(record["model_trained_at_utc"], "2026-01-06T18:00:00Z")

    def test_training_after_signal_still_rejected(self):
        with self.assertRaisesRegex(RuntimeError, "training extends past"):
            self.forecast(dict(trained_through="2026-01-07", trained_at_utc="2026-01-07T18:00:00Z"))
