"""Resumable retrospective training backfill. Never writes live retrieval-dated news."""
import argparse,hashlib,json,os,sqlite3,subprocess,time
from pathlib import Path
from datetime import datetime,timezone,date as calendar_date,timedelta
from zoneinfo import ZoneInfo
import collectResearchNews as news
import newsJobControl as control

def missing_ranges(inputs,symbol,start,end):
 """Use requested ranges, including successful empty responses, as downloaded coverage."""
 covered=[]
 for file in inputs:
  snapshot=json.loads(file.read_text(encoding='utf-8-sig'))
  if snapshot.get('symbol')!=symbol or snapshot.get('provider')!='finnhub':raise ValueError('Mismatched news source')
  try:a=calendar_date.fromisoformat(snapshot['from']);b=calendar_date.fromisoformat(snapshot['to'])
  except (KeyError,TypeError,ValueError):continue
  if a<=b and a<=end and b>=start:covered.append((max(a,start),min(b,end)))
 cursor=start;gaps=[]
 for a,b in sorted(covered):
  if a>cursor:gaps.append((cursor,a-timedelta(days=1)))
  cursor=max(cursor,b+timedelta(days=1))
 if cursor<=end:gaps.append((cursor,end))
 return gaps

def load_plan(file,backend):
 path=Path(file).resolve();plans=(Path(backend)/'storage/model-b-history/plans').resolve()
 if path.parent!=plans:raise ValueError('Backfill plan must be in the plans folder')
 plan=json.loads(path.read_text(encoding='utf-8'));result={}
 if plan.get('version')!=1 or not isinstance(plan.get('stocks'),list):raise ValueError('Invalid backfill plan')
 for stock in plan['stocks']:
  symbol=stock.get('symbol','')
  if not news.re.fullmatch(r'[A-Z0-9.-]{1,15}',symbol) or symbol in result:raise ValueError('Invalid plan symbol')
  result[symbol]=[];total=0
  for row in stock.get('ranges',[]):
   first=calendar_date.fromisoformat(row['from']);last=calendar_date.fromisoformat(row['to']);total+=(last-first).days+1
   if first>last or first<calendar_date(1900,1,1) or last>=datetime.now(ZoneInfo('America/New_York')).date():raise ValueError('Invalid plan date range')
   result[symbol].append((first,last))
  if not result[symbol] or total>90:raise ValueError('Plan permits up to 90 source days per stock')
 if not result or len(result)>10:raise ValueError('Plan permits 1–10 stocks')
 return result

