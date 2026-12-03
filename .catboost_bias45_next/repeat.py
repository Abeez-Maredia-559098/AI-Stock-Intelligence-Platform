"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_bias45_repeat_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: global/stock bias 45/55, flip 6x, CB 0.925, keep 1"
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
    reference=.1*t+.45*global_bias+.55*stock_t
    val_reference=.1*v+.45*global_bias+.55*stock_v




    from itertools import combinations
    from functools import lru_cache
    cb=ctx["signals"]["CatBoost direction"];logistic=ctx["signals"]["Pooled logistic C=1"]
    base_prob=.925*cb+(1-.925)*logistic
    vg=np.empty(len(v),int);group=np.empty(len(t),int)
    for symbol in set(vs):
        bounds=np.quantile(fit.loc[fit.symbol==symbol,"volatility_5d"].dropna().clip(lower=.002),[1/3,2/3])
        vg[vs==symbol]=np.searchsorted(bounds,validation.volatility_5d.to_numpy()[vs==symbol].clip(.002))
        group[ts==symbol]=np.searchsorted(bounds,test.volatility_5d.to_numpy()[ts==symbol].clip(.002))
    market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median())
    hot=test.market_volatility_20d.to_numpy()>market_cut
    vh=validation.market_volatility_20d.to_numpy()>market_cut
    vh=validation.market_volatility_20d.to_numpy()>market_cut
    def threshold_without_volume(r):
        cuts=np.choose(group,[.625,.625,.575])-.025*(hot&(group!=0))
        return cuts-.025*((group==2)&(~hot)&(r>0))-.05*((group==2)&hot&(r<0))

    @lru_cache(None)
    def volume_flags(quantile):
        test_high=np.empty(len(t),bool);val_high=np.empty(len(v),bool)
        for symbol in set(vs):
            cutoff=float(fit.loc[fit.symbol==symbol,"volume_ratio_20d"].dropna().quantile(quantile))
            test_high[ts==symbol]=test.volume_ratio_20d.to_numpy()[ts==symbol]>cutoff
            val_high[vs==symbol]=validation.volume_ratio_20d.to_numpy()[vs==symbol]>cutoff
        return test_high,val_high
    baseline_volume=volume_flags(.75)[0]
    high_hot=(group==2)&hot
    def threshold_for(r):
        return (threshold_without_volume(r)+.025*(high_hot&baseline_volume)
                -.01*((group==0)&(~hot)&(r>0))
                +.01*((group==1)&(~hot)&(r<0))
                -.01*((group==2)&hot&(r<0))
                -.025*(high_hot&(r<0)&(test.market_return_20d.to_numpy()<=-.005)))
    base_threshold=threshold_for(reference)
    max_cap=float(np.max(np.abs(val_reference)))
    opposite=-np.sign(reference)
    def hybrid(prob=base_prob,threshold=None,flip_size=6.,keep_size=1.,cap=max_cap,r=reference,extra=True):
        if threshold is None:threshold=threshold_for(r)
        support=np.where(r<0,prob,1-prob)
        flip=(r!=0)&(support>=threshold)&(np.abs(r)<=cap)&extra
        return np.where(flip,-flip_size*r,keep_size*r)
    actual=ctx["actual"]
    def metrics(prediction):
        return float(np.abs(prediction-actual).sum()),int((np.sign(prediction)==np.sign(actual)).sum()),len(actual)
    predictions={baseline_name:metrics(hybrid()),"Zero return":metrics(np.zeros(len(t)))}
    def add(family,name,forecast):
        forecast=np.asarray(forecast,dtype=float)
        assert forecast.shape==reference.shape and np.isfinite(forecast).all(),name
        assert name not in predictions,name
        predictions[name]=metrics(forecast);families[name]=family

    def weighted_quantile(x,w,q):
        order=np.argsort(x);j=np.searchsorted(np.cumsum(w[order]),q*w.sum())
        return float(x[order[min(j,len(x)-1)]])
    # Change intercept estimators without fitting on evaluation outcomes.
    for q,global_q,half,mix,share,flip,keep in product([.4,.45,.475,.5,.525,.55,.6],
        [.45,.5,.55],[20.,40.,80.],[.5,.75,1.],[.35,.45,.55],[5.,6.,7.],[.9375,1.,1.0625]):
        w=np.array([2**(-ages[pd.Timestamp(day)]/half) for day in vd])
        sm={symbol:float(np.quantile(errors[vs==symbol],q)) for symbol in set(vs)}
        wm={symbol:weighted_quantile(errors[vs==symbol],w[vs==symbol],q) for symbol in set(vs)}
        gb=float(np.quantile(daily.to_numpy(),global_q))
        def bias(symbols):return share*gb+(1-share)*np.array([(1-mix)*sm[x]+mix*wm[x] for x in symbols])
        r=.1*t+bias(ts);rv=.1*v+bias(vs)
        add("Robust residual quantile calibration",
            f"Residual q {q:g}; global q {global_q:g}; half {half:g}; mix {mix:g}; global share {share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for trim,mix,share,flip,keep in product([0.,.05,.1,.2,.3],[.25,.5,.75,1.],[.35,.45,.55],[5.,6.,7.],[.9375,1.,1.0625]):
        def trimmed(x):
            lo,hi=np.quantile(x,[trim,1-trim]);return float(np.mean(np.clip(x,lo,hi)))
        wm={symbol:trimmed(errors[vs==symbol]) for symbol in set(vs)}
        gb=trimmed(daily.to_numpy())
        def bias(symbols):return share*((1-mix)*global_bias+mix*gb)+(1-share)*np.array([.25*ordinary[x]+.75*((1-mix)*weighted[x]+mix*wm[x]) for x in symbols])
        r=.1*t+bias(ts);rv=.1*v+bias(vs)
        add("Winsorized mean and median calibration blend",
            f"Trim {trim:g}; estimator mix {mix:g}; global share {share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    # Absolute return offset per volatility regime, learned-policy grid only.
    for low,mid,high,flip,keep in product([-.0001,0.,.0001],[-.0001,0.,.0001],[-.0001,0.,.0001],
                                        [4.,5.,6.,7.,8.],[.875,.9375,1.,1.0625]):
        r=reference+np.choose(group,[low,mid,high]);rv=val_reference+np.choose(vg,[low,mid,high])
        add("Volatility-cell additive calibration offsets",
            f"Offsets low/mid/high {low:g}/{mid:g}/{high:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for calm,volatile,flip,keep in product([-.0001,-.00005,0.,.00005,.0001],[-.0001,-.00005,0.,.00005,.0001],
                                          [4.,5.,6.,7.,8.],[.875,.9375,1.,1.0625]):
        r=reference+np.where(hot,volatile,calm);rv=val_reference+np.where(vh,volatile,calm)
        add("SPY-regime additive calibration offsets",
            f"Offsets calm/hot {calm:g}/{volatile:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    blocks.append(predictions)
def score(selected,name):
    n=sum(b[name][2] for b in selected)
    return 100*sum(b[name][0] for b in selected)/n,sum(b[name][1] for b in selected),n
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.130359,639,1116),(1.086549,833,1512)),baseline
expected=json.loads((ROOT/"experiments/catboost_up6_next_2026_11_20/results.json").read_text(encoding="utf-8"))["best"][1]
assert all(abs(m-em)<1e-12 and (n,k)==(en,ek) for (m,n,k),(em,en,ek) in zip(baseline,expected))
names=list(blocks[-1])
assert all(set(b)==set(names) for b in blocks)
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
lines=["# Distinct repeat: robust residual calibration and additive corrections","",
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
