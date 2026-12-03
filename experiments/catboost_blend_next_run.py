"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_blend_next_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: 90/10 CatBoost-logistic, 60% confidence, flip 3x, keep 0.75x, max cap"
families={}
blocks=[]

def daily_median(values,dates):
    return pd.Series(values,index=dates).groupby(level=0).median()
def intercept(values,dates):
    return float(daily_median(values,dates).median())
def weighted_median(values,weights):
    order=np.argsort(values)
    return float(values[order][np.searchsorted(np.cumsum(weights[order]),weights.sum()/2)])




for ctx,meta in zip(contexts,metadata):
    v,t=ctx["val_raw"],ctx["raw"]
    vy=ctx["val_y"];vd=ctx["val_dates"];vs=ctx["val_symbols"];ts=ctx["test_symbols"]
    validation=indexed.loc[list(zip(pd.to_datetime(vd),vs))]
    test=indexed.loc[list(zip(pd.to_datetime(ctx["test_dates"]),ts))]
    from sp500_ml.horizons import target_date_column
    cal=pd.Timestamp(meta["calibration_start"])
    fit=rows[(rows.index<cal)&(rows[target_date_column("open_to_close")]<cal)]
    errors=vy-.1*v
    daily=daily_median(errors,vd)
    global_bias=float(daily.median())
    ordinary=pd.Series(errors).groupby(vs).median().to_dict()
    ages={pd.Timestamp(day):len(daily)-1-i for i,day in enumerate(daily.index)}
    weights=np.array([2**(-ages[pd.Timestamp(day)]/40) for day in vd])
    weighted={s:weighted_median(errors[vs==s],weights[vs==s]) for s in set(vs)}
    stock_t=np.array([.25*ordinary[s]+.75*weighted[s] for s in ts])
    stock_v=np.array([.25*ordinary[s]+.75*weighted[s] for s in vs])
    reference=.1*t+.5*global_bias+.5*stock_t
    val_reference=.1*v+.5*global_bias+.5*stock_v

    from functools import lru_cache
    cb=ctx["signals"]["CatBoost direction"]
    logistic=ctx["signals"]["Pooled logistic C=1"]
    base_prob=.9*cb+(1-.9)*logistic
    max_cap=float(np.max(np.abs(val_reference)))
    def hybrid(prob=base_prob,confidence=.6,flip_size=3.,keep_size=.75,cap=max_cap,extra=True,r=reference):
        support=np.where(r<0,prob,1-prob)
        flip=(r!=0)&(support>=confidence)&(np.abs(r)<=cap)&extra
        return np.where(flip,-flip_size*r,keep_size*r)
    predictions={baseline_name:hybrid(),"Zero return":np.zeros(len(t))}
    def add(family,name,forecast):
        forecast=np.asarray(forecast,dtype=float)
        assert forecast.shape==reference.shape and np.isfinite(forecast).all(),name
        assert name not in predictions,name
        predictions[name]=forecast;families[name]=family
    for weight,confidence,flip,keep,uncapped in product(
        [.8,.825,.85,.875,.9,.925,.95,.975,1.],
        [.56,.57,.58,.59,.595,.6,.605,.61,.62,.63,.64],
        [2.,2.5,3.,3.5,4.],[.5,.75,1.],[False,True]):
        if (weight,confidence,flip,keep,uncapped)==(.9,.6,3.,.75,False):continue
        p=weight*cb+(1-weight)*logistic
        add("Fine blend/confidence/sizes",
            f"CB share {weight:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}; uncapped {uncapped}",
            hybrid(prob=p,confidence=confidence,flip_size=flip,keep_size=keep,cap=np.inf if uncapped else max_cap))
    sizes=list(product([2.,3.,4.],[.5,.75,1.]))
    cutoffs=[.55,.575,.6,.625,.65,.675]
    opposite=-np.sign(reference)
    market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median())
    hot=test.market_volatility_20d.to_numpy()>market_cut
    group=np.empty(len(t),int)
    for symbol in set(ts):
        bounds=np.quantile(fit.loc[fit.symbol==symbol,"volatility_5d"].dropna().clip(lower=.002),[1/3,2/3])
        group[ts==symbol]=np.searchsorted(bounds,test.volatility_5d.to_numpy()[ts==symbol].clip(.002))
    weekdays=pd.to_datetime(ctx["test_dates"]).dayofweek
    for up,down,(flip,keep) in product(cutoffs,cutoffs,sizes):
        add("Direction-specific confidence",f"Confidence up/down {up:g}/{down:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=np.where(opposite>0,up,down),flip_size=flip,keep_size=keep))
    for calm,volatile,(flip,keep) in product(cutoffs,cutoffs,sizes):
        add("SPY-regime confidence",f"Confidence calm/hot {calm:g}/{volatile:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=np.where(hot,volatile,calm),flip_size=flip,keep_size=keep))
    for low,mid,high,(flip,keep) in product([.575,.6,.625,.65],[.575,.6,.625,.65],[.575,.6,.625,.65],sizes):
        add("Stock-volatility confidence",f"Confidence low/mid/high {low:g}/{mid:g}/{high:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=np.choose(group,[low,mid,high]),flip_size=flip,keep_size=keep))
    for day,confidence,(flip,keep) in product(range(5),[.55,.575,.625,.65,.675],sizes):
        add("Weekday confidence",f"Weekday {day} confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=np.where(weekdays==day,confidence,.6),flip_size=flip,keep_size=keep))
    blend_weights=[.75,.8,.85,.9,.95,1.]
    for calm,volatile,confidence,flip,keep in product(blend_weights,blend_weights,[.575,.6,.625,.65],[2.,3.,4.],[.75,1.]):
        weight=np.where(hot,volatile,calm);p=weight*cb+(1-weight)*logistic
        add("SPY-regime probability blend",
            f"CB share calm/hot {calm:g}/{volatile:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,confidence=confidence,flip_size=flip,keep_size=keep))
    for low,mid,high,confidence,flip in product([.8,.85,.9,.95,1.],[.8,.85,.9,.95,1.],[.8,.85,.9,.95,1.],[.575,.6,.625,.65],[3.,4.]):
        weight=np.choose(group,[low,mid,high]);p=weight*cb+(1-weight)*logistic
        add("Volatility-specific probability blend",
            f"CB share low/mid/high {low:g}/{mid:g}/{high:g}; confidence {confidence:g}; flip {flip:g}",
            hybrid(prob=p,confidence=confidence,flip_size=flip))
    for up,down,confidence,flip,keep in product(blend_weights,blend_weights,[.575,.6,.625,.65],[2.,3.,4.],[.75,1.]):
        weight=np.where(opposite>0,up,down);p=weight*cb+(1-weight)*logistic
        add("Direction-specific probability blend",
            f"CB share up/down {up:g}/{down:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,confidence=confidence,flip_size=flip,keep_size=keep))
    for name in ["Pooled logistic C=0.1","Stock logistic"]:
        third=ctx["signals"][name]
        for third_share,cb_share,confidence,flip,keep in product([.025,.05,.1,.2],[.8,.9,1.],[.575,.6,.625,.65],[2.,3.,4.],[.75,1.]):
            p=(1-third_share)*(cb_share*cb+(1-cb_share)*logistic)+third_share*third
            add("Three-classifier probability blend",
                f"Third {name} share {third_share:g}; main CB share {cb_share:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
                hybrid(prob=p,confidence=confidence,flip_size=flip,keep_size=keep))
    def logit(p):
        p=np.clip(p,1e-6,1-1e-6)
        return np.log(p/(1-p))
    for weight,confidence,flip,keep in product([.8,.85,.9,.95,.975],cutoffs,[2.,3.,4.],[.75,1.]):
        logits=weight*logit(cb)+(1-weight)*logit(logistic)
        p=1/(1+np.exp(-logits))
        add("Log-odds probability averaging",
            f"Log-odds CB share {weight:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,confidence=confidence,flip_size=flip,keep_size=keep))
    disagreement=(cb>=.5)!=(logistic>=.5)
    for disagree_weight,confidence,flip,keep in product([.5,.65,.75,.85,.95,1.],cutoffs,[2.,3.,4.],[.75,1.]):
        weight=np.where(disagreement,disagree_weight,.9)
        p=weight*cb+(1-weight)*logistic
        add("Disagreement-specific blending",
            f"Disagreement CB share {disagree_weight:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,confidence=confidence,flip_size=flip,keep_size=keep))
    support=np.where(reference<0,base_prob,1-base_prob)
    for confidence,sensitivity,upper,keep in product([.575,.6,.625,.65],[.25,.5,1.,2.],[3.,4.,6.],[.75,1.]):
        flip=np.clip(3+sensitivity*(support-.6)/.1,.25,upper)
        add("Confidence-linked reversal size",
            f"Confidence {confidence:g}; sensitivity {sensitivity:g}; flip max {upper:g}; keep {keep:g}",
            hybrid(confidence=confidence,flip_size=flip,keep_size=keep))
    z=np.clip(test.intraday_return.to_numpy()/test.volatility_20d.clip(lower=.002).to_numpy(),-2,2)
    peer=(pd.Series(z,index=pd.to_datetime(ctx["test_dates"])).groupby(level=0).transform("sum").to_numpy()-z)/5
    for name,signal in [("Own-stock",z*opposite),("Peer",peer*opposite),("Own-and-peer",.5*(z+peer)*opposite)]:
        for threshold,confidence,flip,keep in product([-.5,-.25,-.1,0.,.1,.25,.5],[.575,.6,.625],[2.,3.,4.],[.75,1.]):
            add("Confirmation gate: "+name,
                f"{name} confirmation {threshold:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
                hybrid(confidence=confidence,flip_size=flip,keep_size=keep,extra=signal>threshold))
    @lru_cache(None)
    def make_reference(slope,half,mix,global_share):
        errors=vy-slope*v;daily=daily_median(errors,vd)
        g=float(daily.median())
        sm=pd.Series(errors).groupby(vs).median().to_dict()
        ages={pd.Timestamp(day):len(daily)-1-i for i,day in enumerate(daily.index)}
        weights=np.array([2**(-ages[pd.Timestamp(day)]/half) for day in vd])
        wm={s:weighted_median(errors[vs==s],weights[vs==s]) for s in set(vs)}
        def bias(symbols):return global_share*g+(1-global_share)*np.array([(1-mix)*sm[s]+mix*wm[s] for s in symbols])
        return slope*t+bias(ts),slope*v+bias(vs)
    for slope,half,mix,global_share,confidence,flip,keep in product(
        [.075,.09,.1,.11,.125],[20.,30.,40.,50.,60.,80.],[.5,.65,.75,.85,1.],[.4,.5,.6],
        [.575,.6,.625],[2.,3.,4.],[.75,1.]):
        if (slope,half,mix,global_share,confidence,flip,keep)==(.1,40.,.75,.5,.6,3.,.75):continue
        rr,rv=make_reference(slope,half,mix,global_share)
        add("Joint bias calibration and hybrid gate",
            f"Raw {slope:g}; half {half:g}; recency mix {mix:g}; global share {global_share:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=rr,cap=float(np.max(np.abs(rv))),confidence=confidence,flip_size=flip,keep_size=keep))
    blocks.append((predictions,ctx["actual"]))
def score(selected,name):
    pred=np.concatenate([p[name] for p,y in selected]);y=np.concatenate([y for p,y in selected])
    return float(100*np.abs(pred-y).mean()),int((np.sign(pred)==np.sign(y)).sum()),len(y)
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.135464,617,1116),(1.090433,809,1512)),baseline
names=list(blocks[-1][0])
assert all(set(p)==set(names) for p,y in blocks)
records=[(name,scores(name)) for name in names]
def qualifies(s):return all(m<rm and n>rn for (m,n,k),(rm,rn,rk) in zip(s,baseline))
qualified=[r for r in records if r[0] in families and qualifies(r[1])]
def rank(r):return (-sum(n for m,n,k in r[1]),sum(m*k for m,n,k in r[1]))
best=min(qualified,key=rank) if qualified else None
summary={"baseline":baseline,"tested":len(families),"best":best,"qualified":qualified,
         "families":families,"records":records,"snapshot_sha256":audit["snapshot_sha256"]}
(OUT/"results.json").write_text(json.dumps(summary,indent=2),encoding="utf-8")
with (OUT/"ALL_RESULTS.csv").open("w",newline="",encoding="utf-8-sig") as out:
    w=csv.writer(out);w.writerow(["Candidate","Family","Earlier correct","Earlier n","Earlier accuracy","Earlier MAE pp","Later correct","Later n","Later accuracy","Later MAE pp","Joint improvement","BEST"])
    for name,((m,n,k),(lm,ln,lk)) in records:
        w.writerow([name,families.get(name,"Control"),n,k,n/k,m,ln,lk,ln/lk,lm,qualifies(((m,n,k),(lm,ln,lk))),bool(best and name==best[0])])
lines=["# Refinements of 90/10 classifier blend, 60% reversal threshold, 3x size","",
"Uses the previous experiment's frozen forecast/data snapshot, SHA256 "+audit["snapshot_sha256"]+". Baseline reproduced exactly. Earlier 2024-11-06–2025-08-08 (1116 forecasts); later 2025-11-05–2026-11-05 (1512 forecasts). Same original six stocks and next-session open-to-close target. No new data downloads, model refits, or live-model changes.",
"","Global bias is the median daily stock-median residual; stock bias is the individual stock median residual at each candidate slope. All corrections, thresholds and group boundaries use pre-evaluation training/calibration rows. Fixed alternatives are selected on reused evaluation dates and are exploratory, not fresh validation. Strict qualifiers must increase correct directions and lower MAE in EACH period; rank qualifiers by total correct calls, then pooled MAE.",
"",f"Tested {len(families)} alternatives; {len(qualified)} strict qualifiers.","",
"| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |","|---|---:|---:|---:|---:|---:|---:|"]
for name,((m,n,k),(lm,ln,lk)) in records:
    row=[name,f"{n}/{k}",f"{n/k:.2%}",f"{m:.6f}",f"{ln}/{lk}",f"{ln/lk:.2%}",f"{lm:.6f}"]
    if best and name==best[0]:row=["**"+x+"**" for x in row]
    lines.append("| "+" | ".join(row)+" |")
lines+=["",f"Best strict qualifier: {best}.","Live model unchanged."]
report=chr(10).join(lines)+chr(10)
(OUT/"ALL_RESULTS.md").write_text(report,encoding="utf-8")
with (ROOT/"EVALUATION.md").open("a",encoding="utf-8") as out:out.write(chr(10)+chr(10)+report.replace("# Refinements","### Refinements",1))
print(json.dumps({"baseline":baseline,"tested":len(families),"qualifiers":len(qualified),"best":best}),flush=True)