def main():
 p=argparse.ArgumentParser();p.add_argument('--backend',default=str(Path(__file__).resolve().parents[1]));p.add_argument('--symbols');p.add_argument('--retry',action='store_true');p.add_argument('--plan');args=p.parse_args();backend=Path(args.backend);folder=backend/'storage/model-b-history';folder.mkdir(parents=True,exist_ok=True)
 lock=folder/'run.lock'
 try:handle=os.open(lock,os.O_WRONLY|os.O_CREAT|os.O_EXCL)
 except FileExistsError:raise RuntimeError('Historical backfill already locked; verify the existing process before removing run.lock')
 os.write(handle,str(os.getpid()).encode());os.close(handle)
 db=None;ledger=None
 try:
  db=sqlite3.connect(backend/os.environ.get('SQLITE_PATH','storage/stock-intelligence.sqlite'),timeout=60)
  db.execute('CREATE TABLE IF NOT EXISTS news_training_daily(symbol TEXT NOT NULL,date TEXT NOT NULL,avg_sentiment REAL NOT NULL,article_count INTEGER NOT NULL,positive_count INTEGER NOT NULL,negative_count INTEGER NOT NULL,source TEXT NOT NULL,method TEXT NOT NULL,imported_at TEXT NOT NULL,PRIMARY KEY(symbol,date))');db.commit()
  plan=load_plan(args.plan,backend) if args.plan else None
  symbols=list(plan) if plan else args.symbols.split(',') if args.symbols else [r[0] for r in db.execute('SELECT symbol FROM sp500_members ORDER BY symbol')]
  if any(not news.re.fullmatch(r'[A-Z0-9.-]{1,15}',s) for s in symbols):raise ValueError('Invalid symbols')
  progress=folder/'progress.json';job=json.loads(progress.read_text()) if progress.exists() else {'method':news.METHOD,'stocks':{},'startedAt':news.now()}
  if job['method']!=news.METHOD:raise ValueError('Use a fresh folder for a different FinBERT method')
  ledger=news.open_db(folder/'scoring.sqlite')
  symbols=control.order_symbols(db,symbols,backend)
  work=[symbol for symbol in symbols if plan or args.retry or job['stocks'].get(symbol,{}).get('status') not in ['completed','insufficient_coverage']]
  job['run']={'pid':os.getpid(),'startedAt':news.now(),'finishedAt':None,'status':'running','requestedSymbols':symbols,'total':len(work),'processed':0,'skipped':len(symbols)-len(work),'phase':'preparing','currentStartedAt':None,'planFile':str(Path(args.plan).resolve()) if args.plan else None}
  job['finishedAt']=None;news.save(progress,job)
  def update_run(**values):
   job['run'].update(values);job['updatedAt']=news.now();news.save(progress,job)
  for symbol in symbols:
   if control.blocked(backend,'history'):
    update_run(status='paused' if control.read(backend,'history').get('paused') else 'network_cooldown');break
   previous=job['stocks'].get(symbol,{})
   if not plan and not args.retry and previous.get('status') in ['completed','insufficient_coverage']:continue
   job['current']=symbol;attempt_started=news.now();update_run(phase='loading_cached_articles',currentStartedAt=attempt_started,scored=0,scoreTotal=None)
   try:
    downloaded=backend/'storage/model-b-history/raw';downloaded.mkdir(exist_ok=True)
    def snapshots():return sorted((backend/'sp500-ablation/data').glob(symbol+'_*.json'))+sorted(downloaded.glob(symbol+'_*.json'))
    inputs=snapshots()
    end=datetime.now(ZoneInfo('America/New_York')).date()-timedelta(days=1);start=calendar_date(2025,10,15)
    provider_symbol=control.provider_symbol(backend,symbol)
    update_run(providerSymbol=provider_symbol)
    ranges=plan[symbol] if plan else [(start,end)] if args.retry else missing_ranges(inputs,symbol,start,end)
    for first,last in ranges:
     update_run(phase='downloading_history',downloadFrom=first.isoformat(),downloadTo=last.isoformat())
     command=['node',str(backend/'scripts/downloadFinnhubHistory.js'),'--symbol',symbol,'--provider-symbol',provider_symbol,'--from',first.isoformat(),'--to',last.isoformat(),'--out',str(downloaded)]
     if plan:command+=['--refresh-cache-older-days','7']
     if args.retry and not plan:command+=['--refresh-empty','--refresh-from',(end-timedelta(days=29)).isoformat()]
     child=subprocess.run(command,cwd=backend,timeout=1800,capture_output=True,text=True)
     if child.returncode:
      if 'NEWS_NETWORK_COOLDOWN' in child.stderr:
       control.cooldown(backend,'history','Shared network or provider access failure; unattempted stocks remain pending.');update_run(status='network_cooldown')
      raise RuntimeError('Historical download failed; cached ranges preserved'+ ('; network/provider cooldown' if job['run']['status']=='network_cooldown' else ''))
     checked_file=folder/'checked-ranges.json';checked=json.loads(checked_file.read_text(encoding='utf-8')) if checked_file.exists() else {};entries=checked.setdefault(symbol,[]);entries[:]=[r for r in entries if (r['from'],r['to'])!=(first.isoformat(),last.isoformat())];entries.append({'from':first.isoformat(),'to':last.isoformat(),'checkedAt':news.now(),'providerSymbol':provider_symbol});news.save(checked_file,checked)
    inputs=snapshots()
    if not inputs:raise ValueError('No raw news file available')
    article_rows=[]
    for file in inputs:
     snapshot=json.loads(file.read_text(encoding='utf-8-sig'))
     if snapshot.get('symbol')!=symbol or snapshot.get('provider')!='finnhub':raise ValueError('Mismatched news source')
     article_rows.extend(snapshot.get('articles',[]))
    accepted,rejected,new=news.ingest(ledger,symbol,'finnhub',article_rows,news.now())
    if not accepted:job['stocks'][symbol]={'status':'insufficient_coverage','reason':'No usable historical articles'}
    else:
     update_run(phase='scoring')
     news.score(ledger,lambda done,total:update_run(scored=done,scoreTotal=total))
     update_run(phase='importing_features')
     rows=ledger.execute('SELECT a.headline,o.published_at,s.sentiment,s.label FROM articles a JOIN observations o ON o.article_id=a.id AND o.provider="finnhub" JOIN scores s ON s.text_hash=a.text_hash AND s.method=? WHERE a.symbol=?',(news.METHOD,symbol)).fetchall();grouped={}
     for headline,stamp,sentiment,label in rows:
      date=datetime.fromisoformat(stamp.replace('Z','+00:00')).astimezone(ZoneInfo('America/New_York')).date().isoformat();grouped.setdefault(date,[]).append((sentiment,label))
     with db:
      for date,items in sorted(grouped.items()):
       db.execute('INSERT INTO news_training_daily VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(symbol,date) DO UPDATE SET avg_sentiment=excluded.avg_sentiment,article_count=excluded.article_count,positive_count=excluded.positive_count,negative_count=excluded.negative_count,source=excluded.source,method=excluded.method,imported_at=excluded.imported_at',(symbol,date,sum(v for v,_ in items)/len(items),len(items),sum(label=='positive' for _,label in items),sum(label=='negative' for _,label in items),'finnhub_retrospective_headline_finbert_v1',news.METHOD,news.now()))
      # Queue reconsideration through the existing workflow; never train concurrently here.
      db.execute("UPDATE stock_workflow SET status='news_history_ready',updated_at=NULL WHERE symbol=?",(symbol,))
     job['stocks'][symbol]={'status':'completed','days':len(grouped),'articles':len(rows),'rejected':rejected,'source':'retrospective; historical availability unverified'}
    print(symbol+': '+job['stocks'][symbol]['status'],flush=True)
   except Exception as error:job['stocks'][symbol]={'status':'failed','error':str(error) if not hasattr(error,'request') else 'Request failed'};print(symbol+': failed',flush=True)
   job['stocks'][symbol].update(lastAttemptAt=attempt_started,finishedAt=news.now())
   update_run(processed=job['run']['processed']+1)
   if job['run']['status']=='network_cooldown':break
  job['current']=None;job['finishedAt']=news.now();update_run(status=job['run']['status'] if job['run']['status'] in ['paused','network_cooldown'] else 'partial' if any(job['stocks'].get(s,{}).get('status')=='failed' for s in work) else 'completed',phase='finished',finishedAt=job['finishedAt'])
 finally:
  if ledger:ledger.close()
  if db:db.close()
  lock.unlink(missing_ok=True)
if __name__=='__main__':main()
