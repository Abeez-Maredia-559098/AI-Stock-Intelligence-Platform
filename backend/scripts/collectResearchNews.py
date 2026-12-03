"""Prospective research ledger. Does not open the live stock database."""
import argparse,hashlib,json,re,sqlite3,subprocess,sys,time,urllib.request
from datetime import datetime,timedelta,timezone
from pathlib import Path
from zoneinfo import ZoneInfo
from testFinvizCoverage import link_key
import newsJobControl as control
REVISION='4556d13015211d73dccd3fdd39d39232506f3e43'
METHOD='headline_finbert_'+REVISION
_SCORER=None

def now():return datetime.now(timezone.utc).isoformat()
def date_of(stamp):return datetime.fromisoformat(stamp).astimezone(ZoneInfo('America/New_York')).date().isoformat()
def open_db(file):
 db=sqlite3.connect(file,timeout=30);db.execute('PRAGMA journal_mode=WAL')
 db.executescript('''CREATE TABLE IF NOT EXISTS articles(id INTEGER PRIMARY KEY,symbol TEXT,headline TEXT,first_seen TEXT,text_hash TEXT);
 CREATE TABLE IF NOT EXISTS aliases(symbol TEXT,kind TEXT,value TEXT,article_id INTEGER,UNIQUE(symbol,kind,value));
 CREATE TABLE IF NOT EXISTS observations(article_id INTEGER,provider TEXT,first_seen TEXT,last_seen TEXT,published_at TEXT,displayed_timestamp TEXT,url TEXT,source TEXT,UNIQUE(article_id,provider));
 CREATE TABLE IF NOT EXISTS scores(text_hash TEXT,method TEXT,sentiment REAL,label TEXT,probabilities TEXT,scored_at TEXT,PRIMARY KEY(text_hash,method));
 CREATE TABLE IF NOT EXISTS checks(id INTEGER PRIMARY KEY,symbol TEXT,provider TEXT,checked_at TEXT,status TEXT,returned INTEGER,accepted INTEGER,rejected INTEGER,new_articles INTEGER,error TEXT);
 ''');return db

def ingest(db,symbol,provider,rows,stamp):
 accepted=rejected=new=0
 for a in rows:
  try:
   title=' '.join(a['headline'].split());url=a['url'];u=link_key(url);t=re.sub(r'\W+',' ',title.casefold()).strip()
   if not title or not t or not url.startswith(('http://','https://')):raise ValueError('Invalid article')
   publication=a.get('publishedAt')
   if publication:
    parsed=datetime.fromisoformat(publication.replace('Z','+00:00'))
    if parsed.tzinfo is None or parsed>datetime.fromisoformat(stamp):raise ValueError('Invalid/future publication time')
   found=db.execute('SELECT article_id FROM aliases WHERE symbol=? AND ((kind="url" AND value=?) OR (kind="title" AND value=?)) ORDER BY article_id LIMIT 1',(symbol,u,t)).fetchone()
   if found:identity=found[0]
   else:
    identity=db.execute('INSERT INTO articles(symbol,headline,first_seen,text_hash) VALUES(?,?,?,?)',(symbol,title,stamp,hashlib.sha256(title.encode()).hexdigest())).lastrowid;new+=1
   for kind,value in [('url',u),('title',t)]:db.execute('INSERT OR IGNORE INTO aliases VALUES(?,?,?,?)',(symbol,kind,value,identity))
   db.execute('INSERT INTO observations VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(article_id,provider) DO UPDATE SET last_seen=excluded.last_seen',(identity,provider,stamp,stamp,publication,a.get('displayedTimestamp'),url,a.get('source','')))
   accepted+=1
  except (KeyError,TypeError,ValueError):rejected+=1
 db.commit();return accepted,rejected,new

def fetch_finnhub(symbol,token):
 end=datetime.now(timezone.utc).date();start=end-timedelta(days=7)
 request=urllib.request.Request(f'https://finnhub.io/api/v1/company-news?symbol={symbol}&from={start}&to={end}',headers={'X-Finnhub-Token':token})
 with urllib.request.urlopen(request,timeout=30) as response:rows=json.load(response)
 if not isinstance(rows,list):raise ValueError('Invalid provider response')
 out=[]
 for r in rows:
  try:out.append({'headline':r['headline'],'url':r['url'],'source':r.get('source',''),'publishedAt':datetime.fromtimestamp(r['datetime'],timezone.utc).isoformat()})
  except (KeyError,TypeError,ValueError,OverflowError,OSError):out.append({})
 return out

