import asyncio
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from sp500_ml import move_reasoning as research


def prices():
    dates = pd.bdate_range("2025-01-01", periods=100)
    values = np.full(100, 100.)
    values[65:70] = [98, 90, 75, 80, 90]
    return pd.DataFrame({"Close": values, "Volume": np.full(100, 1000.)}, index=dates)


def evidence():
    return {"sources": [], "coverage": [], "retrievedAt": "2026-10-24T00:00:00Z", "window": {"from": "2025-01-01", "through": "2025-01-10"}, "cached": False, "warning": None}


class MovementReasoningTests(unittest.TestCase):
    def test_news_explanation_uses_actual_excerpts_and_groups_duplicate_stories(self):
        source = {"url": "https://www.sec.gov/report.htm", "title": "Company cuts outlook", "summary": "The company lowered its revenue outlook following weaker customer demand.", "relationship": "possible_catalyst", "basis": "sec_filing"}
        phases = [{"labels": ["Onset"], "date": "2025-01-02", "evidence": {"sources": [source]}}, {"labels": ["Major drop"], "date": "2025-01-03", "evidence": {"sources": [source]}}]
        stories = research.news_explanations(phases)
        self.assertEqual(len(stories), 1)
        self.assertEqual(stories[0]["explanation"], source["summary"])
        self.assertEqual(len(stories[0]["phases"]), 2)
        self.assertEqual(research.news_explanations([{**phases[0], "evidence": {"sources": []}}]), [])

    def test_plain_language_explanation_keeps_cause_uncertain(self):
        metrics = {"stockReturn": -.1, "marketReturn": .02, "sectorExcess": -.08, "volumeRatio": 3}
        paragraphs, sources = research.interpret_phase(metrics, evidence())
        text = " ".join(paragraphs)
        self.assertIn("broad-market selloff does not explain", text)
        self.assertIn("worse than its sector", text)
        self.assertIn("heavier", text)
        self.assertIn("No verified catalyst", text)
        self.assertEqual(sources, [])

    def test_local_route_authentication_and_invalid_body(self):
        import threading
        from http.client import HTTPConnection
        import dashboard_server
        from sp500_ml.auth import AuthenticatedUser
        server = dashboard_server.DashboardServer(("127.0.0.1", 0), dashboard_server.DashboardHandler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        def request(body):
            client = HTTPConnection("127.0.0.1", server.server_port, timeout=5)
            try:
                client.request("POST", "/api/moves/reasoning", json.dumps(body), {"Content-Type": "application/json"})
                response = client.getresponse()
                response.read()
                return response.status
            finally:
                client.close()
        try:
            with patch.object(research, "explain_move", return_value={"ticker": "AAA"}) as explain:
                self.assertEqual(request({"ticker": "AAA"}), 401)
                explain.assert_not_called()
                with patch("dashboard_server.authenticate", return_value=AuthenticatedUser("alice", "token")):
                    self.assertEqual(request({"ticker": "AAA", "kind": "incline", "date": "2025-01-03"}), 200)
                    self.assertEqual(request([]), 400)
        finally:
            server.shutdown(); server.server_close(); thread.join(timeout=3)

    def test_unrecovered_decline_has_no_recovery_story(self):
        frame = prices().iloc[:70]
        event = research.evaluate_risk(frame, 0, .05)["events"][0]
        with patch.object(research, "load_environment"), patch.object(research, "_prices", return_value=frame), patch.object(research, "_evidence", return_value=evidence()), patch.object(research.FUNDAMENTAL_DIR.__class__, "read_text", return_value='{}'):
            report = research.explain_move("AAA", "decline", event["startDate"], 0, .05)
        self.assertFalse(report["recovered"])
        self.assertNotIn("Recovery", [label for phase in report["phases"] for label in phase["labels"]])
        self.assertEqual(report["period"]["through"], str(frame.index[-1].date()))

    def test_exact_market_alignment_and_prior_only_baselines(self):
        frame = prices()
        previous, day = frame.index[66:68]
        market = frame.copy()
        market.loc[previous, "Close"] = 100
        market.loc[day, "Close"] = 98
        measured = research.phase_metrics(frame, str(previous.date()), str(day.date()), market, market.drop(day))
        self.assertAlmostEqual(measured["stockReturn"], 75 / 90 - 1)
        self.assertAlmostEqual(measured["marketExcess"], 75 / 90 - 1 + .02)
        self.assertIsNone(measured["sectorReturn"])
        self.assertEqual(measured["volumeRatio"], 1)
        modified = frame.copy()
        modified.loc[day:, "Close"] *= 2
        measured2 = research.phase_metrics(modified, str(previous.date()), str(day.date()))
        self.assertEqual(measured["priorDailyVolatility"], measured2["priorDailyVolatility"])

    def test_decline_phases_deduplicate_and_include_recovery(self):
        frame = prices()
        event = research.evaluate_risk(frame, 0, .2)["events"][0]
        with patch.object(research, "load_environment"), patch.object(research, "_prices", return_value=frame), patch.object(research, "_evidence", return_value=evidence()), patch.object(research.FUNDAMENTAL_DIR.__class__, "read_text", return_value='{}'):
            report = research.explain_move("AAA", "decline", event["startDate"], 0, .2)
        phases = report["phases"]
        labels = [label for phase in phases for label in phase["labels"]]
        self.assertIn("Onset", labels)
        self.assertIn("Trough", labels)
        self.assertIn("Recovery", labels)
        self.assertIn("Major drop", labels)
        self.assertEqual(len({phase["date"] for phase in phases}), len(phases))
        self.assertEqual([phase["date"] for phase in phases], sorted(phase["date"] for phase in phases))
        self.assertTrue(all(phase["strength"] == "No verified catalyst found" for phase in phases))
        self.assertAlmostEqual(report["period"]["stockReturn"], 0)

    def test_invalid_events_do_not_collect_evidence(self):
        with patch.object(research, "load_environment"), patch.object(research, "_prices", return_value=prices()), patch.object(research, "_evidence") as fetch:
            with self.assertRaises(ValueError):
                research.explain_move("AAA", "decline", "2025-01-02", 0)
            with self.assertRaises(ValueError):
                research.explain_move("AAA", "incline", "2099-01-01", 0)
            fetch.assert_not_called()

    def test_source_timing_deduplication_and_cache(self):
        base = {"title": "Company results", "url": "https://www.sec.gov/Archives/edgar/data/1/000000000000000001/main.htm", "basis": "sec_filing", "publicationPrecision": "timestamp", "timing": "during_move", "contextPhase": "move_window", "publishedAt": "2025-01-03T15:00:00Z"}
        rows = [base, {**base, "url": base["url"].replace('main.htm', 'ex991.htm'), "title": "Announcement attached to 8-K"}, {**base, "url": "https://www.sec.gov/Archives/edgar/data/1/000000000000000002/report.htm", "timing": "after_close"}, {**base, "url": "https://www.sec.gov/Archives/edgar/data/1/000000000000000003/report.htm", "publicationPrecision": "date"}]
        provider = {"sources": rows, "status": "ok", "message": "Checked", "documentsChecked": 4, "truncated": False}
        with tempfile.TemporaryDirectory() as directory, patch.object(research, "NEWS_DIR", Path(directory)), patch.dict(os.environ, {"FINNHUB_API_KEY": ""}), patch.object(research, "fetch_sec_evidence", return_value=provider) as fetch, patch.object(research, "fetch_company_announcements", return_value={**provider, "sources": []}):
            result = research._evidence("AAA", "2025-01-02", "2025-01-03")
            self.assertEqual(len(result["sources"]), 3)
            self.assertEqual([source["relationship"] for source in result["sources"]], ["possible_catalyst", "later_reporting", "timing_unresolved"])
            cached = research._evidence("AAA", "2025-01-02", "2025-01-03")
            self.assertTrue(cached["cached"])
            self.assertEqual(fetch.call_count, 1)

    def test_provider_failure_remains_missing_not_a_catalyst(self):
        with tempfile.TemporaryDirectory() as directory, patch.object(research, "NEWS_DIR", Path(directory)), patch.dict(os.environ, {"FINNHUB_API_KEY": ""}), patch.object(research, "fetch_sec_evidence", side_effect=RuntimeError("private detail")), patch.object(research, "fetch_company_announcements", side_effect=RuntimeError("private detail")):
            result = research._evidence("AAA", "2025-01-02", "2025-01-03")
            self.assertEqual(result["sources"], [])
            self.assertEqual(result["coverage"][0]["status"], "unavailable")
            self.assertNotIn("private detail", json.dumps(result))

    def test_api_requires_authentication_and_valid_event(self):
        from tests.test_auth import invoke_asgi
        from sp500_ml.auth import AuthenticatedUser
        body = {"ticker": "AAA", "kind": "decline", "date": "2025-01-03"}
        with patch.object(research, "explain_move", return_value={"ticker": "AAA"}) as explain:
            self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/moves/reasoning", body)), 401)
            explain.assert_not_called()
            with patch("vercel_app.authenticate", return_value=AuthenticatedUser("alice", "token")):
                self.assertEqual(asyncio.run(invoke_asgi("POST", "/api/moves/reasoning", body)), 200)
                explain.assert_called_once_with("AAA", "decline", "2025-01-03", 5, .2)


if __name__ == "__main__":
    unittest.main()
