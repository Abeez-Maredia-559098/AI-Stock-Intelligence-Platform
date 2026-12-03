"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_affine_followup_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: 0.10 raw + recalibrated bias"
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
    cal=pd.Timestamp(meta["calibration_start"])
    # Use the project's horizon column, not inferred date offsets.
    from sp500_ml.horizons import target_date_column
    fit=rows[(rows.index<cal)&(rows[target_date_column("open_to_close")]<cal)]
    market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median())
    vh=validation.market_volatility_20d.to_numpy()>market_cut
    th=test.market_volatility_20d.to_numpy()>market_cut
    base_intercept=intercept(vy-.1*v,vd)
    reference=.1*t+base_intercept
    val_reference=.1*v+base_intercept
    predictions={baseline_name:reference,"Zero return":np.zeros(len(t))}
    def add(family,name,prediction):
        prediction=np.asarray(prediction,dtype=float)
        assert prediction.shape==reference.shape and np.isfinite(prediction).all(),name
        predictions[name]=prediction;families[name]=family
    slopes=[.025,.05,.075,.10,.125,.15,.20]
    for slope in [.01,.025,.05,.075,.09,.11,.125,.15,.2,.25]:
        add("Global slope",f"Global raw slope {slope:g}",slope*t+intercept(vy-slope*v,vd))
    for size in [.25,.5,.75,.9,1.1,1.25]:
        add("Post-calibration size",f"Post-calibration size {size:g}",size*reference)
    for offset,size in product([-.0002,-.0001,-.00005,-.000025,.000025,.00005,.0001,.0002],[.25,.5,.75,1.,1.25]):
        add("Small offset and size",f"Offset {offset:+g}; size {size:g}",size*(reference+offset))
    for slope in slopes:
        errors=vy-slope*v
        global_bias=intercept(errors,vd)
        stock_bias=pd.Series(errors).groupby(vs).median().to_dict()
        regime={}
        stock_regime={}
        for flag in [False,True]:
            daily=daily_median(errors[vh==flag],vd[vh==flag])
            regime[flag]=float(daily.median()) if len(daily)>=5 else global_bias
            for symbol in set(vs):
                own=errors[(vs==symbol)&(vh==flag)]
                stock_regime[(symbol,flag)]=float(np.median(own)) if len(own)>=10 else regime[flag]
        sb=np.array([stock_bias[s] for s in ts])
        rb=np.array([regime[h] for h in th])
        srb=np.array([stock_regime[(s,h)] for s,h in zip(ts,th)])
        mean=float(pd.Series(errors,index=vd).groupby(level=0).mean().mean())
        daily=daily_median(errors,vd)
        for share in [.1,.25,.5,.75,1.]:
            for family,local in [("Stock bias",sb),("SPY-regime bias",rb),("Stock/SPY-regime bias",srb)]:
                add(family,f"{family} share {share:g}; slope {slope:g}",
                    slope*t+(1-share)*global_bias+share*local)
            add("Mean/median blend",f"Mean bias share {share:g}; slope {slope:g}",
                slope*t+(1-share)*global_bias+share*mean)
            for n in [5,10,20,40]:
                recent=float(daily.tail(n).median())
                add("Recent bias",f"Recent {n}d bias share {share:g}; slope {slope:g}",
                    slope*t+(1-share)*global_bias+share*recent)
            for half in [5,10,20,40,80]:
                weights=np.exp2(-np.arange(len(daily)-1,-1,-1)/half)
                recent=weighted_median(daily.to_numpy(),weights)
                add("Weighted recent bias",f"Bias half-life {half:g}; share {share:g}; slope {slope:g}",
                    slope*t+(1-share)*global_bias+share*recent)
    for calm,hot in product([.025,.05,.075,.1,.125,.15,.2],repeat=2):
        val_slope=np.where(vh,hot,calm);test_slope=np.where(th,hot,calm)
        add("Regime-specific slopes",f"Raw slope calm/hot {calm:g}/{hot:g}",
            test_slope*t+intercept(vy-val_slope*v,vd))
    vg=np.empty(len(v),int);tg=np.empty(len(t),int)
    for symbol in set(vs):
        bounds=np.quantile(fit.loc[fit.symbol==symbol,"volatility_5d"].dropna().clip(lower=.002),[1/3,2/3])
        vg[vs==symbol]=np.searchsorted(bounds,validation.volatility_5d.to_numpy()[vs==symbol].clip(.002))
        tg[ts==symbol]=np.searchsorted(bounds,test.volatility_5d.to_numpy()[ts==symbol].clip(.002))
    for low,mid,high in product([.025,.05,.1,.15,.2],repeat=3):
        val_slope=np.choose(vg,[low,mid,high]);test_slope=np.choose(tg,[low,mid,high])
        add("Volatility-specific slopes",f"Raw slope low/mid/high {low:g}/{mid:g}/{high:g}",
            test_slope*t+intercept(vy-val_slope*v,vd))
    for signal,prob in ctx["signals"].items():
        support=np.where(reference<0,prob,1-prob)
        for confidence,flip_size,keep_size in product([.50,.525,.55,.575,.6,.65,.7,.75,.8,.9],[.25,.5,.75,1.,1.5,2.],[.5,.75,1.]):
            flip=(reference!=0)&(support>=confidence)
            add("Direction plus separate sizes",
                f"{signal}; confidence {confidence:g}; flip size {flip_size:g}; keep size {keep_size:g}",
                np.where(flip,-flip_size*reference,keep_size*reference))
        for confidence,quantile,flip_size in product([.55,.6,.65,.7,.75],[.25,.5,.75],[.5,1.,1.5]):
            cap=float(np.quantile(np.abs(val_reference),quantile))
            flip=(reference!=0)&(support>=confidence)&(np.abs(reference)<=cap)
            add("Small-forecast direction",
                f"{signal}; confidence {confidence:g}; size cap quantile {quantile:g}; flip size {flip_size:g}",
                np.where(flip,-flip_size*reference,reference))
    # Selection rule itself uses calibration data only.
    trial=[]
    for slope in [.01,.025,.05,.075,.1,.125,.15,.2,.25]:
        offset=intercept(vy-slope*v,vd)
        pv=slope*v+offset
        if np.abs(pv-vy).mean()<=np.abs(val_reference-vy).mean():
            trial.append((int((np.sign(pv)==np.sign(vy)).sum()),float(np.abs(pv-vy).mean()),slope,offset))
    if trial:
        _,_,slope,offset=min(trial,key=lambda x:(-x[0],x[1]))
        add("Calibration-selected slope","Calibration-selected slope, direction first under MAE cap",slope*t+offset)
    blocks.append((predictions,ctx["actual"]))
def score(selected,name):
    pred=np.concatenate([p[name] for p,y in selected]);y=np.concatenate([y for p,y in selected])
    return float(100*np.abs(pred-y).mean()),int((np.sign(pred)==np.sign(y)).sum()),len(y)
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.137441,605,1116),(1.092923,777,1512)),baseline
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
lines=["# Refinements of 0.10 raw CatBoost + recalibrated bias","",
"Uses the previous experiment's frozen forecast/data snapshot, SHA256 "+audit["snapshot_sha256"]+". Baseline reproduced exactly. Earlier 2024-11-06–2025-08-08 (1116 forecasts); later 2025-11-05–2026-11-05 (1512 forecasts). Same original six stocks and next-session open-to-close target. No new data downloads, model refits, or live-model changes.",
"","All corrections, thresholds and group boundaries use pre-evaluation training/calibration rows. Fixed alternatives are selected on reused evaluation dates and are exploratory, not fresh validation. Strict qualifiers must increase correct directions and lower MAE in EACH period; rank qualifiers by total correct calls, then pooled MAE.",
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
