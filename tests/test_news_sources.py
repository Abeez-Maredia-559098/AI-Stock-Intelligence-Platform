import os
import unittest
from unittest.mock import Mock, patch

import pandas as pd

from sp500_ml.news_sources import publisher_group, publisher_coverage, reddit_discussions


class NewsSourceTests(unittest.TestCase):
    def test_publisher_attribution_does_not_trust_spoofed_domains(self):
        self.assertEqual(publisher_group({"url": "https://www.reuters.com/markets/story"}), "Reuters")
        self.assertEqual(publisher_group({"url": "https://www.bloomberg.com/news/story"}), "Bloomberg")
        self.assertNotEqual(publisher_group({"url": "https://reuters.com.evil.test/story", "publisher": "Other"}), "Reuters")
        coverage = publisher_coverage([{"publisher": "Reuters", "url": "https://finance.yahoo.com/story"}], True)
        self.assertEqual(coverage[0]["status"], "not_returned")
        self.assertEqual(coverage[1]["documentsChecked"], 1)

    def test_reddit_without_credentials_makes_no_request(self):
        with patch.dict(os.environ, {"REDDIT_ACCESS_TOKEN": "", "REDDIT_USER_AGENT": ""}), patch("sp500_ml.news_sources.requests.get") as get:
            result = reddit_discussions("AAPL", "2026-10-20", "2026-10-24")
            self.assertEqual(result["coverage"]["status"], "not_configured")
            get.assert_not_called()

    def test_reddit_checks_company_date_and_permalink_and_uses_headers(self):
        stamp = pd.Timestamp("2026-10-22T15:00:00Z").timestamp()
        post = {"title": "AAPL earnings discussion", "created_utc": stamp, "permalink": "/r/stocks/comments/abc123/earnings/", "author": "never retained", "selftext": "never retained"}
        response = Mock(status_code=200, is_redirect=False)
        response.json.return_value = {"data": {"children": [{"data": row} for row in [post, {**post, "title": "MSFT discussion"}, {**post, "created_utc": pd.Timestamp("2027-01-01", tz="UTC").timestamp()}, {**post, "permalink": "https://evil.test/post"}]]}}
        with patch.dict(os.environ, {"REDDIT_ACCESS_TOKEN": "private-token", "REDDIT_USER_AGENT": "test-agent"}), patch("sp500_ml.news_sources.requests.get", return_value=response) as get:
            result = reddit_discussions("AAPL", "2026-10-20", "2026-10-24", pd.Timestamp("2026-10-25", tz="UTC"))
        self.assertEqual(len(result["posts"]), 1)
        self.assertNotIn("author", result["posts"][0])
        self.assertNotIn("selftext", result["posts"][0])
        self.assertNotIn("private-token", str(result))
        self.assertEqual(get.call_args.kwargs["headers"]["Authorization"], "Bearer private-token")
        self.assertFalse(get.call_args.kwargs["allow_redirects"])

    def test_reddit_access_denial_is_explicit(self):
        with patch.dict(os.environ, {"REDDIT_ACCESS_TOKEN": "secret", "REDDIT_USER_AGENT": "test"}), patch("sp500_ml.news_sources.requests.get", return_value=Mock(status_code=403)):
            result = reddit_discussions("AAPL", "2026-10-20", "2026-10-24")
        self.assertEqual(result["coverage"]["status"], "access_denied")
        self.assertEqual(result["posts"], [])


if __name__ == "__main__":
    unittest.main()
