import unittest
from unittest.mock import patch, Mock

import numpy as np
import pandas as pd

from sp500_ml import features, backtest
from sp500_ml.horizons import TARGET_HORIZONS, horizon, target_date_column, target_close_column, purge_sessions
from sp500_ml.models import MODEL_TARGET_COLUMNS, _artifact_prefix
from sp500_ml.prediction_store import build_prediction
from sp500_ml.sessions import _calendar


class ForecastHorizonTests(unittest.TestCase):
    def test_all_estimators_fit_yearly_purged_training(self):
        from threadpoolctl import threadpool_limits
        x = pd.DataFrame({"x": np.sin(np.arange(1200) / 30), "trend": np.arange(1200) / 1200})
        y = pd.Series(np.sin(np.arange(1200) / 100) * .1)
        with threadpool_limits(limits=1):
            for model in ("ridge", "hist_gradient_boosting", "hybrid"):
                with self.subTest(model=model):
                    estimator, _ = backtest._fit_tuned_model(model, x, y, purge_gap=252)
                    self.assertTrue(np.isfinite(estimator.predict(x.tail(2))).all())

    def test_yearly_walk_forward_purges_full_horizon(self):
        target = "open_to_close_252d"
        dates = pd.bdate_range("2015-01-01", periods=2500)
        frame = pd.DataFrame({"x": np.arange(len(dates)), "next_open": 100., "next_close": 101., "next_date": dates + pd.offsets.BDay(), target_close_column(target): 120., target_date_column(target): dates + pd.offsets.BDay(252), MODEL_TARGET_COLUMNS[target]: .2}, index=dates)
        trained = []
        def fit(model_type, x, y, alpha, gap):
            self.assertGreaterEqual(gap, 252)
            trained.append(x.index)
            estimator = Mock()
            def predict(validation):
                self.assertLess(frame.loc[x.index, target_date_column(target)].max(), validation.index.min())
                return np.full(len(validation), .1)
            estimator.predict.side_effect = predict
            return estimator, {}
        with patch.object(backtest, "_fit_tuned_model", side_effect=fit), patch.object(backtest, "_available_features", return_value=["x"]):
            report = backtest._walk_forward_metrics(frame, target_key=target)
        self.assertEqual(len(trained), 5)
        self.assertEqual(report["purge_gap_sessions"], 252)

    def test_labels_use_requested_future_close_and_leave_unfinished_unknown(self):
        dates = pd.bdate_range("2020-01-01", periods=650)
        close = pd.Series(np.arange(650) + 100., index=dates)
        prices = pd.DataFrame({"Open": close - 1, "High": close + 2, "Low": close - 2, "Close": close, "Volume": 10000}, index=dates)
        with patch.object(features, "_load_sector_data", return_value=pd.DataFrame(index=dates)), patch.object(features, "_load_vix_data", return_value=pd.Series(dtype=float)):
            frame = features.build_features(prices, prices)
        signal = frame.index[0]
        index = dates.get_loc(signal)
        for target, days in TARGET_HORIZONS.items():
            with self.subTest(target=target):
                row = frame.loc[signal]
                self.assertEqual(row[target_date_column(target)], dates[index + days])
                self.assertAlmostEqual(row[MODEL_TARGET_COLUMNS[target]], close.iloc[index + days] / prices.Open.iloc[index + 1] - 1)
                self.assertTrue(pd.isna(frame.iloc[-1][MODEL_TARGET_COLUMNS[target]]))

    def test_artifacts_are_separate_for_every_period(self):
        paths = [_artifact_prefix("AAPL", "ridge", target) for target in TARGET_HORIZONS]
        self.assertEqual(len(set(paths)), 7)
        self.assertTrue(all(purge_sessions(target) >= days for target, days in TARGET_HORIZONS.items()))

    def test_saved_exit_uses_exchange_sessions_not_calendar_days(self):
        calendar = _calendar(2026)
        for target, days in TARGET_HORIZONS.items():
            record = {"ticker": "AAPL", "target_key": target, "as_of": "2026-10-23", "predicted_return": .02, "model_trained_through": "2026-10-22", "model_trained_at_utc": "2026-10-23T00:00:00Z"}
            saved = build_prediction(record, "ridge", "test-hash", now=pd.Timestamp("2026-10-24T01:00:00Z"))
            self.assertEqual(saved["entryDate"], "2026-10-26")
            self.assertEqual(saved["exitDate"], calendar.session_offset(pd.Timestamp("2026-10-26"), days - 1).date().isoformat())

    def test_long_trading_results_use_correct_exit_and_nonoverlapping_entries(self):
        target = "open_to_close_63d"
        dates = pd.bdate_range("2020-01-01", periods=130)
        frame = pd.DataFrame({"next_open": 100., "next_close": 101., "next_date": dates + pd.offsets.BDay(), target_close_column(target): 120., target_date_column(target): dates + pd.offsets.BDay(63), MODEL_TARGET_COLUMNS[target]: .2}, index=dates)
        result = backtest._trade_results(np.full(130, .2), frame, .01, 0, target)
        self.assertEqual(len(result), 3)
        self.assertEqual(list(result.signal_date), list(dates[::horizon(target)]))
        self.assertEqual(list(result.exit_date), list(frame[target_date_column(target)].iloc[::63]))


if __name__ == "__main__":
    unittest.main()
