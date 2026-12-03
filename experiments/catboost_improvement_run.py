"""Exploratory, matched-period improvements to corrected pooled CatBoost.

This script never publishes a model or overwrites the original trained artifact.
"""
from pathlib import Path
from functools import lru_cache
from concurrent.futures import ThreadPoolExecutor
from itertools import product
import json
import hashlib

import joblib
import numpy as np
import pandas as pd
from catboost import CatBoostRegressor, CatBoostClassifier
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from threadpoolctl import threadpool_limits
import sp500_ml.features as f
from sp500_ml.pooled_catboost import _features
from sp500_ml.models import MODEL_TARGET_COLUMNS
from sp500_ml.horizons import target_date_column

OUT=Path("C:/S-P500_AI-main/experiments/corrected_catboost_2026_11_20")
OUT.mkdir(parents=True,exist_ok=True)
symbols=sorted("AAPL MSFT NVDA JPM XOM JNJ".split())
label,end=MODEL_TARGET_COLUMNS["open_to_close"],target_date_column("open_to_close")
a,b,c=map(pd.Timestamp,["2025-08-12","2025-11-05","2026-11-05"])
market=f._load_market_data()
for name in ["_load_sector_data","_load_vix_data"]:
    loader=lru_cache(maxsize=1)(getattr(f,name));loader();setattr(f,name,loader)
def load(symbol):
    return _features(symbol,market).assign(symbol=symbol).dropna(subset=[label,end])
with ThreadPoolExecutor(max_workers=4) as pool:
    frames=list(pool.map(load,symbols))
dates=sorted(set.intersection(*(set(frame.index) for frame in frames)))
rows=pd.concat(frames).sort_index()
joblib.dump({"rows":rows,"dates":dates},OUT/"data_snapshot.joblib",compress=3)
contexts=[]
metadata=[]

