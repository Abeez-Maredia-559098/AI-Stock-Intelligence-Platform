import asyncio
from copy import deepcopy
import json
import os
from http.client import HTTPConnection
import threading
import unittest
from unittest.mock import patch

from sp500_ml import analysis_team as team
from sp500_ml.auth import AuthenticatedUser


def report(role, score=.6, **changes):
    return {"agent": role, "status": "ok", "score": score, "confidence": .75,
            "summary": "Evidence baseline", "evidence": [{"metric": "test_metric", "value": 1, "explanation": "Supplied source fact"}],
            "sources": [], "warnings": [], "as_of": "2026-10-21T20:30:00Z", **changes}


class ConsensusTests(unittest.TestCase):
    def test_two_agreeing_roles_and_neutral_support_positive(self):
        result = team.combine_reports([report("technical"), report("fundamental"), report("sentiment", 0)])
        self.assertEqual(result["label"], "Positive")
        self.assertEqual(result["coverage"], 1)

    def test_opposition_prevents_positive_verdict_despite_average(self):
        result = team.combine_reports([report("technical", 1), report("fundamental", 1), report("sentiment", -.3)])
        self.assertGreater(result["score"], .25)
        self.assertEqual(result["label"], "Neutral")
        self.assertTrue(result["disagreement"])

    def test_missing_failed_nonfinite_or_low_coverage_is_not_neutral(self):
        for bad in [None, report("sentiment", None, status="error"), report("sentiment", float("nan")), report("sentiment", .8, confidence=.1)]:
            with self.subTest(bad=bad):
                result = team.combine_reports([report("technical"), report("fundamental")] + ([bad] if bad else []))
                self.assertEqual(result["label"], "Insufficient evidence")
                self.assertIsNone(result["score"])
                self.assertEqual(result["missing_agents"], ["sentiment"])

    def test_negative_consensus_and_no_direction_are_distinct(self):
        self.assertEqual(team.combine_reports([report(r, -.7) for r in team.ROLES])["label"], "Negative")
        self.assertEqual(team.combine_reports([report(r, 0) for r in team.ROLES])["label"], "Neutral")


class DisagreementExplainerTests(unittest.TestCase):
    def explain(self, rows):
        verdict = team.combine_reports(rows)
        before = deepcopy((rows, verdict))
        result = team._review_reports(rows, verdict)["explainer"]
        self.assertEqual((rows, verdict), before)
        return result

    def test_opposing_views_explain_neutral_despite_positive_average(self):
        rows = [report("technical", 1, summary="Price is above its moving average."),
                report("fundamental", 1), report("sentiment", -.25)]
        result = self.explain(rows)
        self.assertEqual(result["state"], "opposed")
        self.assertIn("Neutral", result["decision"])
        self.assertIn("does not override", result["decision"])
        self.assertEqual(result["perspectives"][0]["finding"], rows[0]["summary"])
        self.assertEqual([r["direction"] for r in result["perspectives"]], ["Positive", "Positive", "Negative"])
        self.assertIn("do not establish", result["context"])

    def test_neutral_is_not_opposition_and_thresholds_are_inclusive(self):
        result = self.explain([report("technical", .25), report("fundamental", .2499), report("sentiment", 0)])
        self.assertEqual(result["state"], "no_consensus")
        self.assertEqual(result["perspectives"][1]["direction"], "Neutral")
        result = self.explain([report("technical", -.25), report("fundamental", -.3), report("sentiment", 0)])
        self.assertEqual(result["state"], "consensus")
        self.assertIn("Negative", result["decision"])

    def test_missing_or_low_coverage_never_casts_a_direction_vote(self):
        for bad in [None, report("sentiment", 1, confidence=.1), report("sentiment", None, status="error"), report("sentiment", float("inf"))]:
            rows = [report("technical"), report("fundamental")] + ([bad] if bad else [])
            result = self.explain(rows)
            self.assertEqual(result["state"], "incomplete")
            self.assertEqual(result["perspectives"][2]["direction"], "Unavailable")
            self.assertIn("Insufficient evidence", result["decision"])

    def test_all_neutral_is_distinct_from_a_consensus(self):
        result = self.explain([report(r, 0) for r in team.ROLES])
        self.assertEqual(result["state"], "no_consensus")
        self.assertIn("No specialist", result["summary"])


