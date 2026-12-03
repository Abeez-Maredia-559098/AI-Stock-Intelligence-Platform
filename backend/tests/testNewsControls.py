import sys,json,tempfile,unittest,sqlite3,urllib.error
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
import newsJobControl as control

class NewsControlsTest(unittest.TestCase):
 def test_pause_cooldown_and_verified_alias(self):
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as root:
   self.assertFalse(control.blocked(root,'history'));control.cooldown(root,'history','Network unavailable');self.assertTrue(control.blocked(root,'history'))
   folder=Path(root)/'storage/news-research';folder.mkdir(parents=True);file=folder/'ticker-aliases.json';file.write_text(json.dumps({'AAA':{'providerSymbol':'BBB','reviewed':False}}))
   with self.assertRaises(ValueError):control.provider_symbol(root,'AAA')
   file.write_text(json.dumps({'AAA':{'providerSymbol':'AAA.A','reviewed':True,'company':'Alpha','reason':'Provider punctuation','source':'Issuer site'}}));self.assertEqual(control.provider_symbol(root,'AAA'),'AAA.A')
   self.assertTrue(control.shared_failure(urllib.error.URLError('DNS')));self.assertTrue(control.shared_failure(urllib.error.HTTPError('https://example.test',429,'rate limit',{},None)));self.assertFalse(control.shared_failure(ValueError('bad row')))
 def test_historical_worker_obeys_pause_before_attempting_downloads(self):
  import subprocess
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as root:
   backend=Path(root);folder=backend/'storage/news-job-controls';folder.mkdir(parents=True);(folder/'history.json').write_text(json.dumps({'paused':True}))
   result=subprocess.run([sys.executable,str(Path(__file__).resolve().parents[1]/'scripts/backfillModelBHistory.py'),'--backend',root,'--symbols','AAA'],capture_output=True,text=True)
   self.assertEqual(result.returncode,0,result.stderr);progress=json.loads((backend/'storage/model-b-history/progress.json').read_text());self.assertEqual(progress['run']['status'],'paused');self.assertEqual(progress['run']['processed'],0);self.assertNotIn('AAA',progress['stocks'])
 def test_near_ready_history_is_processed_before_zero_coverage(self):
  db=sqlite3.connect(':memory:');db.executescript('CREATE TABLE news_daily(symbol,date,article_count);CREATE TABLE news_training_daily(symbol,date,article_count);CREATE TABLE stock_prices(symbol,date);')
  from datetime import date,timedelta
  for i in range(40):
   day=(date(2026,1,1)+timedelta(days=i)).isoformat()
   for symbol in ['AAA','ZZZ']:db.execute('INSERT INTO stock_prices VALUES(?,?)',(symbol,day))
   db.execute('INSERT INTO news_daily VALUES(?,?,1)',('ZZZ',day))
  self.assertEqual(control.order_symbols(db,['AAA','ZZZ'],'.'),['ZZZ','AAA']);db.close()
 def test_targeted_plan_requests_only_its_saved_intervals_and_records_successful_empty_checks(self):
  import subprocess
  from datetime import date,timedelta
  with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as root:
   backend=Path(root);plans=backend/'storage/model-b-history/plans';plans.mkdir(parents=True);scripts=backend/'scripts';scripts.mkdir()
   first=(date.today()-timedelta(days=20)).isoformat();last=(date.today()-timedelta(days=14)).isoformat()
   plan=plans/'fixture.json';plan.write_text(json.dumps({'version':1,'stocks':[{'symbol':'AAA','ranges':[{'from':first,'to':last}]}]}))
   (scripts/'downloadFinnhubHistory.js').write_text("const fs=require('fs'),path=require('path'),args=process.argv.slice(2),get=k=>args[args.indexOf('--'+k)+1];const symbol=get('symbol'),from=get('from'),to=get('to');fs.writeFileSync(path.join(get('out'),symbol+'_'+from+'_'+to+'.json'),JSON.stringify({provider:'finnhub',symbol,from,to,articles:[]}));")
   result=subprocess.run([sys.executable,str(Path(__file__).resolve().parents[1]/'scripts/backfillModelBHistory.py'),'--backend',root,'--plan',str(plan)],capture_output=True,text=True)
   self.assertEqual(result.returncode,0,result.stderr);folder=backend/'storage/model-b-history';progress=json.loads((folder/'progress.json').read_text());self.assertEqual(progress['stocks']['AAA']['status'],'insufficient_coverage');checked=json.loads((folder/'checked-ranges.json').read_text());self.assertEqual([(r['from'],r['to']) for r in checked['AAA']],[(first,last)])
   from backfillModelBHistory import load_plan
   with self.assertRaises(ValueError):load_plan(backend/'outside.json',backend)
if __name__=='__main__':unittest.main()
