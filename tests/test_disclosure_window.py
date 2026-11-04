import unittest
from unittest.mock import patch
import pandas as pd
from sp500_ml import sentiment_agent as agent

class DisclosureWindowTests(unittest.TestCase):
    def test_latest_quarter_survives_more_than_ninety_days(self):
        cutoff = pd.Timestamp('2026-10-29T16:00:00Z')
        text = 'The company reported its quarterly financial results today. Revenue increased 16 percent year over year during the completed quarter.'
        doc = {'form': '8-K', 'acceptance_datetime': '2026-07-30T20:30:00Z', 'accession_number': '0000320193-26-000018', 'url': 'https://www.sec.gov/Archives/edgar/data/320193/000032019326000018/ex991.htm', 'text': text}
        result = agent.analyze_sentiment('AAPL', cutoff, filings=[doc])
        self.assertEqual(result['status'], 'ok')
        self.assertEqual(result['metrics']['lookback_days'], 120)
        self.assertEqual(result['metrics']['positive_signals'], 1)
        self.assertEqual(result['metrics']['latest_directional_at'], '2026-07-30T20:30:00+00:00')
        old = {**doc, 'acceptance_datetime': '2026-06-01T12:00:00Z'}
        result = agent.analyze_sentiment('AAPL', cutoff, filings=[old])
        self.assertIsNone(result['score'])

    def test_collector_fetches_quarterly_release_outside_old_window(self):
        recent = {'form':['8-K'], 'filingDate':['2026-07-30'], 'acceptanceDateTime':['2026-07-30T20:30:00Z'], 'accessionNumber':['0000320193-26-000018'], 'primaryDocument':['report.htm'], 'items':['2.02,9.01']}
        primary = b'<html><body><p>Quarterly financial results were announced.</p><a href="ex991.htm">Exhibit 99.1 earnings press release</a></body></html>'
        release = b'<html><body><p>The company announced quarterly financial results. Revenue increased 16 percent compared with the prior-year period.</p></body></html>'
        with patch.object(agent, '_get_sec_user_agent', return_value='Test test@example.test'), patch.object(agent, '_json', side_effect=[{'0':{'ticker':'AAPL','cik_str':320193}}, {'filings':{'recent':recent}}]), patch.object(agent, '_cached_download', side_effect=[primary,release]):
            result = agent.analyze_sentiment('AAPL', '2026-10-29T16:00:00Z')
        self.assertEqual(result['status'], 'ok')
        self.assertTrue(any(e['source'].endswith('ex991.htm') and e['value'] == 1 for e in result['evidence']))