def score(db,on_progress=None):
 global _SCORER
 pending=db.execute('SELECT DISTINCT a.text_hash,a.headline FROM articles a LEFT JOIN scores s ON s.text_hash=a.text_hash AND s.method=? WHERE s.text_hash IS NULL',(METHOD,)).fetchall()
 if on_progress:on_progress(0,len(pending))
 if not pending:return 0
 import torch
 from transformers import AutoTokenizer,AutoModelForSequenceClassification
 if _SCORER is None:
  tokenizer=AutoTokenizer.from_pretrained('ProsusAI/finbert',revision=REVISION,local_files_only=True)
  model=AutoModelForSequenceClassification.from_pretrained('ProsusAI/finbert',revision=REVISION,local_files_only=True);model.eval();torch.set_num_threads(2)
  _SCORER=(tokenizer,model)
 tokenizer,model=_SCORER
 labels={int(k):v.lower() for k,v in model.config.id2label.items()}
 if set(labels.values())!={'positive','negative','neutral'}:raise ValueError('Unexpected model labels')
 for start in range(0,len(pending),16):
  batch=pending[start:start+16];tokens=tokenizer([r[1] for r in batch],padding=True,truncation=True,max_length=512,return_tensors='pt')
  with torch.inference_mode():probabilities=torch.softmax(model(**tokens).logits,dim=-1).tolist()
  for (digest,_),values in zip(batch,probabilities):
   probs={labels[i]:v for i,v in enumerate(values)};db.execute('INSERT OR IGNORE INTO scores VALUES(?,?,?,?,?,?)',(digest,METHOD,probs['positive']-probs['negative'],max(probs,key=probs.get),json.dumps(probs),now()))
  db.commit();print(f'Scored {min(start+16,len(pending))}/{len(pending)}',flush=True)
  if on_progress:on_progress(min(start+16,len(pending)),len(pending))
 return len(pending)

def export(db,folder,symbols):
 for symbol in symbols:
  versions={}
  for variant in ['finnhub_only','combined']:
   rows=db.execute('SELECT a.id,a.first_seen,s.sentiment,s.label,s.scored_at FROM articles a JOIN scores s ON a.text_hash=s.text_hash AND s.method=? WHERE a.symbol=?',(METHOD,symbol)).fetchall();groups={}
   for identity,seen,sentiment,label,scored_at in rows:
    observations=db.execute('SELECT provider,first_seen,published_at,displayed_timestamp FROM observations WHERE article_id=?',(identity,)).fetchall()
    eligible=[]
    for provider,stamp,published,displayed in observations:
     if variant=='finnhub_only' and provider!='finnhub':continue
     # Old Finviz headlines may fill its latest-100 table. Preserve them in the ledger,
     # but exclude them from current features using a conservative calendar recency check.
     reference=datetime.fromisoformat(date_of(stamp)).date()
     try:
      publication_day=datetime.fromisoformat(published.replace('Z','+00:00')).astimezone(ZoneInfo('America/New_York')).date() if published else datetime.fromisoformat(displayed).date()
      age=(reference-publication_day).days
      if age<0 or age>7:continue
     except (TypeError,ValueError):continue
     eligible.append(stamp)
    if not eligible:continue
    # A score cannot be available before it was actually computed.
    available=max(min(eligible),scored_at);day=date_of(available)
    groups.setdefault(day,[]).append((sentiment,label))
   daily=[{'date':day,'avg_sentiment':sum(v for v,_ in items)/len(items),'article_count':len(items),'positive_count':sum(l=='positive' for _,l in items),'negative_count':sum(l=='negative' for _,l in items),'source':variant+'_prospective_headline_finbert'} for day,items in sorted(groups.items())]
   versions[variant]=daily
  common=sorted(set(r['date'] for r in versions['finnhub_only'])&set(r['date'] for r in versions['combined']))
  save(folder/(symbol+'-daily.json'),{'symbol':symbol,'method':METHOD,'text':'headline_only','dailyFeaturesByVersion':versions,'commonFeatureDates':common,'availabilityPolicy':'max(first retrieval for eligible provider, scoring completion); New York calendar date; strictly earlier date than forecast input; weekends carried forward by future evaluator','finvizPublicationTimezone':'unverified; never used to assign feature dates','recencyPolicy':'Only headlines displayed/published within 7 calendar days of first retrieval enter features; older headlines retained in ledger only', 'predictionEvaluation':'Not performed; accumulate prospective shared training/test sessions','liveModelChanged':False})

def save(file,data):
 tmp=file.with_suffix('.tmp');tmp.write_text(json.dumps(data,indent=2),encoding='utf-8');tmp.replace(file)

