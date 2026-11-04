import unittest
from unittest.mock import patch

import pandas as pd

from sp500_ml import sentiment_agent as agent


AS_OF = "2026-10-21T20:00:00Z"
URL = "https://www.sec.gov/Archives/edgar/data/320193/000032019326000001/report.htm"


def filing(text, **changes):
    result = {"form": "8-K", "filing_date": "2026-10-20", "acceptance_datetime": "2026-10-20T15:00:00Z", "accession_number": "0000320193-26-000001", "url": URL, "text": text}
    result.update(changes)
    return result


class SentimentTests(unittest.TestCase):
    def test_smci_reported_dollar_comparisons(self):
        text = "Net sales of $11.1 billion versus $10.2 billion in Q3'26 and $5.8 billion in Q4'25. Net income of $1,178 million versus $483 million in Q3'26 and $195 million in Q4'25."
        result = agent.analyze_sentiment("SMCI", AS_OF, filings=[filing(text)])
        self.assertEqual(result["status"], "ok")
        self.assertEqual(result["metrics"]["positive_signals"], 2)
        self.assertEqual(result["score"], 1)

    def test_amount_comparisons_reject_unmatched_units_and_estimates(self):
        for text in ["Net sales of $11.1 million versus $10.2 billion in the prior quarter.", "Preliminary net sales estimated at $11.1 billion versus $10.2 billion in the prior quarter.", "Guidance for net sales of $11.1 billion versus $10.2 billion in the prior quarter.", "Net income of $2.2 billion, or $3.26 per diluted share, versus $1.0 billion."]:
            self.assertEqual(agent._amount_comparisons(text), [])
        self.assertEqual(agent._amount_comparisons("Net sales were $8.1 billion compared with $10.2 billion in the prior quarter."), [("reported_amount_comparison", -1)])

    def test_numeric_earnings_release_language(self):
        text = "The Company posted quarterly revenue of $109.4 billion, up 16 percent year over year. Diluted earnings per share was $2.02, up 29 percent year over year."
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text)])
        self.assertEqual(result["status"], "ok")
        self.assertEqual(result["metrics"]["positive_signals"], 2)
        self.assertEqual(result["score"], 1)

    def test_numeric_decline_and_forecast_exclusion(self):
        text = "Quarterly revenue was $18.2 billion, down 12% year over year. EPS was $1.20, a decrease of 8 percent. Revenue could be up 20 percent next year."
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text)])
        self.assertEqual(result["metrics"]["negative_signals"], 2)
        self.assertEqual(result["metrics"]["positive_signals"], 0)
        self.assertEqual(result["score"], -1)

    def test_reported_earnings_table_checks_arithmetic_and_rejects_forecasts(self):
        table = '<table><tr><td>Quarter Ended June 30</td></tr><tr><td>2026</td><td>2025</td><td>% Change</td></tr><tr><td>Revenue</td><td>$1,924</td><td>$1,259</td><td>53</td><td>%</td></tr></table>'
        for source, expected in [(table, "ok"), (table.replace('53', '93'), "insufficient_data"), (table.replace('Quarter Ended', 'Forecast Quarter Ended'), "insufficient_data")]:
            result = agent.analyze_sentiment("APP", AS_OF, filings=[filing('<html><body><p>Company earnings and financial results announced today for the second quarterly reporting period.</p>' + source + '</body></html>')])
            self.assertEqual(result["status"], expected)

    def test_html_boundaries_and_hidden_facts(self):
        text = '<html><body><ix:header>Revenue increased in a hidden technical fact.</ix:header><p>Quarterly revenue was $10.2 billion, up 12 percent year over year.</p><p>Revenue could decline if demand slows.</p><p>Forward-looking statements: Revenue increased in a hypothetical scenario.</p></body></html>'
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text)])
        self.assertEqual(result["metrics"]["positive_signals"], 1)
        self.assertFalse(any("hidden" in item["explanation"] for item in result["evidence"]))

    def test_actual_disclosure_and_provenance(self):
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing("The company reported its quarterly financial results today. Revenue increased 12 percent from the comparable prior year period. The board increased its quarterly dividend by five percent.")])
        self.assertEqual(result["status"], "ok")
        self.assertEqual(result["score"], 1)
        self.assertTrue(result["text_available"])
        self.assertEqual(result["metrics"]["documents_analyzed"], 1)
        self.assertTrue(any(e["metric"] == "filing_excerpt" for e in result["evidence"]))
        self.assertTrue(all(e["source"] == URL for e in result["evidence"]))
        self.assertLessEqual(result["confidence"], 0.65)

    def test_future_filing_and_external_source_are_excluded(self):
        text = "The company reported financial results today. Revenue increased strongly from the comparable prior-year quarter and new customers were added."
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text, acceptance_datetime="2026-10-21T21:00:00Z"), filing(text, url="https://example.org/news")])
        self.assertEqual(result["status"], "insufficient_data")
        self.assertIsNone(result["score"])
        self.assertFalse(result["text_available"])
        self.assertEqual(result["metrics"]["ignored_documents"], 2)

    def test_negation_and_conditional_risk_do_not_create_bearish_signal(self):
        text = "The auditors found no material weakness in the company's financial controls. Revenue could decline if demand changes. The company did not raise guidance for the coming period."
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text)])
        self.assertEqual(result["status"], "insufficient_data")
        self.assertIsNone(result["score"])
        self.assertTrue(result["text_available"])
        self.assertGreater(result["confidence"], 0)
        self.assertEqual(result["metrics"]["negative_signals"], 0)

    def test_hypothetical_safe_harbor_is_removed(self):
        text = "The company held its annual shareholder meeting and announced the results of the vote for each director. Forward-looking statements: Revenue increased during our hypothetical scenario; we may face a material weakness."
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text)])
        self.assertIsNone(result["score"])
        self.assertNotIn("hypothetical", result["evidence"][0]["explanation"])

    def test_mixed_evidence_is_not_missing_data(self):
        text = "The company reported its financial results today. Revenue increased 10 percent compared with the prior-year quarter. Operating income declined 4 percent compared with last year."
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(text)])
        self.assertEqual(result["status"], "ok")
        self.assertEqual(result["score"], 0)

    def test_duplicate_document_does_not_double_weight(self):
        doc = filing("Revenue decreased during the quarter compared with the prior year. The financial results also describe the company's geographic sales composition in detail.")
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[doc, doc])
        self.assertEqual(result["score"], -1)
        self.assertEqual(result["metrics"]["negative_signals"], 1)
        self.assertEqual(result["metrics"]["documents_checked"], 1)

    def test_date_only_filing_is_conservatively_available_next_day(self):
        doc = filing("Revenue increased across the company's businesses during the quarter. Management also provided a detailed description of the period's actual financial results.", acceptance_datetime=None, filing_date="2026-10-21")
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[doc])
        self.assertFalse(result["text_available"])

    def test_form_presence_alone_and_old_text_do_not_count(self):
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing(""), filing("Revenue increased in the quarter. " * 6, acceptance_datetime="2025-01-01T12:00:00Z")])
        self.assertIsNone(result["score"])
        self.assertEqual(result["confidence"], 0)

    def test_sec_cover_text_is_not_substantive_announcement_evidence(self):
        result = agent.analyze_sentiment("AAPL", AS_OF, filings=[filing("UNITED STATES SECURITIES AND EXCHANGE COMMISSION Washington D.C. FORM 8-K CURRENT REPORT Common Stock Name of registrant and state of incorporation. Signature and authorized representative.")])
        self.assertFalse(result["text_available"])
        self.assertEqual(result["confidence"], 0)
        self.assertEqual(result["evidence"], [])

    def test_sec_allowlist_rejects_spoofed_hosts_and_credentials(self):
        for url in ("https://www.sec.gov.evil.test/filing", "https://example.com/", "http://www.sec.gov/file", "https://user@www.sec.gov/file", "https://www.sec.gov:444/file"):
            with self.subTest(url=url), patch.object(agent, "_download") as download:
                with self.assertRaises(agent.PrimaryEvidenceError):
                    agent._cached_download(url, {})
                download.assert_not_called()

    def test_missing_sec_configuration_yields_error_not_neutral(self):
        with patch.object(agent, "_get_sec_user_agent", return_value=""):
            result = agent.analyze_sentiment("AAPL", AS_OF)
        self.assertEqual(result["status"], "error")
        self.assertIsNone(result["score"])
        self.assertTrue(any("SEC_USER_AGENT" in w for w in result["warnings"]))

    def test_fetches_only_sec_exhibits_and_filters_future_metadata(self):
        metadata = {"filings": {"recent": {"form": ["8-K", "8-K"], "filingDate": ["2026-10-20", "2026-10-22"], "acceptanceDateTime": ["2026-10-20T15:00:00Z", "2026-10-22T15:00:00Z"], "accessionNumber": ["0000320193-26-000001", "0000320193-26-000002"], "primaryDocument": ["report.htm", "future.htm"]}}}
        body = b'<html><body>Company financial report and results of operations.<a href="ex991.htm">Exhibit 99.1 earnings press release</a><a href="https://evil.test/ex991.htm">Exhibit 99.1 press release</a></body></html>'
        exhibit = b'<html><body>Revenue increased 10 percent from the comparable quarter. The company also announced financial results and the board declared its regular dividend.</body></html>'
        with patch.object(agent, "_get_sec_user_agent", return_value="Research researcher@example.test"), patch.object(agent, "_json", side_effect=[{"0": {"ticker": "AAPL", "cik_str": 320193}}, metadata]), patch.object(agent, "_cached_download", side_effect=[body, exhibit]) as fetch:
            docs, warnings, _ = agent._fetch_filings("AAPL", pd.Timestamp(AS_OF))
        self.assertEqual(len(docs), 2)
        self.assertEqual(fetch.call_count, 2)
        self.assertTrue(all(call.args[0].startswith("https://www.sec.gov/Archives/") for call in fetch.call_args_list))
        self.assertTrue(any(str(agent.MAX_FILINGS) in w for w in warnings))


if __name__ == "__main__":
    unittest.main()