def window(cal,start,stop,replay=False):
    fit=rows[(rows.index<cal)&(rows[end]<cal)]
    val=rows[rows.index.isin([d for d in dates if cal<=d<start])&(rows[end]<start)]
    test=rows[rows.index.isin([d for d in dates if start<=d<stop or replay and d==stop])]
    if not replay:test=test[test[end]<stop]
    assert val.groupby(level=0).size().eq(6).all()
    assert test.groupby(level=0).size().eq(6).all()
    cols=f._available_features(fit)
    params=dict(iterations=300,depth=5,learning_rate=.04,random_seed=42,
                thread_count=2,verbose=False,allow_writing_files=False)
    reg=CatBoostRegressor(loss_function="MAE",**params).fit(fit[cols],fit[label])
    v,t=reg.predict(val[cols]),reg.predict(test[cols])
    vy=val[label].to_numpy()
    residual=pd.Series(vy-v,index=val.index)
    daily=residual.groupby(level=0).median()
    bias=float(daily.median())
    reference=t+bias
    predictions={"Baseline: corrected pooled CatBoost":reference,
                 "Zero return":np.zeros(len(test)),"Raw pooled CatBoost":t}
    sizes=[.10,.25,.50,.75,1.]
    def add(name,forecast):
        assert len(forecast)==len(test) and np.isfinite(forecast).all(),name
        predictions[name]=np.asarray(forecast,dtype=float)
    for size in sizes[:-1]:
        add(f"Global shrinkage {size:g}",size*reference)
    for strength,size in product([0.,.25,.5,.75,1.25,1.5,2.],sizes):
        add(f"Bias strength {strength:g}; size {size:g}",size*(t+strength*bias))
    vs,ts=val.symbol.to_numpy(),test.symbol.to_numpy()
    stock_bias=residual.groupby(vs).median()
    for share,size in product([.25,.5,.75,1.],sizes):
        correction=(1-share)*bias+share*test.symbol.map(stock_bias).to_numpy()
        add(f"Stock-median bias share {share:g}; size {size:g}",size*(t+correction))
    mean_bias=float(pd.Series(vy-v,index=val.index).groupby(level=0).mean().mean())
    for share,size in product([.25,.5,.75,1.],sizes):
        add(f"Mean-bias share {share:g}; size {size:g}",size*(t+(1-share)*bias+share*mean_bias))
    market_cutoff=float(fit.market_volatility_20d.groupby(level=0).first().median())
    vh=val.market_volatility_20d.to_numpy()>market_cutoff
    th=test.market_volatility_20d.to_numpy()>market_cutoff
    regime={}
    stock_regime={}
    for flag in [False,True]:
        rd=residual[vh==flag].groupby(level=0).median()
        regime[flag]=float(rd.median()) if len(rd)>=5 else bias
        for symbol in symbols:
            own=(vy-v)[(vs==symbol)&(vh==flag)]
            stock_regime[(symbol,flag)]=float(np.median(own)) if len(own)>=10 else regime[flag]
    for share,size in product([.25,.5,.75,1.],sizes):
        rb=np.array([regime[h] for h in th])
        add(f"SPY-regime bias share {share:g}; size {size:g}",size*(t+(1-share)*bias+share*rb))
        sb=np.array([stock_regime[(s,h)] for s,h in zip(ts,th)])
        add(f"Stock/SPY-regime bias share {share:g}; size {size:g}",size*(t+(1-share)*bias+share*sb))
    for lookback,share,size in product([5,10,20,40],[.25,.5,.75,1.],sizes):
        recent=float(daily.tail(lookback).median())
        add(f"Recent {lookback}d bias share {share:g}; size {size:g}",size*(t+(1-share)*bias+share*recent))
    for half,share,size in product([10,20,40,80],[.5,1.],sizes):
        weight=np.exp2(-np.arange(len(daily)-1,-1,-1)/half)
        order=np.argsort(daily.to_numpy())
        weighted=float(daily.to_numpy()[order][np.searchsorted(np.cumsum(weight[order]),weight.sum()/2)])
        add(f"Weighted-median bias half-life {half:g}; share {share:g}; size {size:g}",
            size*(t+(1-share)*bias+share*weighted))
    # Validation chooses magnitude, never the evaluated future labels.
    grid=[.05,.1,.25,.5,.75,1.,1.5,2.]
    slope=min(grid,key=lambda size:np.abs(size*(v+bias)-vy).mean())
    add("Validation-tuned global shrinkage",slope*reference)
    # Affine correction is fitted only on calibration rows.
    for slope in [.1,.25,.5,.75,1.,1.5,2.]:
        intercept=float(pd.Series(vy-slope*v,index=val.index).groupby(level=0).median().median())
        add(f"Affine slope {slope:g} with calibrated intercept",slope*t+intercept)
    binary=fit[fit[label]!=0]
    signals={}
    classifier=CatBoostClassifier(loss_function="Logloss",**params).fit(binary[cols],binary[label]>0)
    signals["CatBoost direction"]=classifier.predict_proba(test[cols])[:,1]
    for strength in [.1,1.]:
        clf=make_pipeline(SimpleImputer(strategy="median"),StandardScaler(),
                          LogisticRegression(C=strength,max_iter=2000))
        clf.fit(binary[cols],binary[label]>0)
        assert clf[-1].n_iter_.max()<2000
        signals[f"Pooled logistic C={strength:g}"]=clf.predict_proba(test[cols])[:,1]
    own_prob=np.empty(len(test))
    for symbol in symbols:
        own=binary[binary.symbol==symbol]
        clf=make_pipeline(SimpleImputer(strategy="median"),StandardScaler(),
                          LogisticRegression(C=.1,max_iter=2000)).fit(own[cols],own[label]>0)
        own_prob[ts==symbol]=clf.predict_proba(test.loc[ts==symbol,cols])[:,1]
    signals["Stock logistic"]=own_prob
    for name,prob in signals.items():
        opposite_support=np.where(reference<0,prob,1-prob)
        for threshold,size in product([.50,.525,.55,.575,.60,.65],sizes):
            flipped=(reference!=0)&(opposite_support>=threshold)
            add(f"{name}; reversal confidence {threshold:g}; size {size:g}",
                size*np.where(flipped,-reference,reference))
    contexts.append({"reference":reference,"raw":t,"bias":bias,"val_raw":v,"val_y":vy,
                     "val_symbols":vs,"val_dates":val.index.to_numpy(),
                     "test_symbols":ts,"test_dates":test.index.to_numpy(),
                     "actual":test[label].to_numpy(),"signals":signals,
                     "regime":th,"stock_bias":stock_bias.to_dict()})
    metadata.append({"calibration_start":str(cal.date()),"start":str(start.date()),"stop":str(stop.date()),
                     "training_rows":len(fit),"calibration_dates":val.index.nunique(),
                     "test_n":len(test),"features":cols,"bias":bias})
    print({"window":len(metadata),"test_n":len(test),"bias":bias},flush=True)
    return predictions,test[label].to_numpy()

