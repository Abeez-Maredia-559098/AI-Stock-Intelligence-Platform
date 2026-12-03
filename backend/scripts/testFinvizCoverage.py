"""Finviz coverage-only experiment. No database or live model writes."""
import argparse, hashlib, json, re, subprocess, sys, time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode, urljoin

def save(file,data):
    file.parent.mkdir(parents=True,exist_ok=True);temp=file.with_suffix(file.suffix+'.tmp')
    temp.write_text(json.dumps(data,indent=2),encoding='utf-8');temp.replace(file)

def link_key(url):
    p=urlsplit(url);query=[(k,v) for k,v in parse_qsl(p.query) if not k.lower().startswith('utm_') and k.lower() not in ['fbclid','gclid']]
    return urlunsplit((p.scheme.lower(),p.netloc.lower().removeprefix('www.'),p.path.rstrip('/'),urlencode(sorted(query)),''))

def title_key(text): return re.sub(r'\W+',' ',text.casefold()).strip()

def normalize(rows,symbol):
    articles=[];seen_urls=set();seen_titles=set();rejected=duplicates=0;rejected_rows=[]
    for row in rows:
        try:
            if len(row)!=4: raise ValueError('Expected four fields')
            stamp,title,url,source=row
            stamp=datetime.strptime(str(stamp),'%Y-%m-%d %H:%M')
            if not isinstance(title,str) or not title.strip(): raise ValueError('Missing headline')
            if not isinstance(url,str) or not url.strip(): raise ValueError('Missing URL')
            url=urljoin('https://finviz.com/',url.strip())
            if urlsplit(url).scheme not in ['http','https'] or not urlsplit(url).netloc: raise ValueError('Invalid URL')
            uk,tk=link_key(url),title_key(title)
            if uk in seen_urls or tk in seen_titles: duplicates+=1;continue
            seen_urls.add(uk);seen_titles.add(tk)
            articles.append({'provider':'finviz_unofficial','symbol':symbol,'displayedTimestamp':stamp.isoformat(sep=' '),'date':stamp.date().isoformat(),
                'headline':title.strip(),'url':url,'source':source,'id':hashlib.sha256(uk.encode()).hexdigest(),
                'timestampTimezone':'not_verified'})
        except (ValueError,TypeError) as exc:
            rejected+=1;rejected_rows.append({'row':row,'reason':str(exc)})
    articles.sort(key=lambda a:a['displayedTimestamp'])
    return articles,rejected,duplicates,rejected_rows

def overlap(finviz,finnhub):
    if not finviz or not finnhub: return {'status':'no_comparable_articles'}
    start=max(min(a['date'] for a in finviz),min(a['date'] for a in finnhub))
    end=min(max(a['date'] for a in finviz),max(a['date'] for a in finnhub))
    if start>end: return {'status':'no_overlapping_date_range'}
    a=[r for r in finviz if start<=r['date']<=end];b=[r for r in finnhub if start<=r['date']<=end]
    urls={link_key(r['url']) for r in b};titles={title_key(r['headline']) for r in b}
    common=sum(link_key(r['url']) in urls or title_key(r['headline']) in titles for r in a)
    return {'status':'comparable_displayed_dates','from':start,'to':end,'finvizArticles':len(a),'storedFinnhubArticles':len(b),
            'matchingUrlOrHeadline':common,'additionalFinvizArticles':len(a)-common,
            'limitation':'Observed overlap only; timezone of Finviz displayed timestamps is unverified and neither feed is guaranteed complete.'}

def worker(symbol):
    import requests
    from lxml import html
    import finviz,finviz.main_func as main
    from zoneinfo import ZoneInfo
    # Wrapper uses local datetime for Today; ensure New York calendar handling.
    class Calendar(datetime):
        @classmethod
        def now(cls,tz=None): return datetime.now(tz or ZoneInfo('America/New_York')).replace(tzinfo=None) if tz is None else datetime.now(tz)
    main.datetime=Calendar
    # Keep normal certificate verification and bounded requests.
    def safe_get(url,session=None,payload=None,parse=True,user_agent=None):
        response=requests.get(url,params=payload or {},timeout=30,verify=True,headers={'User-Agent':user_agent or 'StockIntelligenceResearch/1.0'})
        response.raise_for_status()
        return (html.fromstring(response.text) if parse else response.text,response.url)
    main.http_request_get=safe_get
    rows=finviz.get_news(symbol)
    print(json.dumps(rows))

def main():
    parser=argparse.ArgumentParser();backend=Path(__file__).resolve().parents[1]
    parser.add_argument('--symbols',default='AAPL,MSFT,ACGL');parser.add_argument('--out',default=str(backend/'finviz-provider-tests'))
    parser.add_argument('--finnhub-dir',default=str(backend/'news-provider-tests'));parser.add_argument('--worker',help=argparse.SUPPRESS);args=parser.parse_args()
    if args.worker: worker(args.worker);return
    symbols=[s.strip().upper() for s in args.symbols.split(',')]
    if not symbols or any(not re.fullmatch(r'[A-Z0-9.-]{1,15}',s) for s in symbols): parser.error('Invalid symbols')
    folder=Path(args.out).resolve()/datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ');folder.mkdir(parents=True)
    reports=[]
    for symbol in symbols:
        try:
            process=subprocess.run([sys.executable,str(Path(__file__).resolve()),'--worker',symbol],capture_output=True,text=True,timeout=45)
            if process.returncode: raise RuntimeError('Finviz request/parser failed: '+process.stderr[-800:])
            rows=json.loads(process.stdout);articles,rejected,duplicates,rejected_rows=normalize(rows,symbol)
            report={'symbol':symbol,'provider':'finviz_unofficial','fetchedAt':datetime.now(timezone.utc).isoformat(),
                'status':'data_returned' if articles else 'no_articles_or_parser_change','returned':len(rows),'usable':len(articles),
                'rejected':rejected,'duplicatesRemoved':duplicates,'coveredDisplayedDates':len({a['date'] for a in articles}),
                'firstDate':articles[0]['date'] if articles else None,'lastDate':articles[-1]['date'] if articles else None,
                'articles':articles,'rawRows':rows,'rejectedRows':rejected_rows,'databaseChanged':False,'liveModelChanged':False}
            existing=[];used=[];seen=set()
            for file in Path(args.finnhub_dir).glob(symbol+'_*.json'):
                snapshot=json.loads(file.read_text(encoding='utf-8-sig'))
                if snapshot.get('provider')!='finnhub': continue
                used.append(file.name)
                for r in snapshot.get('articles',[]):
                    if not r.get('url') or not r.get('headline') or not r.get('date'): continue
                    key=link_key(r['url'])
                    if key in seen:continue
                    seen.add(key);existing.append(r)
            report['finnhubComparison']={**overlap(articles,existing),'storedSnapshots':used}
            save(folder/(symbol+'-finviz.json'),report)
            reports.append({k:v for k,v in report.items() if k not in ['articles','rawRows','rejectedRows']});print(json.dumps(reports[-1]),flush=True)
        except Exception as exc:
            reports.append({'symbol':symbol,'status':'failed','error':str(exc)});print(symbol,'failed:',exc,flush=True)
        save(folder/'coverage.json',{'stocks':reports,'purpose':'Coverage experiment only. No sentiment scoring or model integration.',
            'timestampPolicy':'Preserve displayed timestamps; timezone unverified. New York calendar is used only for wrapper Today handling.'})
        time.sleep(3)
    print('Results:',folder)
    if any(r['status']=='failed' for r in reports):sys.exit(1)
if __name__=='__main__':main()
