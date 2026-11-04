import asyncio
from contextlib import nullcontext
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import pandas as pd

from sp500_ml.backtest_drawdown import daily_drawdown
from sp500_ml.sessions import _calendar


class BacktestDrawdownTests(unittest.TestCase):
    def test_revised_data_creates_matching_new_results_and_curve(self):
        from sp500_ml import backtest_drawdown as module
        from sp500_ml.horizon_backtest import _write
        from tests.test_horizon_batch import report
        calculated = report()
        calculated["trade_log"] = pd.DataFrame()
        calculated["trading"]["max_drawdown"] = -.05
        curve = {"points": [], "maxDrawdown": -.1, "worstDate": "2020-02-01", "netReturn": .1}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            folder = root / "run"
            _write(folder / "config.json", {"tickers": ["AAPL"], "asOf": "2026-10-23", "models": ["ridge"], "targets": ["open_to_close_15d"], "total": 1, "transactionCostBpsPerSide": 10, "recomputeForDrawdown": True})
            with patch.object(module, "ROOT", root), patch.object(module, "load_environment"), patch.object(module, "exclusive_cloud_operation", return_value=nullcontext()), patch.object(module, "prepare_features", return_value=(pd.DataFrame(), {"dataFingerprint": "new-revision"})), patch.object(module, "_load_market_data", return_value=pd.DataFrame(index=pd.to_datetime(["2026-10-23"]))), patch.object(module, "read_csv", return_value=pd.DataFrame(index=pd.to_datetime(["2026-10-23"]))), patch.object(module, "_walk_forward_metrics", return_value=calculated), patch.object(module, "daily_drawdown", return_value=curve):
                status = module.run_drawdowns("run")
            self.assertEqual(status["successful"], 1)
            row = json.loads((folder / "stocks" / "AAPL.json").read_text())["results"][0]
            self.assertEqual(row["dataFingerprint"], "new-revision")
            self.assertEqual(row["maxDrawdown"], -.1)
            self.assertEqual(row["tradeExitMaxDrawdown"], -.05)
            self.assertIn("maxDrawdown", (folder / "results.csv").read_text())

    def fixture(self, enter=True):
        dates = _calendar(2026).sessions_in_range("2026-01-05", "2026-01-12")
        prices = pd.DataFrame({"Open": 100., "Close": [100., 80., 100., 100., 100., 100.]}, index=dates)
        trades = pd.DataFrame({"signal_date": [dates[0]], "execution_date": [dates[1]], "exit_date": [dates[3]], "next_open": [100.], "enter_long": [enter]})
        return prices, trades

    def test_holding_period_loss_is_visible_even_when_price_recovers_at_exit(self):
        prices, trades = self.fixture()
        result = daily_drawdown(prices, trades)
        self.assertAlmostEqual(result["maxDrawdown"], -.201)
        self.assertAlmostEqual(result["netReturn"], -.002)
        self.assertEqual(result["worstDate"], "2026-01-06")
        self.assertEqual(result["points"][0]["equity"], 1.)
        self.assertEqual(result["trades"], 1)

    def test_cash_only_strategy_stays_flat(self):
        prices, trades = self.fixture(False)
        result = daily_drawdown(prices, trades)
        self.assertEqual(result["maxDrawdown"], 0)
        self.assertEqual(result["netReturn"], 0)
        self.assertLess(result["referenceMaxDrawdown"], 0)

    def test_missing_close_is_not_interpolated(self):
        prices, trades = self.fixture()
        with self.assertRaisesRegex(ValueError, "complete positive closes"):
            daily_drawdown(prices.drop(prices.index[2]), trades)

    def test_overlapping_positions_are_rejected(self):
        prices, trades = self.fixture()
        duplicate = trades.copy()
        duplicate["execution_date"] = trades.iloc[0].exit_date
        with self.assertRaisesRegex(ValueError, "Overlapping"):
            daily_drawdown(prices, pd.concat([trades, duplicate]))

    def test_endpoint_requires_authentication(self):
        from tests.test_auth import invoke_asgi
        from sp500_ml.auth import AuthenticatedUser
        with patch("sp500_ml.backtest_drawdown.read_drawdowns", return_value={"curves": []}) as read:
            self.assertEqual(asyncio.run(invoke_asgi("GET", "/api/backtests/drawdown")), 401)
            read.assert_not_called()
            with patch("vercel_app.authenticate", return_value=AuthenticatedUser("alice", "token")):
                self.assertEqual(asyncio.run(invoke_asgi("GET", "/api/backtests/drawdown")), 200)


if __name__ == "__main__":
    unittest.main()