class OrchestratorTests(unittest.TestCase):
    def setUp(self):
        team._cache.clear()
        for p in [patch.object(team, "load_environment"), patch.object(team, "_collect", side_effect=lambda role, ticker, cutoff: report(role))]:
            p.start(); self.addCleanup(p.stop)

    def test_no_provider_calls_even_if_legacy_client_requests_ai(self):
        with patch("sp500_ml.gemini_research._generate") as generate, patch.dict(os.environ, {"GEMINI_API_KEY": "configured-but-unused"}):
            result = team.run_analysis("AAPL", use_ai=True)
        generate.assert_not_called()
        self.assertEqual(result["mode"], "evidence_only")
        self.assertIsNone(result["model"])
        self.assertEqual(result["reviewer_status"], "rules_based")
        self.assertEqual(result["verdict"]["label"], "Positive")
        self.assertFalse(result["ai_requested"])

    def test_review_explains_conflicts_from_actual_scores(self):
        reports = [report("technical", .8), report("fundamental", -.5), report("sentiment", .4)]
        review = team._review_reports(reports, team.combine_reports(reports))
        self.assertTrue(review["agreements"])
        self.assertIn("Fundamental", review["disagreements"][0])

    def test_cached_reports_are_copies_and_legacy_mode_does_not_split_cache(self):
        result = team.run_analysis("AAPL")
        result["agents"][0]["score"] = -1
        cached = team.run_analysis("AAPL", use_ai=True)
        self.assertTrue(cached["cached"])
        self.assertEqual(cached["agents"][0]["score"], .6)

    def test_same_cutoff_and_invalid_inputs(self):
        with patch.object(team, "_collect", side_effect=lambda role, ticker, cutoff: report(role)) as collect:
            result = team.run_analysis("AAPL", "2026-10-20T21:00:00Z")
        self.assertTrue(all(c.args[2] == result["as_of"] for c in collect.call_args_list))
        with self.assertRaises(ValueError): team.run_analysis("AAPL", "2099-01-01")
        with self.assertRaises(ValueError): team.run_analysis("AAPL", use_ai="false")

    def test_busy_work_is_rejected(self):
        team._running.acquire()
        try:
            with self.assertRaises(team.AnalysisBusyError): team.run_analysis("AAPL")
        finally:
            team._running.release()


class ApiTests(unittest.TestCase):
    def test_local_server_route_requires_auth_and_validates_body(self):
        import dashboard_server
        server = dashboard_server.DashboardServer(("127.0.0.1", 0), dashboard_server.DashboardHandler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        def call(body, headers=None):
            client = HTTPConnection("127.0.0.1", server.server_port, timeout=5)
            try:
                client.request("POST", "/api/analysis-team", json.dumps(body), headers=headers or {"Content-Type": "application/json"})
                response = client.getresponse()
                return response.status, json.loads(response.read())
            finally:
                client.close()
        try:
            with patch.object(team, "run_analysis", return_value={"ticker": "AAPL"}) as run:
                self.assertEqual(call({"ticker": "AAPL"})[0], 401)
                run.assert_not_called()
                with patch("dashboard_server.authenticate", return_value=AuthenticatedUser("alice", "token")):
                    self.assertEqual(call({"ticker": "AAPL", "use_ai": False})[0], 200)
                    run.assert_called_once_with("AAPL", use_ai=False)
                    self.assertEqual(call([])[0], 400)
        finally:
            server.shutdown(); server.server_close(); thread.join(timeout=3)

    def test_asgi_analysis_requires_auth_and_preserves_strict_mode(self):
        from tests.test_auth import invoke_asgi
        with patch.object(team, "run_analysis", return_value={"ticker": "AAPL"}) as run:
            self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/analysis-team", {"ticker": "AAPL"})), 401)
            run.assert_not_called()
            with patch("vercel_app.authenticate", return_value=AuthenticatedUser("alice", "private-auth-token")):
                self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/analysis-team", {"ticker": "AAPL", "use_ai": False})), 200)
                run.assert_called_once_with("AAPL", use_ai=False)
                self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/analysis-team", {"ticker": "AAPL", "use_ai": "false"})), 422)

    def test_asgi_busy_and_invalid_inputs_have_useful_status(self):
        from tests.test_auth import invoke_asgi
        with patch("vercel_app.authenticate", return_value=AuthenticatedUser("alice", "token")):
            for error, expected in [(team.AnalysisBusyError("Busy"), 429), (ValueError("Invalid ticker"), 400), (RuntimeError("private storage secret"), 502)]:
                with self.subTest(expected=expected), patch.object(team, "run_analysis", side_effect=error):
                    self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/analysis-team", {"ticker": "AAPL"})), expected)


class RealSpecialistIntegrationTests(unittest.TestCase):
    def test_real_collectors_share_cutoff_and_combine_without_external_sources(self):
        import numpy as np
        import pandas as pd
        from sp500_ml.sessions import _calendar
        from tests.test_fundamental_agent import fixture
        from tests.test_sentiment_agent import filing
        dates = _calendar(2026).sessions_in_range("2026-01-01", "2026-10-20")[-90:]
        close = np.linspace(100, 140, len(dates))
        prices = pd.DataFrame({"Close": close, "Volume": 1000.0}, index=dates)
        documents = [filing("Revenue increased during the quarter. The company raised its guidance after reporting record revenue.")]
        team._cache.clear()
        with patch.object(team, "load_environment"), patch("sp500_ml.technical_agent.read_csv", return_value=prices), patch("sp500_ml.fundamental_agent._load_company_facts", return_value=(fixture(), [])), patch("sp500_ml.sentiment_agent._fetch_filings", return_value=(documents, [], "https://data.sec.gov/submissions/CIK0000320193.json")):
            result = team.run_analysis("AAPL", "2026-10-20T21:00:00Z", use_ai=False)
        self.assertEqual([r["status"] for r in result["agents"]], ["ok", "ok", "ok"])
        self.assertEqual(result["verdict"]["label"], "Positive")
        self.assertTrue(all(r["as_of"] == result["as_of"] for r in result["agents"]))
        self.assertEqual(result["mode"], "evidence_only")
        json.dumps(result, allow_nan=False)


if __name__ == "__main__":
    unittest.main()
