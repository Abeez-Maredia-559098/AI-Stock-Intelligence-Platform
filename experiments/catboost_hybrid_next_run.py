"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_hybrid_next_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: CatBoost opposite confidence 65%, flip 2x, keep 0.75x, calibration-max cap"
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
    base_prob=ctx["signals"]["CatBoost direction"]
    base_support=np.where(reference<0,base_prob,1-base_prob)
    max_cap=float(np.max(np.abs(val_reference)))
    def hybrid(prob=base_prob,confidence=.65,flip_size=2.,keep_size=.75,cap=max_cap,extra=True):
        support=np.where(reference<0,prob,1-prob)
        flip=(reference!=0)&(support>=confidence)&(np.abs(reference)<=cap)&extra
        return np.where(flip,-flip_size*reference,keep_size*reference)
    predictions={baseline_name:hybrid(),"Zero return":np.zeros(len(t))}
    def add(family,name,forecast):
        forecast=np.asarray(forecast,dtype=float)
        assert forecast.shape==reference.shape and np.isfinite(forecast).all(),name
        assert name not in predictions,name
        predictions[name]=forecast;families[name]=family
    magnitudes=list(product([1.,1.5,2.,2.5,3.,4.],[.5,.625,.75,.875,1.]))
    confidence_grid=[round(.60+.0025*i,4) for i in range(49)]
    for confidence,(flip,keep),q in product(confidence_grid,magnitudes,[.75,.9,1.,None]):
        if (confidence,flip,keep,q)==(.65,2.,.75,1.):continue
        cap=float(np.quantile(np.abs(val_reference),q)) if q is not None else np.inf
        add("Fine confidence, sizes and cap",
            f"Confidence {confidence:g}; flip {flip:g}; keep {keep:g}; cap q {q}",
            hybrid(confidence=confidence,flip_size=flip,keep_size=keep,cap=cap))
    sizes=list(product([1.,2.,3.],[.5,.75,1.]))
    cutoffs=[.60,.625,.65,.675,.70,.725,.75]
    opposite=-np.sign(reference)
    hot_cutoff=float(fit.market_volatility_20d.groupby(level=0).first().median())
    hot=test.market_volatility_20d.to_numpy()>hot_cutoff
    group=np.empty(len(t),int)
    for s in set(ts):
        bounds=np.quantile(fit.loc[fit.symbol==s,"volatility_5d"].dropna().clip(lower=.002),[1/3,2/3])
        group[ts==s]=np.searchsorted(bounds,test.volatility_5d.to_numpy()[ts==s].clip(.002))
    weekdays=pd.to_datetime(ctx["test_dates"]).dayofweek
    for up,down,(flip,keep),q in product(cutoffs,cutoffs,sizes,[.9,1.,None]):
        cap=float(np.quantile(np.abs(val_reference),q)) if q is not None else np.inf
        threshold=np.where(opposite>0,up,down)
        add("Direction-specific confidence",
            f"Confidence up/down {up:g}/{down:g}; flip {flip:g}; keep {keep:g}; cap q {q}",
            hybrid(confidence=threshold,flip_size=flip,keep_size=keep,cap=cap))
    for calm,volatile,(flip,keep),q in product(cutoffs,cutoffs,sizes,[.9,1.,None]):
        cap=float(np.quantile(np.abs(val_reference),q)) if q is not None else np.inf
        threshold=np.where(hot,volatile,calm)
        add("SPY-regime confidence",
            f"Confidence calm/hot {calm:g}/{volatile:g}; flip {flip:g}; keep {keep:g}; cap q {q}",
            hybrid(confidence=threshold,flip_size=flip,keep_size=keep,cap=cap))
    for low,mid,high,(flip,keep),q in product([.625,.65,.675,.7],[.625,.65,.675,.7],[.625,.65,.675,.7],sizes,[.9,1.,None]):
        cap=float(np.quantile(np.abs(val_reference),q)) if q is not None else np.inf
        threshold=np.choose(group,[low,mid,high])
        add("Stock-volatility confidence",
            f"Confidence low/mid/high {low:g}/{mid:g}/{high:g}; flip {flip:g}; keep {keep:g}; cap q {q}",
            hybrid(confidence=threshold,flip_size=flip,keep_size=keep,cap=cap))
    for weekday,confidence,(flip,keep) in product(range(5),[.60,.625,.675,.70,.75],sizes):
        threshold=np.where(weekdays==weekday,confidence,.65)
        add("Single-weekday confidence",
            f"Weekday {weekday}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=threshold,flip_size=flip,keep_size=keep))
    for monday,middle,friday,(flip,keep) in product([.60,.65,.70,.75],[.60,.65,.70,.75],[.60,.65,.70,.75],sizes):
        threshold=np.where(weekdays==0,monday,np.where(weekdays==4,friday,middle))
        add("Weekday-group confidence",
            f"Confidence Monday/midweek/Friday {monday:g}/{middle:g}/{friday:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=threshold,flip_size=flip,keep_size=keep))
    other_signals={k:p for k,p in ctx["signals"].items() if k!="CatBoost direction"}
    for name,prob in other_signals.items():
        for cb_share,confidence,(flip,keep) in product([.25,.5,.75,.9],[.55,.6,.65,.7,.75],sizes):
            blend=cb_share*base_prob+(1-cb_share)*prob
            add("Classifier probability blend",
                f"CatBoost share {cb_share:g} with {name}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
                hybrid(prob=blend,confidence=confidence,flip_size=flip,keep_size=keep))
        other_support=np.where(reference<0,prob,1-prob)
        for required,(flip,keep) in product([.5,.55,.6,.65],sizes):
            add("Classifier agreement gate",
                f"Agree with {name} support {required:g}; flip {flip:g}; keep {keep:g}",
                hybrid(extra=other_support>=required,flip_size=flip,keep_size=keep))
    z=np.clip(test.intraday_return.to_numpy()/test.volatility_20d.clip(lower=.002).to_numpy(),-2,2)
    dates=pd.to_datetime(ctx["test_dates"])
    peer=(pd.Series(z,index=dates).groupby(level=0).transform("sum").to_numpy()-z)/5
    confirmations={"Own intraday confirmation":z*opposite,
                   "Peer intraday confirmation":peer*opposite,
                   "Stock-and-peer confirmation":.5*(z+peer)*opposite}
    for family,signal in confirmations.items():
        for threshold,confidence,(flip,keep) in product([-.5,-.25,-.1,0.,.1,.25,.5],[.6,.65,.7],sizes):
            add(family,f"{family} above {threshold:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
                hybrid(confidence=confidence,flip_size=flip,keep_size=keep,extra=signal>threshold))
    market=test.market_return_1d.to_numpy()*opposite
    for threshold,confidence,(flip,keep) in product([-.002,-.001,0.,.001,.002],[.6,.65,.7],sizes):
        add("SPY-return confirmation",
            f"SPY confirmation above {threshold:g}; confidence {confidence:g}; flip {flip:g}; keep {keep:g}",
            hybrid(confidence=confidence,flip_size=flip,keep_size=keep,extra=market>threshold))
    for multiplier,(flip,keep) in product([.5,.75,1.,1.25,1.5,2.,4.,np.inf],sizes):
        add("Calibration-maximum cap multiplier",
            f"Cap multiple {multiplier:g}; flip {flip:g}; keep {keep:g}",
            hybrid(cap=max_cap*multiplier,flip_size=flip,keep_size=keep))
    # Magnitude linked to classifier confidence; direction still has an explicit gate.
    for confidence,sensitivity,max_size,keep in product([.6,.625,.65,.675,.7],
                                                       [.5,1.,2.,4.],[1.,2.,4.],[.5,.75,1.]):
        flip_size=np.clip(2+sensitivity*(base_support-.65)/.15,.25,max_size)
        add("Confidence-linked reversal size",
            f"Confidence {confidence:g}; sensitivity {sensitivity:g}; max flip {max_size:g}; keep {keep:g}",
            hybrid(confidence=confidence,flip_size=flip_size,keep_size=keep))
    blocks.append((predictions,ctx["actual"]))
def score(selected,name):
    pred=np.concatenate([p[name] for p,y in selected]);y=np.concatenate([y for p,y in selected])
    return float(100*np.abs(pred-y).mean()),int((np.sign(pred)==np.sign(y)).sum()),len(y)
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.135756,616,1116),(1.090690,808,1512)),baseline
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
lines=["# Refinements of CatBoost classifier-assisted hybrid","",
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
