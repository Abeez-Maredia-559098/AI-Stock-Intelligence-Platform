"""Check faster execution preserves inputs, estimator outputs and thread state."""
from contextvars import ContextVar
import threading
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd
from threadpoolctl import threadpool_info, threadpool_limits

from sp500_ml import features, training
from sp500_ml.cloud_data import RemotePath
from sp500_ml.models import _new_model


class TrainingSpeedTests(unittest.TestCase):
    def test_training_bounds_native_threads_and_restores_them_on_error(self):
        before = [(pool["filepath"], pool["num_threads"]) for pool in threadpool_info()]
        def inspect(_):
            self.assertTrue(all(pool["num_threads"] == 1 for pool in threadpool_info()))
            raise ValueError("stop before training")
        with patch.object(training, "_normalize_ticker", side_effect=inspect), self.assertRaisesRegex(ValueError, "stop before"):
            training.train_model("AAA", model_type="hybrid")
        self.assertEqual(before, [(pool["filepath"], pool["num_threads"]) for pool in threadpool_info()])

    def test_sector_cloud_reads_overlap_and_preserve_order_dates_and_context(self):
        context = ContextVar("test_sector_context", default=None)
        context.set("verified-lease")
        barrier = threading.Barrier(3)
        def read(path, **kwargs):
            self.assertEqual(context.get(), "verified-lease")
            barrier.wait(timeout=5)
            number = {"AAA": 1., "BBB": 2., "CCC": 3.}[path.stem]
            return pd.DataFrame({"Close": [number]}, index=pd.DatetimeIndex(["2026-10-22T00:00:00Z"], name="Date"))
        with patch.object(features, "SECTOR_ETFS", {"AAA": "A", "BBB": "B", "CCC": "C"}), patch.object(RemotePath, "exists", return_value=True), patch.object(features, "read_csv", side_effect=read):
            frame = features._load_sector_data()
        self.assertEqual(frame.columns.tolist(), ["AAA", "BBB", "CCC"])
        self.assertEqual(frame.iloc[0].tolist(), [1., 2., 3.])
        self.assertIsNone(frame.index.tz)
        self.assertEqual(frame.index[0], pd.Timestamp("2026-10-22"))

    def test_missing_sector_is_optional_but_failed_read_is_not_silenced(self):
        with patch.object(features, "SECTOR_ETFS", {"AAA": "A"}), patch.object(RemotePath, "exists", return_value=False):
            self.assertTrue(features._load_sector_data().empty)
        with patch.object(features, "SECTOR_ETFS", {"AAA": "A"}), patch.object(RemotePath, "exists", return_value=True), patch.object(features, "read_csv", side_effect=RuntimeError("checksum failure")):
            with self.assertRaisesRegex(RuntimeError, "checksum failure"):
                features._load_sector_data()

    def test_thread_budget_preserves_both_hybrid_components_and_calibration(self):
        rng = np.random.default_rng(42)
        x = pd.DataFrame(rng.normal(size=(400, 8)))
        y = x[0] * .01 + x[1] ** 2 * .006
        with threadpool_limits(limits=2):
            previous = _new_model("hybrid").fit(x, y)
            old_parts = previous.predict_components(x.tail(20))
        with threadpool_limits(limits=1):
            faster = _new_model("hybrid").fit(x, y)
            new_parts = faster.predict_components(x.tail(20))
        self.assertEqual(previous.ridge_weight_, faster.ridge_weight_)
        self.assertEqual(previous.calibration_["purge_gap_sessions"], faster.calibration_["purge_gap_sessions"])
        for old, new in zip(old_parts, new_parts):
            np.testing.assert_allclose(old, new, rtol=1e-9, atol=1e-12)


if __name__ == "__main__":
    unittest.main()
