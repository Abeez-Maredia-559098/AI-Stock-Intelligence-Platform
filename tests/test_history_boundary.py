import io
from pathlib import Path
import unittest
from unittest.mock import patch

import pandas as pd

from sp500_ml.cloud_data import read_csv
from sp500_ml.data import _download_batch, _extract_ticker
from sp500_ml.history import START_DATE, since_start


class HistoryBoundaryTests(unittest.TestCase):
    def test_legacy_models_require_retraining(self):
        from sp500_ml import training
        from sp500_ml.models import ModelRetrainingRequired
        with patch.object(Path, "exists", return_value=True), patch.object(Path, "read_bytes", return_value=b"old"), patch.object(training.joblib, "load", return_value={"history_start": "2000-01-01"}):
            with self.assertRaises(ModelRetrainingRequired):
                training._forecast_latest_close("AAPL", "ridge", model_path=Path("old.joblib"), prices=pd.DataFrame())

    def test_cached_history_excludes_pre_2015(self):
        frame = read_csv(io.StringIO("Date,Close\n2014-12-31,10\n2015-01-02,11\n2026-10-22,12\n"), parse_dates=["Date"], index_col="Date")
        self.assertEqual(list(frame.Close), [11, 12])

    def test_timezone_boundary_and_non_time_records(self):
        frame = pd.DataFrame({"Close": [1, 2]}, index=pd.to_datetime(["2014-12-31", "2015-01-01"], utc=True))
        self.assertEqual(list(since_start(frame).Close), [2])
        records = pd.DataFrame({"prediction": [1]})
        self.assertIs(since_start(records), records)

    def test_download_cannot_request_older_history(self):
        with patch("sp500_ml.data.yf.download") as download:
            _download_batch(["AAPL"], "2000-01-01")
            self.assertEqual(download.call_args.kwargs["start"], START_DATE)

    def test_provider_response_is_filtered(self):
        prices = pd.DataFrame({name: [1, 2] for name in ["Open", "High", "Low", "Close", "Volume"]}, index=pd.to_datetime(["2014-12-31", "2015-01-02"]))
        self.assertEqual(len(_extract_ticker(prices, "AAPL")), 1)


if __name__ == "__main__":
    unittest.main()
