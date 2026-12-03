import unittest
from datetime import datetime,timezone
from sp500_ml.world_incidents import parse_reports,parse_quakes


class WorldTests(unittest.TestCase):
    def test_report_date_is_publication_date_not_incident_period(self):
        xml=b'<rss><channel><item><title>Global situation update</title><link>https://news.un.org/en/story/2026/11/example</link><pubDate>Sat, 21 Nov 2026 12:00:00 GMT</pubDate></item></channel></rss>'
        rows=parse_reports(xml,'un',datetime(2026,11,22,tzinfo=timezone.utc))
        self.assertEqual(rows[0]['start'],'2026-11-21')
        self.assertEqual(rows[0]['start'],rows[0]['end'])
        self.assertIn('publication date',rows[0]['note'])
        self.assertEqual(rows[0]['authority'],'United Nations')

    def test_untrusted_or_future_report_is_rejected(self):
        xml=b'<rss><channel><item><title>Invalid</title><link>https://evil.test/story</link><pubDate>Sat, 21 Nov 2026 12:00:00 GMT</pubDate></item><item><link>https://news.un.org/story</link><pubDate>Tue, 01 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>'
        self.assertEqual(parse_reports(xml,'un',datetime(2026,11,22,tzinfo=timezone.utc)),[])

    def test_worldwide_historical_earthquake_uses_origin_date(self):
        occurred=datetime(2015,4,25,6,11,tzinfo=timezone.utc)
        payload={'features':[{'properties':{'time':occurred.timestamp()*1000,'mag':7.8,'type':'earthquake','place':'Nepal','url':'https://earthquake.usgs.gov/earthquakes/eventpage/example'}}]}
        rows=parse_quakes(payload,datetime(2026,11,22,tzinfo=timezone.utc))
        self.assertEqual(rows[0]['start'],'2015-04-25')
        self.assertIn('Nepal',rows[0]['note'])
        self.assertIn('origin date',rows[0]['note'])
        payload['features'][0]['properties']['mag']=4
        self.assertEqual(parse_quakes(payload),[])

    def test_other_geological_event_types_are_excluded(self):
        payload={'features':[{'properties':{'time':datetime(2026,1,1,tzinfo=timezone.utc).timestamp()*1000,'mag':7.8,'type':'explosion','url':'https://earthquake.usgs.gov/earthquakes/eventpage/example'}}]}
        self.assertEqual(parse_quakes(payload),[])


if __name__=='__main__':unittest.main()
