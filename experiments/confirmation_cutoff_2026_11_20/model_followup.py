from pathlib import Path
from functools import lru_cache
from concurrent.futures import ThreadPoolExecutor
from itertools import product
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge, LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from threadpoolctl import threadpool_limits
import sp500_ml.features as f
from sp500_ml.pooled_catboost import _features
from sp500_ml.models import MODEL_TARGET_COLUMNS
from sp500_ml.horizons import target_date_column
symbols="AAPL MSFT NVDA JPM XOM JNJ".split()
label,end=MODEL_TARGET_COLUMNS["open_to_close"],target_date_column("open_to_close")
a,b,c=map(pd.Timestamp,["2025-08-12","2025-11-05","2026-11-05"])
market=f._load_market_data()
for name in ["_load_sector_data","_load_vix_data"]:
    if hasattr(f,name):
        loader=lru_cache(maxsize=1)(getattr(f,name))
        loader()
        setattr(f,name,loader)
def load(symbol):
    frame=_features(symbol,market).assign(symbol=symbol)
    ratio=frame.daily_range/frame.volatility_20d.clip(lower=.002)
    return frame.assign(ratio=ratio,short=ratio*frame.return_5d,long=ratio*frame.return_60d).dropna(subset=[label,end])
with ThreadPoolExecutor(max_workers=4) as pool:
    frames=list(pool.map(load,symbols))
dates=sorted(set.intersection(*(set(x.index) for x in frames)))
rows=pd.concat(frames).sort_index()
def window(cal,start,stop,replay=False):
    fit=rows[(rows.index<cal)&(rows[end]<cal)]
    val=rows[rows.index.isin([d for d in dates if cal<=d<start])&(rows[end]<start)]
    test=rows[rows.index.isin([d for d in dates if start<=d<stop or replay and d==stop])]
    if not replay: test=test[test[end]<stop]
    assert test.groupby(level=0).size().eq(6).all()
    cols=f._available_features(fit)+["ratio","short","long"]
    v,t=np.empty(len(val)),np.empty(len(test))
    vs,ts=val.symbol.to_numpy(),test.symbol.to_numpy()
    for s in symbols:
        stock=fit[fit.symbol==s]
        model=make_pipeline(SimpleImputer(strategy="median"),StandardScaler(),Ridge(alpha=100)).fit(stock[cols],stock[label])
        v[vs==s]=model.predict(val.loc[vs==s,cols])
        t[ts==s]=model.predict(test.loc[ts==s,cols])
    vy=val[label].to_numpy()
    residual=pd.Series(vy-v,index=val.index)
    shared=residual.groupby(level=0).median().median()
    specific=residual.groupby(vs).median()
    def base_forecast(raw,frame):
        return .10*(raw+.75*shared+.25*frame.symbol.map(specific).to_numpy())
    cutoff=fit.market_volatility_20d.groupby(level=0).first().median()
    vh=val.market_volatility_20d.to_numpy()>cutoff
    th=test.market_volatility_20d.to_numpy()>cutoff
    errors=.10*vy-base_forecast(v,val)
    shift=np.empty(len(test))
    for flag in [False,True]:
        daily=pd.Series(errors[vh==flag],index=val.index[vh==flag]).groupby(level=0).median()
        common=float(daily.median()) if len(daily)>=5 else 0.
        for s in symbols:
            own=errors[(vs==s)&(vh==flag)]
            shift[(ts==s)&(th==flag)]=.75*common+.25*np.median(own) if len(own)>=10 else common
    ref=base_forecast(t,test)+shift
    opposite=-np.sign(ref)
    vol=test.volatility_20d.clip(lower=.002).to_numpy()
    z=np.clip(test.intraday_return.to_numpy()/vol,-2,2)
    indices=np.array([[j for j in range(6) if j!=i] for i in range(6)])
    values=z.reshape(-1,6)[:,indices].reshape(-1,5)
    weights=(1/vol).reshape(-1,6)[:,indices].reshape(-1,5)
    weights*=np.exp(np.where(th,.30,.45)[:,None]*np.abs(values-np.median(values,axis=1)[:,None]))
    prob=np.full(len(test),np.nan)
    groups=np.empty(len(test),int)
    for s in symbols:
        own=fit[(fit.symbol==s)&(fit[label]!=0)]
        ev=test.loc[ts==s]
        bounds=np.quantile(own.volatility_5d.clip(lower=.002),[1/3,2/3])
        tg=np.searchsorted(bounds,own.volatility_5d.clip(lower=.002))
        eg=np.searchsorted(bounds,ev.volatility_5d.clip(lower=.002))
        groups[ts==s]=eg
        for group in np.unique(eg):
            sample=np.where(tg==group,2.,1.)
            clf=make_pipeline(SimpleImputer(strategy="median"),StandardScaler(),LogisticRegression(C=[.1,.4,.1][group],max_iter=2000))
            clf.fit(own[cols],own[label]>0,logisticregression__sample_weight=sample/sample.mean())
            assert clf[-1].n_iter_.max()<2000
            prob[np.flatnonzero(ts==s)[eg==group]]=clf.predict_proba(ev.loc[eg==group,cols])[:,1]
    assert np.isfinite(prob).all()
    eligible=(ref!=0)&(np.where(ref<0,prob,1-prob)>=.55)
    peer=(weights*values).sum(1)/weights.sum(1)
    aligned=(z+peer)*opposite/2
    def predict(limit,scale=4.):
        return np.where(eligible&(aligned>limit),-ref*scale,ref)
    base=np.where(groups==1,np.where(opposite>0,-.15,.075),0.)
    base=np.where((groups!=1)&(~th)&(opposite<0),-.25,base)
    predictions={"Baseline":predict(base)}
    for low,high,mid,scale in product([-.35,-.25,-.15,0.],[-.35,-.25,-.15,0.],[.075,.10,.25],[4.,6.]):
        if (low,high,mid,scale)==(0.,0.,.075,4.): continue
        limit=np.where((groups==0)&(~th)&(opposite>0),low,base)
        limit=np.where((groups==2)&(~th)&(opposite>0),high,limit)
        limit=np.where((groups==1)&(opposite<0),mid,limit)
        predictions[f"Calm up low {low:+g}, high {high:+g}; middle down {mid:+g}; {scale:g}x"]=predict(limit,scale)
    return predictions,test[label].to_numpy()
