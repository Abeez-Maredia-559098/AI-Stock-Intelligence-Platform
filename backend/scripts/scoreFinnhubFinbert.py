import argparse, json, hashlib, math
from pathlib import Path
from collections import defaultdict
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

def prepare(articles):
    seen=set(); kept=[]; rejected=0
    for a in articles:
        text=' '.join((str(a.get('headline') or '')+' '+str(a.get('summary') or '')).split())
        try:
            stamp=datetime.fromisoformat(a['publishedAt'].replace('Z','+00:00'))
            if stamp.tzinfo is None: raise ValueError('timezone required')
            if not text or a.get('provider')!='finnhub': raise ValueError('invalid article')
        except (KeyError,ValueError,TypeError): rejected+=1;continue
        identity=a.get('url') or a.get('id')
        if not identity: rejected+=1;continue
        content=hashlib.sha256(text.lower().encode()).hexdigest()
        keys=[('id',str(identity)),('text',content)]
        if any(key in seen for key in keys):continue
        seen.update(keys)
        kept.append({**a,'text':text,'featureDate':stamp.astimezone(ZoneInfo('America/New_York')).date().isoformat(),'textHash':content})
    return kept,rejected

def aggregate(articles):
    grouped=defaultdict(list)
    for a in articles:grouped[a['featureDate']].append(a)
    return [{'date':date,'avg_sentiment':sum(a['sentiment'] for a in items)/len(items),'article_count':len(items),'positive_count':sum(a['label']=='positive' for a in items),'negative_count':sum(a['label']=='negative' for a in items),'neutral_count':sum(a['label']=='neutral' for a in items),'source':'finnhub_finbert'} for date,items in sorted(grouped.items())]

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--input',required=True);parser.add_argument('--out',required=True);args=parser.parse_args()
    source=json.loads(Path(args.input).read_text(encoding='utf-8-sig'))
    if source.get('provider')!='finnhub' or not isinstance(source.get('articles'),list):raise ValueError('Expected raw Finnhub article file, not coverage summary.')
    articles,rejected=prepare(source['articles'])
    if not articles:raise ValueError('No usable articles. Existing test output preserved.')
    import torch
    from transformers import AutoTokenizer,AutoModelForSequenceClassification
    from huggingface_hub import HfApi
    target=Path(args.out);target.mkdir(parents=True,exist_ok=True)
    manifest=target/'model-method.json';method=json.loads(manifest.read_text()) if manifest.exists() else {'model':'ProsusAI/finbert','revision':HfApi().model_info('ProsusAI/finbert').sha,'score':'P(positive)-P(negative)','dateZone':'America/New_York','alignment':'strict_prior_date'}
    tokenizer=AutoTokenizer.from_pretrained(method['model'],revision=method['revision'])
    model=AutoModelForSequenceClassification.from_pretrained(method['model'],revision=method['revision']);model.eval();torch.set_num_threads(2)
    labels={int(k):v.lower() for k,v in model.config.id2label.items()}
    if set(labels.values())!={'positive','negative','neutral'}:raise ValueError('Unexpected model labels')
    for start in range(0,len(articles),16):
        batch=articles[start:start+16];tokens=tokenizer([a['text'] for a in batch],padding=True,truncation=True,max_length=512,return_tensors='pt')
        with torch.inference_mode():probs=torch.softmax(model(**tokens).logits,dim=-1).tolist()
        for article,values in zip(batch,probs):
            scores={labels[i]:float(v) for i,v in enumerate(values)}
            if not all(math.isfinite(v) for v in scores.values()):raise ValueError('Invalid sentiment probabilities')
            article.update(probabilities=scores,sentiment=scores['positive']-scores['negative'],label=max(scores,key=scores.get))
        print(f'Scored {min(start+16,len(articles))}/{len(articles)}',flush=True)
    daily=aggregate(articles);result={'provider':'finnhub','symbol':source['symbol'],'method':method,'inputArticles':len(source['articles']),'usableArticles':len(articles),'rejected':rejected,'duplicatesRemoved':len(source['articles'])-len(articles)-rejected,'dailyFeatures':daily,'articles':articles,'databaseChanged':False,'limitation':'Retrospective coverage; news availability at historical forecast time is not verified. Text is truncated to 512 tokens.'}
    manifest.write_text(json.dumps(method,indent=2));file=target/(source['symbol']+'-finbert.json');file.write_text(json.dumps(result,indent=2),encoding='utf-8');print('Saved '+str(file));print('Daily news features: '+str(len(daily))+'. Live Model B unchanged.')
if __name__=='__main__':main()
