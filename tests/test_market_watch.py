import asyncio
import copy
import os
import threading
import unittest
from contextlib import nullcontext
from unittest.mock import Mock, patch

import pandas as pd

from sp500_ml import market_watch as watch
from sp500_ml.auth import AuthenticatedUser
from tests.test_auth import invoke_asgi


class MarketWatchTests(unittest.TestCase):
    def test_completed_scan_repairs_failed_stock_without_rescanning_universe(self):
        current = {"complete": True, "processed": 2, "expectedSession": "2026-10-19", "unavailable": ["BAD"], "rows": [{"ticker": "GOOD", "status": "no_signal"}]}
        now = pd.Timestamp("2026-10-19T23:00Z")
        with patch.object(watch, "_scan_stock", return_value={"ticker": "BAD", "status": "no_signal"}) as scan, patch.object(watch, "_rpc", return_value={"id": "saved"}):
            result = watch._repair_completed_scan(current, now, pd.Timestamp("2026-10-19"))
        scan.assert_called_once()
        self.assertEqual(scan.call_args.args[0], "BAD")
        self.assertEqual(result["unavailable"], [])
        self.assertEqual(result["processed"], 2)

    def test_short_history_is_accounted_for_and_not_retried_as_a_download_failure(self):
        current = {"complete": True, "unavailable": [], "rows": [{"ticker": "NEW", "status": "incomplete", "enhanced": {"rise": {"stage": "limited_history"}}, "coverageNote": "Short history: 16 trading sessions available; at least 26 are needed."}]}
        with patch.object(watch, "_scan_stock") as scan, patch.object(watch, "_rpc") as rpc:
            watch._repair_completed_scan(current, pd.Timestamp("2026-10-19T23:00Z"), pd.Timestamp("2026-10-19"))
        scan.assert_not_called()
        rpc.assert_not_called()

    def setUp(self):
        benchmark_patch = patch.object(watch, "_benchmark_inputs", return_value=({}, {}))
        benchmark_patch.start()
        self.addCleanup(benchmark_patch.stop)

    def test_fall_candidates_use_completed_bars_and_bearish_checks(self):
        from sp500_ml.sessions import _calendar
        dates = _calendar(2026).sessions_in_range("2026-08-01", "2026-10-19")
        prices = pd.DataFrame({"Close": [150-i for i in range(len(dates))], "Volume": 100.}, index=dates)
        prices["High"] = prices.Close + 1
        prices["Low"] = prices.Close - 1
        prices.loc[dates[-3:], "Volume"] = 200.
        # This future rebound must not affect the current bearish ranking.
        prices.loc[pd.Timestamp("2026-10-20")] = [200., 100., 201., 199.]
        with patch.object(watch, "refresh_search_prices", return_value=({}, prices)) as refresh:
            row = watch._scan_stock("AMD", pd.Timestamp("2026-10-19T23:00Z"), dates[-1])
        self.assertEqual(refresh.call_count, 1)
        self.assertEqual(row["asOf"], "2026-10-19")
        self.assertEqual(row["met"], 1)
        self.assertEqual(row["fall"]["met"], 3)
        self.assertEqual(row["fall"]["status"], "watch")
        self.assertEqual([c["id"] for c in row["fall"]["checks"]], ["volume", "momentum", "breakdown"])

    def test_fall_candidates_preserve_missing_session_exclusions(self):
        from sp500_ml.sessions import _calendar
        dates = _calendar(2026).sessions_in_range("2026-08-01", "2026-10-19")
        prices = pd.DataFrame({"Close": [150-i for i in range(len(dates))], "Volume": 200.}, index=dates).drop(dates[-5])
        with patch.object(watch, "refresh_search_prices", return_value=({}, prices)):
            row = watch._scan_stock("AMD", pd.Timestamp("2026-10-19T23:00Z"), dates[-1])
        self.assertEqual(row["fall"]["status"], "incomplete")

    def test_hosted_routes_require_auth_and_share_only_market_results(self):
        for method, path, function in [("GET", "/api/market-watch", "read_scan"), ("POST", "/api/market-watch/scan", "scan_batch")]:
            with patch.object(watch, function, return_value={"scan": None}) as action:
                self.assertEqual(asyncio.run(invoke_asgi(method, path)), 401)
                action.assert_not_called()
                with patch("vercel_app.authenticate", return_value=AuthenticatedUser("alice", "token")):
                    self.assertEqual(asyncio.run(invoke_asgi(method, path)), 200)
                    action.side_effect = RuntimeError("private-provider-response")
                    self.assertEqual(asyncio.run(invoke_asgi(method, path)), 502)

    def test_resume_scans_unsearched_stocks_and_checkpoints_failures(self):
        universe = ["A" + chr(65 + i // 26) + chr(65 + i % 26) for i in range(400)]
        stored = None
        writes = []
        barrier = threading.Barrier(watch.SCAN_WORKERS)
        lease = {"key": "market-checklist", "owner": "test-worker"}
        token = watch._lease.set(lease)
        self.addCleanup(watch._lease.reset, token)
        def rpc(kind, name, **args):
            nonlocal stored
            if name == "latest":
                restored = copy.deepcopy(stored)
                if restored is not None:
                    restored["processed"] = float(restored["processed"])
                return restored
            stored = copy.deepcopy(args["scan"])
            writes.append(stored["processed"])
            return {"id": "confirmed"}
        prices = pd.DataFrame({"Close": [100]}, index=pd.DatetimeIndex(["2026-10-19"]))
        result = {"asOf": "2026-10-19", "status": "watch", "checks": [
            {"id": key, "active": True, "status": "met", "value": value}
            for key, value in [("volume", 2.), ("momentum", .03), ("breakout", .01)]]}
        def refresh(ticker, **kwargs):
            self.assertFalse(kwargs["include_market_inputs"])
            self.assertEqual(watch._lease.get(), lease)
            barrier.wait(timeout=10)
            if ticker == universe[1]:
                raise RuntimeError("Provider failed")
            return {}, prices
        with patch.object(watch, "exclusive_cloud_operation", side_effect=lambda _: nullcontext()), \
                patch.object(watch, "_rpc", side_effect=rpc), \
                patch.object(watch, "utc_now", return_value=pd.Timestamp("2026-10-19T23:00Z")), \
                patch.object(watch, "get_sp500_tickers", return_value=universe) as constituents, \
                patch.object(watch, "refresh_search_prices", side_effect=refresh) as sync, \
                patch.object(watch, "evaluate_checklist", return_value=result), \
                patch.object(watch, "evaluate_indicators", return_value=None), \
                patch.object(watch, "_fall_checks", return_value={"status": "no_signal", "met": 1, "checks": []}):
            watch.scan_batch()
            resumed = watch.scan_batch()["scan"]
        self.assertEqual(writes, list(range(6, 49, 6)))
        self.assertEqual(resumed["processed"], 48)
        self.assertEqual(resumed["unavailable"], [universe[1]])
        self.assertCountEqual([call.args[0] for call in sync.call_args_list], universe[:48])
        self.assertEqual([r["ticker"] for r in resumed["rows"]], [t for t in universe[:48] if t != universe[1]])
        self.assertEqual([r["met"] for r in resumed["rows"]], [3] * 47)
        self.assertFalse(resumed["complete"])
        constituents.assert_called_once()

    def test_complete_scan_does_not_redownload_without_rescan(self):
        scan = {"complete": True, "expectedSession": "2026-10-19"}
        with patch.object(watch, "exclusive_cloud_operation", return_value=nullcontext()), \
                patch.object(watch, "utc_now", return_value=pd.Timestamp("2026-10-19T23:00Z")), \
                patch.object(watch, "_rpc", return_value=scan), \
                patch.object(watch, "refresh_search_prices") as refresh:
            self.assertEqual(watch.scan_batch()["scan"], scan)
            refresh.assert_not_called()

    def test_short_final_batch_is_checkpointed_and_completed(self):
        scan = {"complete": False, "expectedSession": "2026-10-19", "universe": ["AAA", "BBB", "CCC"],
                "processed": 0., "rows": [], "unavailable": []}
        writes = []
        def rpc(kind, name, **args):
            if name == "latest":
                return copy.deepcopy(scan)
            writes.append(copy.deepcopy(args["scan"]))
            return {"id": "confirmed"}
        with patch.object(watch, "exclusive_cloud_operation", return_value=nullcontext()), patch.object(watch, "utc_now", return_value=pd.Timestamp("2026-10-19T23:00Z")), patch.object(watch, "_rpc", side_effect=rpc), patch.object(watch, "_scan_stock", side_effect=lambda ticker, *_: {"ticker": ticker}):
            result = watch.scan_batch()["scan"]
        self.assertTrue(result["complete"])
        self.assertEqual(result["processed"], 3)
        self.assertEqual(len(writes), 1)
        self.assertTrue(writes[0]["complete"])
        self.assertEqual([row["ticker"] for row in writes[0]["rows"]], scan["universe"])

    def test_failed_checkpoint_resumes_from_last_confirmed_prefix(self):
        stored = {"complete": False, "expectedSession": "2026-10-19", "universe": [f"A{chr(65+i)}" for i in range(24)],
                  "processed": 0, "rows": [], "unavailable": []}
        saves = 0
        def rpc(kind, name, **args):
            nonlocal stored, saves
            if name == "latest":
                return copy.deepcopy(stored)
            saves += 1
            if saves == 2:
                raise RuntimeError("Checkpoint failed")
            stored = copy.deepcopy(args["scan"])
            return {"id": "confirmed"}
        with patch.object(watch, "exclusive_cloud_operation", side_effect=lambda _: nullcontext()), patch.object(watch, "utc_now", return_value=pd.Timestamp("2026-10-19T23:00Z")), patch.object(watch, "_rpc", side_effect=rpc), patch.object(watch, "_scan_stock", side_effect=lambda ticker, *_: {"ticker": ticker}) as scan:
            with self.assertRaisesRegex(RuntimeError, "Checkpoint failed"):
                watch.scan_batch()
            self.assertEqual(stored["processed"], 6)
            scan.reset_mock()
            resumed = watch.scan_batch()["scan"]
            self.assertCountEqual([call.args[0] for call in scan.call_args_list], stored["universe"][6:24])
        self.assertEqual(resumed["processed"], 24)
        self.assertEqual([row["ticker"] for row in resumed["rows"]], stored["universe"][:24])

    def test_concurrent_scan_returns_progress_instead_of_starting_again(self):
        with patch.object(watch, "_scan_batch", side_effect=RuntimeError("Another operation holds this cloud lock")), \
                patch.object(watch, "read_scan", return_value={"scan": None}):
            self.assertTrue(watch.scan_batch()["busy"])

    def test_http_success_needs_confirmed_mutation_id(self):
        for payload in ([], {"status": "error"}, {"status": "success", "value": {}}):
            response = Mock()
            response.json.return_value = payload
            with patch.object(watch, "load_environment"), patch.dict(os.environ, {
                    "CONVEX_URL": "https://example.convex.cloud", "PREDICTION_STORE_SECRET": "secret"}), \
                    patch.object(watch.requests, "post", return_value=response):
                with self.assertRaisesRegex(RuntimeError, "storage"):
                    watch._rpc("mutation", "save")