def score(blocks,name):
    pred=np.concatenate([p[name] for p,y in blocks])
    actual=np.concatenate([y for p,y in blocks])
    return float(100*np.abs(pred-actual).mean()),int((np.sign(pred)==np.sign(actual)).sum()),len(actual)
early=[d for d in dates if d<a]
with threadpool_limits(limits=2):
    blocks=[window(early[i-60],early[i],early[i+63] if i+63<len(early) else a) for i in range(len(early)-189,len(early),63)]
    replay=window(a,b,c,True)
def scores(name): return score(blocks,name),score([replay],name)
baseline=scores("Baseline")
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.135034,628,1116),(1.090873,824,1512)),baseline
names=list(replay[0])
qualified=[name for name in names[1:] if all(m<rm and n>rn for (m,n,_),(rm,rn,_) in zip(scores(name),baseline))]
best=min(qualified,key=lambda name:(-sum(n for m,n,k in scores(name)),sum(m*k for m,n,k in scores(name)))) if qualified else None
lines=["","", "### Follow-up: separate calm-market upward cutoffs by stock volatility", "",
"Baseline: middle upward -0.15, middle downward +0.075, calm outside-middle downward -0.25, 4x reversal size. Other settings unchanged. Tested 95 alternatives. Both samples have been reused extensively; results are exploratory, not fresh validation. Winner maximizes total correct predictions among strict qualifiers, then minimizes pooled MAE. A qualifier must strictly improve accuracy and MAE in EACH period.", "",
"| Rule | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |",
"|---|---:|---:|---:|---:|---:|---:|"]
for name in names:
    (m,n,k),(lm,ln,lk)=scores(name)
    cells=[name,f"{n}/{k}",f"{n/k:.2%}",f"{m:.6f}",f"{ln}/{lk}",f"{ln/lk:.2%}",f"{lm:.6f}"]
    if name==best: cells=["**"+x+"**" for x in cells]
    lines.append("| "+" | ".join(cells)+" |")
lines+=["","Qualifiers: "+(", ".join(qualified) if qualified else "none")+".","Best qualifying candidate: "+str(best)+"."]
report=chr(10).join(lines)+chr(10)
with Path("EVALUATION.md").open("a",encoding="utf-8") as out: out.write(report)
print({"tested":len(names)-1,"baseline":baseline,"qualifiers":{name:scores(name) for name in qualified},"best":best},flush=True)