early=[d for d in dates if d<a]
with threadpool_limits(limits=2):
    blocks=[window(early[i-60],early[i],early[i+63] if i+63<len(early) else a)
            for i in range(len(early)-189,len(early),63)]
    later=window(a,b,c,True)
def score(blocks,name):
    prediction=np.concatenate([p[name] for p,y in blocks])
    actual=np.concatenate([y for p,y in blocks])
    return float(100*np.abs(prediction-actual).mean()),int((np.sign(prediction)==np.sign(actual)).sum()),len(actual)
def scores(name):return score(blocks,name),score([later],name)
baseline_name="Baseline: corrected pooled CatBoost"
baseline=scores(baseline_name)
assert baseline[0][2]==1116 and baseline[1][2]==1512
names=list(later[0])
assert all(set(p)==set(names) for p,y in blocks)
records=[(name,scores(name)) for name in names]
controls={baseline_name,"Zero return","Raw pooled CatBoost"}
qualified=[(name,s) for name,s in records if name not in controls and
           all(m<rm and n>rn for (m,n,k),(rm,rn,rk) in zip(s,baseline))]
best=min(qualified,key=lambda r:(-sum(n for m,n,k in r[1]),sum(m*k for m,n,k in r[1]))) if qualified else None
joblib.dump({"contexts":contexts,"metadata":metadata},OUT/"forecast_contexts.joblib",compress=3)
summary={"baseline":baseline,"tested_alternatives":len(names)-len(controls),"qualified":qualified,
         "best":best,"windows":metadata,"records":records}
(OUT/"results.json").write_text(json.dumps(summary,indent=2),encoding="utf-8")
lines=["# Corrected pooled CatBoost: matched-period improvement search (canonical app ordering)","",
"Six stocks: AAPL, MSFT, NVDA, JPM, XOM and JNJ. Target: next-session open-to-close return. Earlier: 2024-11-06 to 2025-08-08 (three refitted blocks); later: 2025-11-05 to 2026-11-05 (fixed-fit replay). Earlier counts include flat outcomes, using the same 1116-forecast sample as the recent Ridge research, not the older four-window/non-flat-only CatBoost report.",
"",
"Pool symbols are sorted, exactly as in the application trainer. Baseline: pooled CatBoostRegressor, MAE loss, 300 trees, depth 5, learning rate 0.04, random seed 42. Corrected return = raw return + median of daily median calibration residuals. Original price/market features only: no extra Ridge interaction features. Training targets settle before calibration begins; calibration targets settle before evaluation begins. All variant fitting/calibration uses pre-evaluation data.",
"",
"These evaluation dates have been examined repeatedly. Selection on these scores is exploratory, not fresh validation. Baseline is refitted on the current immutable data snapshot. The original local and dashboard artifacts are untouched.",
"",
"Strict winner rule: higher correct count AND lower MAE in EACH period; among qualifiers maximize total correct predictions, then minimize pooled MAE. Each fixed variant is evaluated on the same rows; the validation-tuned-size variant chooses size using calibration MAE only.",
"",f"Alternative configurations tested: {len(names)-len(controls)}. Strict qualifiers: {len(qualified)}.",
"","| Model / change | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |","|---|---:|---:|---:|---:|---:|---:|"]
for name,((m,n,k),(lm,ln,lk)) in records:
    row=[name,f"{n}/{k}",f"{n/k:.2%}",f"{m:.6f}",f"{ln}/{lk}",f"{ln/lk:.2%}",f"{lm:.6f}"]
    if best and name==best[0]:row=["**"+x+"**" for x in row]
    lines.append("| "+" | ".join(row)+" |")
lines+=["",f"Best strict qualifier: {best}.",
        "Pooled CatBoost direction classifier is an added signal in hybrid variants, not the baseline regressor.",
        "No live model was changed."]
report=chr(10).join(lines)+chr(10)
(OUT/"ALL_RESULTS.md").write_text(report,encoding="utf-8")
with Path("C:/S-P500_AI-main/EVALUATION.md").open("a",encoding="utf-8") as out:
    out.write(chr(10)+chr(10)+report.replace("# Corrected","### Corrected",1))
print(json.dumps({"baseline":baseline,"alternatives":len(names)-len(controls),
                  "qualifier_count":len(qualified),"best":best}),flush=True)
