import importlib.util,json,tempfile,unittest
from pathlib import Path
from datetime import datetime,timezone,timedelta
script=Path(__file__).resolve().parents[1]/'scripts/collectResearchNews.py'
import sys
sys.path.insert(0,str(script.parent))
spec=importlib.util.spec_from_file_location('collector',script);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class LedgerTest(unittest.TestCase):
 def test_repeat_and_availability(self):
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as temporary:
   folder=Path(temporary);db=m.open_db(folder/'test.sqlite')
   article={'headline':'Company earnings rise','url':'https://example.com/news?utm_source=one','publishedAt':'2026-10-08T12:00:00Z'}
   self.assertEqual(m.ingest(db,'AAPL','finnhub',[article],'2026-10-09T23:00:00+00:00'),(1,0,1))
   other={**article,'url':'https://elsewhere.example/story','displayedTimestamp':'2026-10-08 08:00'}
   self.assertEqual(m.ingest(db,'AAPL','finviz',[other],'2026-10-10T01:00:00+00:00'),(1,0,0))
   m.ingest(db,'AAPL','finnhub',[article],'2026-10-10T02:00:00+00:00')
   self.assertEqual(db.execute('SELECT count(*) FROM articles').fetchone()[0],1)
   self.assertEqual(db.execute('SELECT first_seen FROM observations WHERE provider="finnhub"').fetchone()[0],'2026-10-09T23:00:00+00:00')
   digest=db.execute('SELECT text_hash FROM articles').fetchone()[0]
   db.execute('INSERT INTO scores VALUES(?,?,?,?,?,?)',(digest,m.METHOD,.5,'positive','{}','2026-10-10T13:00:00+00:00'));db.commit()
   m.export(db,folder,['AAPL']);report=json.loads((folder/'AAPL-daily.json').read_text())
   for version in report['dailyFeaturesByVersion'].values():
    self.assertEqual(version[0]['date'],'2026-10-10');self.assertEqual(version[0]['article_count'],1)
   old={'headline':'Old story','url':'https://example.com/old','displayedTimestamp':'2025-01-01 12:00'}
   m.ingest(db,'ACGL','finviz',[old],'2026-10-10T02:00:00+00:00')
   oldhash=db.execute('SELECT text_hash FROM articles WHERE symbol="ACGL"').fetchone()[0]
   db.execute('INSERT INTO scores VALUES(?,?,?,?,?,?)',(oldhash,m.METHOD,.1,'neutral','{}','2026-10-10T13:00:00+00:00'));db.commit()
   m.export(db,folder,['ACGL']);oldreport=json.loads((folder/'ACGL-daily.json').read_text());self.assertEqual(oldreport['dailyFeaturesByVersion']['combined'],[])
   db.close()
 def test_reject_future_and_bad_links(self):
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as temporary:
   db=m.open_db(Path(temporary)/'test.sqlite')
   rows=[{'headline':'Future','url':'https://example.com','publishedAt':'2030-01-01T00:00:00Z'},{'headline':'Bad','url':'javascript:alert(1)'}]
   self.assertEqual(m.ingest(db,'AAPL','finnhub',rows,'2026-10-10T01:00:00+00:00'),(0,2,0));db.close()
if __name__=='__main__':unittest.main()
