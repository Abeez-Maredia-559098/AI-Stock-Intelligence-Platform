import json,subprocess,sys,tempfile,unittest
from datetime import date
from pathlib import Path

SCRIPTS=Path(__file__).resolve().parents[1]/'scripts'
class ActivityTest(unittest.TestCase):
 def test_live_worker_records_real_run_times_and_check_counts_without_network(self):
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as temporary:
   folder=Path(temporary);fixture=folder/'fixture.json';fixture.write_text(json.dumps({'AAA':{'finnhub':[]}}))
   result=subprocess.run([sys.executable,str(SCRIPTS/'collectResearchNews.py'),'--out',str(folder),'--symbols','AAA','--providers','finnhub','--finviz-python','unused','--fixture',str(fixture)],capture_output=True,text=True)
   self.assertEqual(result.returncode,0,result.stderr)
   activity=json.loads((folder/'activity.json').read_text());self.assertEqual(activity['processed'],1);self.assertEqual(activity['total'],1);self.assertEqual(activity['status'],'partial');self.assertIsNotNone(activity['finishedAt']);self.assertEqual(activity['phase'],'finished')
 def test_historical_retry_records_only_this_run_and_distinguishes_empty_coverage(self):
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as temporary:
   backend=Path(temporary);raw=backend/'sp500-ablation/data';raw.mkdir(parents=True);(raw/'AAA_fixture.json').write_text(json.dumps({'symbol':'AAA','provider':'finnhub','from':'2025-10-15','to':'2099-12-31','articles':[]}))
   result=subprocess.run([sys.executable,str(SCRIPTS/'backfillModelBHistory.py'),'--backend',str(backend),'--symbols','AAA'],capture_output=True,text=True)
   self.assertEqual(result.returncode,0,result.stderr)
   progress=json.loads((backend/'storage/model-b-history/progress.json').read_text());self.assertEqual(progress['run']['processed'],1);self.assertEqual(progress['run']['total'],1);self.assertEqual(progress['run']['status'],'completed');self.assertEqual(progress['stocks']['AAA']['status'],'insufficient_coverage');self.assertIsNotNone(progress['stocks']['AAA']['finishedAt'])
class MissingRangesTest(unittest.TestCase):
 def test_overlapping_snapshots_and_empty_downloads_cover_requested_dates(self):
  sys.path.insert(0,str(SCRIPTS))
  from backfillModelBHistory import missing_ranges
  with tempfile.TemporaryDirectory() as temporary:
   inputs=[]
   for i,(first,last) in enumerate([('2026-01-03','2026-01-05'),('2026-01-05','2026-01-07'),('2026-01-10','2026-01-11')]):
    file=Path(temporary)/f'{i}.json';file.write_text(json.dumps({'provider':'finnhub','symbol':'AAA','from':first,'to':last,'articles':[]}));inputs.append(file)
   self.assertEqual(missing_ranges(inputs,'AAA',date(2026,1,1),date(2026,1,12)),[(date(2026,1,1),date(2026,1,2)),(date(2026,1,8),date(2026,1,9)),(date(2026,1,12),date(2026,1,12))])
if __name__=='__main__':unittest.main()
