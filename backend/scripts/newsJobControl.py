"""Shared stop-at-boundary controls; never discard downloaded news on an outage."""
import json,socket,urllib.error
from datetime import datetime,timedelta,timezone
from pathlib import Path

def read(backend,kind):
 file=Path(backend)/'storage/news-job-controls'/(kind+'.json')
 return json.loads(file.read_text(encoding='utf-8')) if file.exists() else {}

def blocked(backend,kind):
 state=read(backend,kind)
 other=read(backend,'live' if kind=='history' else 'history')
 return bool(state.get('paused') or any(s.get('cooldownUntil') and datetime.fromisoformat(s['cooldownUntil'].replace('Z','+00:00'))>datetime.now(timezone.utc) for s in [state,other]))

def cooldown(backend,kind,reason):
 from collectResearchNews import save
 file=Path(backend)/'storage/news-job-controls'/(kind+'.json');file.parent.mkdir(parents=True,exist_ok=True)
 state=read(backend,kind);state.update(cooldownUntil=(datetime.now(timezone.utc)+timedelta(hours=1)).isoformat(),reason=reason,updatedAt=datetime.now(timezone.utc).isoformat());save(file,state)

def shared_failure(error):
 return isinstance(error,(TimeoutError,socket.timeout,ConnectionError)) or isinstance(error,urllib.error.URLError) and not isinstance(error,urllib.error.HTTPError) or isinstance(error,urllib.error.HTTPError) and (error.code in [401,403,429] or error.code>=500)

def order_symbols(db,symbols,backend):
 """Prioritize covered sessions close to training, leaving ready saved models last."""
 def rank(symbol):
  try:
   dates=sorted({r[0] for r in db.execute('SELECT date FROM news_daily WHERE symbol=? AND article_count>0 UNION SELECT date FROM news_training_daily WHERE symbol=? AND article_count>0',(symbol,symbol))})
   prices=[r[0] for r in db.execute('SELECT date FROM stock_prices WHERE symbol=? ORDER BY date',(symbol,))];prior=0;eligible=0
   for day in prices[20:-5]:
    while prior+1<len(dates) and dates[prior+1]<day:prior+=1
    if dates and dates[prior]<day and (datetime.fromisoformat(day)-datetime.fromisoformat(dates[prior])).days<=7:eligible+=1
   ready=len(dates)>=10 and eligible>=100
   saved=all((Path(backend)/'models'/(symbol+'-market_osint'+suffix)/'metadata.json').exists() for suffix in ['', '-5d'])
   return (3 if ready and saved else 0 if ready else 1 if eligible else 2,-eligible,symbol)
  except Exception:return (2,0,symbol)
 return sorted(symbols,key=rank)

def provider_symbol(backend,symbol):
 file=Path(backend)/'storage/news-research/ticker-aliases.json'
 if not file.exists():return symbol
 import re
 entry=json.loads(file.read_text(encoding='utf-8')).get(symbol)
 if not entry:return symbol
 if entry.get('reviewed') is not True or not re.fullmatch(r'[A-Z0-9.-]{1,15}',entry.get('providerSymbol','')) or any(not entry.get(k) for k in ['company','reason','source']):raise ValueError('Ticker alias needs reviewed issuer evidence')
 return entry['providerSymbol']
