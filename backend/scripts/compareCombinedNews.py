"""Isolated headline-only feed comparison; never writes live database/models."""
import argparse,json,re,hashlib
from pathlib import Path
from datetime import datetime,timezone,timedelta
from zoneinfo import ZoneInfo
from urllib.parse import urlsplit,urlunsplit,parse_qsl,urlencode

def key(a):
 p=urlsplit(a['url']); q=[(k,v) for k,v in parse_qsl(p.query) if not k.lower().startswith('utm_') and k.lower() not in ('fbclid','gclid')]
 return urlunsplit((p.scheme.lower(),p.netloc.lower().removeprefix('www.'),p.path.rstrip('/'),urlencode(sorted(q)),'')),re.sub(r'\W+',' ',a['headline'].casefold()).strip()
def dedup(rows):
 seen=set();out=[]
 for a in rows:
  u,t=key(a)
  if ('url',u) in seen or ('headline',t) in seen:continue
  seen.update([('url',u),('headline',t)]);out.append(a)
 return out

def prepare(finn,finviz,zone):
 rows=[];excluded=[]
 for origin,data in [('finnhub',finn),('finviz',finviz)]:
  for a in data['articles']:
   try:
    if origin=='finnhub':
     stamp=datetime.fromisoformat(a['publishedAt'].replace('Z','+00:00'))
     if stamp.tzinfo is None:raise ValueError('Missing timezone')
    else:
     if not zone:raise ValueError('Finviz timezone unverified; no assumption supplied')
     naive=datetime.fromisoformat(a['displayedTimestamp'])
     stamp=naive.replace(tzinfo=ZoneInfo(zone))
     # Reject ambiguous/nonexistent local times rather than guessing DST.
     if naive.replace(tzinfo=ZoneInfo(zone),fold=0).utcoffset()!=naive.replace(tzinfo=ZoneInfo(zone),fold=1).utcoffset():raise ValueError('Ambiguous/nonexistent displayed local time')
    if not a.get('headline') or not a.get('url'):raise ValueError('Missing text/link')
    rows.append({**a,'originProvider':origin,'provider':'finnhub','summary':'','publishedAt':stamp.astimezone(timezone.utc).isoformat(),'featureDate':stamp.astimezone(ZoneInfo('America/New_York')).date().isoformat(),'timestampStatus':'verified_offset' if origin=='finnhub' else 'assumed_timezone_unverified'})
   except (ValueError,KeyError,TypeError) as e:excluded.append({'origin':origin,'headline':a.get('headline'),'reason':str(e)})
 return rows,excluded

def main():
 p=argparse.ArgumentParser();p.add_argument('--finnhub',required=True);p.add_argument('--finviz',required=True);p.add_argument('--out',required=True);p.add_argument('--assume-finviz-zone');a=p.parse_args()
 finn=json.loads(Path(a.finnhub).read_text(encoding='utf-8-sig'));fin=json.loads(Path(a.finviz).read_text(encoding='utf-8-sig'))
 if finn.get('provider')!='finnhub' or fin.get('provider')!='finviz_unofficial' or finn['symbol']!=fin['symbol']:raise ValueError('Mismatched input snapshots')
 target=Path(a.out)
 if target.exists():raise ValueError('Choose a fresh output folder; existing results preserved')
 rows,excluded=prepare(finn,fin,a.assume_finviz_zone)
 # Limit both feeds to the requested Finnhub calendar range; boundary comparison is explicitly approximate.
 rows=[r for r in rows if finn['from']<=r['featureDate']<=finn['to']]
 primary=dedup([r for r in rows if r['originProvider']=='finnhub']);combined=dedup(primary+[r for r in rows if r['originProvider']=='finviz'])
 if not primary:raise ValueError('No usable Finnhub articles')
 from transformers import AutoTokenizer,AutoModelForSequenceClassification
 import torch
 revision='4556d13015211d73dccd3fdd39d39232506f3e43'
 tokenizer=AutoTokenizer.from_pretrained('ProsusAI/finbert',revision=revision,local_files_only=True)
 model=AutoModelForSequenceClassification.from_pretrained('ProsusAI/finbert',revision=revision,local_files_only=True);model.eval();torch.set_num_threads(2)
 labels={int(k):v.lower() for k,v in model.config.id2label.items()}
 if set(labels.values())!={'positive','negative','neutral'}:raise ValueError('Unexpected labels')
 for start in range(0,len(combined),16):
  batch=combined[start:start+16];tokens=tokenizer([r['headline'] for r in batch],padding=True,truncation=True,max_length=512,return_tensors='pt')
  with torch.inference_mode():probs=torch.softmax(model(**tokens).logits,dim=-1).tolist()
  for r,values in zip(batch,probs):
   scores={labels[i]:v for i,v in enumerate(values)};r.update(sentiment=scores['positive']-scores['negative'],label=max(scores,key=scores.get),probabilities=scores)
  print(f'Scored {min(start+16,len(combined))}/{len(combined)}',flush=True)
 from scoreFinnhubFinbert import aggregate
 target.mkdir(parents=True)
 method={'model':'ProsusAI/finbert','revision':revision,'text':'headline_only','score':'P(positive)-P(negative)','finvizZoneAssumption':a.assume_finviz_zone,'alignment':'strict_prior_date; no same-day use','historicalAvailabilityVerified':False}
 results={}
 for name,articles in [('finnhub_only',primary),('combined',combined)]:
  daily=aggregate(articles)
  for r in daily:r['source']=name+'_headline_finbert_research'
  result={'symbol':finn['symbol'],'method':method,'articles':articles,'dailyFeatures':daily,'databaseChanged':False,'liveModelChanged':False}
  (target/(name+'.json')).write_text(json.dumps(result,indent=2),encoding='utf-8');results[name]={r['date']:r for r in daily}
 common=sorted(set(results['finnhub_only'])&set(results['combined']))
 comparison=[{'date':d,'finnhub':results['finnhub_only'][d],'combined':results['combined'][d]} for d in common]
 report={'symbol':finn['symbol'],'method':method,'finnhubArticles':len(primary),'combinedArticles':len(combined),'additionalArticles':len(combined)-len(primary),'excluded':excluded,'identicalFeatureDates':common,'dailyComparison':comparison,'predictionEvaluation':'Not performed. Requires sufficient common training/test sessions and untouched confirmation dates.','limitation':'Finviz timezone is an assumption, not verified publication time. Retrospective news availability is unverified. Unmatched headlines can describe the same story.'}
 (target/'comparison.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
 print(json.dumps({k:report[k] for k in ['symbol','finnhubArticles','combinedArticles','additionalArticles','identicalFeatureDates','predictionEvaluation']},indent=2))
if __name__=='__main__':main()
