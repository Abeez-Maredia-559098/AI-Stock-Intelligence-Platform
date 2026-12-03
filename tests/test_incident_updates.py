import unittest
from datetime import date,datetime,timezone
from unittest.mock import patch,Mock
from sp500_ml.incident_updates import parse_page,parse_feed,current,refresh,seeds


class IncidentTests(unittest.TestCase):
    def test_old_and_new_official_dates_deduplicate_and_reject_future_or_fake_links(self):
        html='<a href="/newsevents/press/monetary/20150128a.htm">old</a>\n<a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261118a.htm">new</a>\n<a href="/newsevents/pressreleases/monetary20261118a.htm">repeat</a>\n<a href="https://evil.test/newsevents/pressreleases/monetary20261118a.htm">bad</a>\n<a href="/newsevents/pressreleases/monetary20271215a.htm">future</a>'
        rows=parse_page(html,"https://www.federalreserve.gov",date(2026,11,22))
        self.assertEqual(sorted(row["start"] for row in rows),["2015-01-28","2026-11-18"])
        self.assertTrue(all(row["start"]==row["end"] for row in rows))

    def test_failed_sources_retain_curated_dates_and_do_not_claim_freshness(self):
        previous={"events":seeds(),"checkedAt":None,"archiveChecks":{}}
        with patch("sp500_ml.incident_updates.read",return_value=previous),patch("sp500_ml.incident_updates.http.get",side_effect=RuntimeError("offline")),patch("sp500_ml.incident_updates.PATH") as path:
            with self.assertRaises(RuntimeError):refresh()
            import json
            payload=json.loads(path.write_text.call_args.args[0])
            self.assertEqual(len(payload["events"]),len(seeds()))
            self.assertIsNone(payload["checkedAt"])
            self.assertTrue(payload["errors"])

    def test_rss_cdata_and_utf8_bom_are_parsed(self):
        feed=b'\xef\xbb\xbf<rss><channel><item><link><![CDATA[https://www.federalreserve.gov/newsevents/pressreleases/monetary20261118a.htm]]></link></item></channel></rss>'
        self.assertEqual(parse_feed(feed,date(2026,11,22))[0]["start"],"2026-11-18")

    def test_checked_catalog_reuses_daily_cache(self):
        now=datetime.now(timezone.utc)
        payload={"events":seeds(),"checkedAt":now.isoformat(),"coverageVersion":2}
        self.assertTrue(current(payload,now))
        with patch("sp500_ml.incident_updates.read",return_value=payload),patch("sp500_ml.incident_updates.http.get") as get:
            self.assertEqual(refresh(),payload)
            get.assert_not_called()


if __name__=="__main__":unittest.main()