def main():
 import os
 p=argparse.ArgumentParser();p.add_argument('--out',required=True);p.add_argument('--symbols',default='AAPL,MSFT,ACGL');p.add_argument('--finviz-python',required=True);p.add_argument('--fixture');p.add_argument('--providers',default='finnhub,finviz');args=p.parse_args()
 providers=args.providers.split(',')
 if not providers or any(provider not in ['finnhub','finviz'] for provider in providers):raise ValueError('Invalid providers')
 symbols=[s.strip().upper() for s in args.symbols.split(',')]
 if not symbols or any(not re.fullmatch(r'[A-Z0-9.-]{1,15}',s) for s in symbols):raise ValueError('Invalid symbols')
 backend=Path(__file__).resolve().parents[1]
 folder=Path(args.out);folder.mkdir(parents=True,exist_ok=True);db=open_db(folder/'news-research.sqlite');checks=[]
 fixture=json.loads(Path(args.fixture).read_text()) if args.fixture else None
 activity={'pid':os.getpid(),'status':'running','startedAt':now(),'finishedAt':None,'symbols':symbols,'current':None,'provider':None,'phase':'fetching','processed':0,'total':len(symbols)*len(providers)}
 def update_activity(**values):
  activity.update(values);activity['updatedAt']=now();save(folder/'activity.json',activity)
 update_activity()
 try:
  stopped=False
  for symbol in symbols:
   if not fixture and control.blocked(backend,'live'):
    stopped=True;break
   for provider in providers:
    update_activity(current=symbol,provider=provider,phase='fetching')
    try:
     if fixture:rows=fixture.get(symbol,{}).get(provider,[])
     elif provider=='finnhub':
      token=os.environ.get('FINNHUB_API_KEY')
      if not token:raise ValueError('Missing FINNHUB_API_KEY')
      rows=fetch_finnhub(control.provider_symbol(backend,symbol),token)
     else:
      child=subprocess.run([args.finviz_python,str(Path(__file__).with_name('testFinvizCoverage.py')),'--worker',symbol],capture_output=True,text=True,timeout=45)
      if child.returncode:raise ValueError('Finviz request/parser failed')
      raw=json.loads(child.stdout)
      from testFinvizCoverage import normalize
      rows,rejected,duplicates,errors=normalize(raw,symbol)
      # Retain malformed rows in check counts, without entering the article ledger.
      rows+= [{} for _ in range(rejected)]
     stamp=now();accepted,rejected,new=ingest(db,symbol,provider,rows,stamp)
     check={'symbol':symbol,'provider':provider,'checkedAt':stamp,'status':'ok' if accepted else 'no_data','returned':len(rows),'accepted':accepted,'rejected':rejected,'newArticles':new,'error':None}
    except Exception as exc:
     if not fixture and control.shared_failure(exc):
      control.cooldown(backend,'live','Shared network or provider access failure; remaining stocks were not attempted.');stopped=True
     # Do not expose request objects, URLs with credentials, or provider error bodies.
     check={'symbol':symbol,'provider':provider,'checkedAt':now(),'status':'failed','returned':0,'accepted':0,'rejected':0,'newArticles':0,'error':'Missing FINNHUB_API_KEY' if str(exc)=='Missing FINNHUB_API_KEY' else 'Provider unavailable, timed out, or invalid response'}
    db.execute('INSERT INTO checks(symbol,provider,checked_at,status,returned,accepted,rejected,new_articles,error) VALUES(?,?,?,?,?,?,?,?,?)',tuple(check[k] for k in ['symbol','provider','checkedAt','status','returned','accepted','rejected','newArticles','error']));db.commit();checks.append(check);print(json.dumps(check),flush=True)
    update_activity(processed=len(checks))
    if stopped:break
    if not fixture:time.sleep(1.2)
   if stopped:break
  scoring_error=None
  try:
   def score_progress(done,total):
    if control.blocked(backend,'live'):raise InterruptedError('News scoring paused at a saved batch boundary')
    update_activity(phase='scoring',scored=done,scoreTotal=total,current=None)
   if not fixture and not stopped:score(db,score_progress)
  except InterruptedError:stopped=True
  except Exception:scoring_error='FinBERT scoring unavailable; raw news preserved and pending scoring will retry next run. Check cached model and Python environment.'
  update_activity(phase='publishing',current=None)
  export(db,folder,symbols)
  pending=db.execute('SELECT COUNT(*) FROM articles a LEFT JOIN scores s ON a.text_hash=s.text_hash AND s.method=? WHERE s.text_hash IS NULL',(METHOD,)).fetchone()[0]
  result={'completedAt':now(),'symbols':symbols,'checks':checks,'scoringError':scoring_error,'pendingArticles':pending,'totalArticles':db.execute('SELECT COUNT(*) FROM articles').fetchone()[0],'researchOnly':True,'availabilityPolicy':'first retrieval and score completion, never backdated publication time','status':'partial' if scoring_error or any(c['status']!='ok' for c in checks) else 'ok'}
  save(folder/'status.json',result)
  update_activity(status=('paused' if control.read(backend,'live').get('paused') else 'network_cooldown') if stopped else 'completed' if result['status']=='ok' else 'partial',phase='finished',finishedAt=now(),pendingScoring=pending)
  print('Research status: '+str(folder/'status.json'),flush=True)
 finally:
  if activity['status']=='running':update_activity(status='failed',phase='stopped',finishedAt=now())
  db.close()
if __name__=='__main__':main()
