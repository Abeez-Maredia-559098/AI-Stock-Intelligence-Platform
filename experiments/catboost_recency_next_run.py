"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_recency_next_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: 40-session stock weighting, 75% blend, 10% raw"
families={}
blocks=[]

def daily_median(values,dates):
    return pd.Series(values,index=dates).groupby(level=0).median()
def intercept(values,dates):
    return float(daily_median(values,dates).median())
def weighted_median(values,weights):
    order=np.argsort(values)
    return float(values[order][np.searchsorted(np.cumsum(weights[order]),weights.sum()/2)])



from functools import lru_cache
for ctx,meta in zip(contexts,metadata):
    v,t=ctx["val_raw"],ctx["raw"]
    vy=ctx["val_y"];vd=ctx["val_dates"];vs=ctx["val_symbols"];ts=ctx["test_symbols"]
    validation=indexed.loc[list(zip(pd.to_datetime(vd),vs))]
    test=indexed.loc[list(zip(pd.to_datetime(ctx["test_dates"]),ts))]
    cal=pd.Timestamp(meta["calibration_start"])
    from sp500_ml.horizons import target_date_column
    fit=rows[(rows.index<cal)&(rows[target_date_column("open_to_close")]<cal)]
    stock_symbols=sorted(set(vs))
    @lru_cache(None)
    def components(slope):
        e=vy-slope*v
        d=daily_median(e,vd)
        g=float(d.median())
        stocks=pd.Series(e).groupby(vs).median().to_dict()
        return e,d,g,stocks,np.array([stocks[s] for s in ts]),np.array([stocks[s] for s in vs])
    @lru_cache(None)
    def age_weights(half):
        days=daily_median(vy,vd).index
        ages={pd.Timestamp(day):len(days)-1-i for i,day in enumerate(days)}
        age=np.array([ages[pd.Timestamp(day)] for day in vd])
        return np.exp2(-age/half)
    def stock_estimate(e,weights,q=.5,mean_share=0.):
        result={}
        for s in stock_symbols:
            mask=vs==s;values=e[mask];w=weights[mask]
            order=np.argsort(values)
            quant=float(values[order][np.searchsorted(np.cumsum(w[order]),q*w.sum())])
            result[s]=(1-mean_share)*quant+mean_share*float(np.dot(values,w)/w.sum())
        return np.array([result[s] for s in ts]),np.array([result[s] for s in vs])
    @lru_cache(None)
    def weighted_stocks(slope,half):
        return stock_estimate(components(slope)[0],age_weights(half))
    e,d,g,stocks,ordinary,ordinary_v=components(.1)
    weighted,weighted_v=weighted_stocks(.1,40.)
    reference=.1*t+.5*g+.5*(.25*ordinary+.75*weighted)
    val_reference=.1*v+.5*g+.5*(.25*ordinary_v+.75*weighted_v)
    predictions={baseline_name:reference,"Zero return":np.zeros(len(t))}
    def add(family,name,prediction):
        prediction=np.asarray(prediction,dtype=float)
        assert prediction.shape==reference.shape and np.isfinite(prediction).all(),name
        assert name not in predictions,name
        predictions[name]=prediction;families[name]=family
    slopes=[.06,.075,.085,.09,.095,.1,.105,.11,.115,.125,.14]
    for slope,half,mix,global_share in product(slopes,[15.,20.,25.,30.,35.,40.,45.,50.,60.,80.],
                                             [.5,.6,.65,.7,.75,.8,.85,.9,1.],[.35,.425,.5,.575,.65]):
        if (slope,half,mix,global_share)==(.1,40.,.75,.5):continue
        er,day,global_bias,stock,st,sv=components(slope)
        w,wv=weighted_stocks(slope,half)
        add("Joint slope/half-life/bias blends",
            f"Slope {slope:g}; half {half:g}; weighted share {mix:g}; global share {global_share:g}",
            slope*t+global_share*global_bias+(1-global_share)*((1-mix)*st+mix*w))
    for slope,(short,long),blend,mix in product([.075,.1,.125],
        [(15.,60.),(20.,80.),(20.,40.),(40.,80.),(10.,120.),(30.,60.)],[.25,.5,.75],[.5,.75,1.]):
        er,day,gb,stock,st,sv=components(slope)
        w1,_=weighted_stocks(slope,short);w2,_=weighted_stocks(slope,long)
        w=blend*w1+(1-blend)*w2
        add("Two-half-life stock blend",
            f"Halves {short:g}/{long:g}; fast share {blend:g}; weighted share {mix:g}; slope {slope:g}",
            slope*t+.5*gb+.5*((1-mix)*st+mix*w))
    for slope in [.075,.1,.125]:
        er,day,gb,stock,st,sv=components(slope)
        days=day.index
        ages={pd.Timestamp(date):len(days)-1-i for i,date in enumerate(days)}
        age=np.array([ages[pd.Timestamp(date)] for date in vd])
        for curve,scale,mix in product(["linear","squared-linear","inverse-age","Gaussian"],
                                       [10.,20.,40.,80.],[.5,.75,1.]):
            if curve=="linear":weights=np.maximum(1-age/scale,.01)
            elif curve=="squared-linear":weights=np.maximum(1-age/scale,.01)**2
            elif curve=="inverse-age":weights=1/(1+age/scale)
            else:weights=np.exp(-.5*(age/scale)**2)
            w,_=stock_estimate(er,weights)
            add("Alternative recency curves",f"{curve}; scale {scale:g}; mix {mix:g}; slope {slope:g}",
                slope*t+.5*gb+.5*((1-mix)*st+mix*w))
        for window,mix in product([20,30,40,50],[.5,.75,1.]):
            weights=age_weights(40.)*(age<window)
            # Very small positive tail avoids zero-total edge cases without assigning
            # meaningful weight to excluded old observations.
            w,_=stock_estimate(er,np.maximum(weights,1e-15))
            add("Truncated recency window",f"Window {window} sessions; mix {mix:g}; slope {slope:g}",
                slope*t+.5*gb+.5*((1-mix)*st+mix*w))
        for floor,mix in product([.25,.5,.75,1.],[.5,.75,1.]):
            w,_=stock_estimate(er,np.maximum(age_weights(40.),floor))
            add("Old-observation weight floor",f"Weight floor {floor:g}; mix {mix:g}; slope {slope:g}",
                slope*t+.5*gb+.5*((1-mix)*st+mix*w))
        for mean_share,mix in product([0.,.1,.25,.5,.75,1.],[.5,.75,1.]):
            w,_=stock_estimate(er,age_weights(40.),mean_share=mean_share)
            add("Weighted mean/median stock blend",
                f"Mean share {mean_share:g}; weighted mix {mix:g}; slope {slope:g}",
                slope*t+.5*gb+.5*((1-mix)*st+mix*w))
        for q,mix in product([.35,.4,.45,.475,.49,.51,.525,.55,.6,.65],[.5,.75,1.]):
            w,_=stock_estimate(er,age_weights(40.),q=q)
            add("Weighted stock residual quantile",f"Stock quantile {q:g}; mix {mix:g}; slope {slope:g}",
                slope*t+.5*gb+.5*((1-mix)*st+mix*w))
        w,_=weighted_stocks(slope,40.)
        for q,global_share in product([.4,.45,.475,.49,.51,.525,.55,.6],[.35,.425,.5,.575,.65]):
            gq=float(day.quantile(q))
            add("Global residual quantile",f"Global quantile {q:g}; global share {global_share:g}; slope {slope:g}",
                slope*t+global_share*gq+(1-global_share)*(.25*st+.75*w))
        for half,share in product([10.,20.,40.,80.],[.1,.25,.5,.75,1.]):
            wg=weighted_median(day.to_numpy(),np.exp2(-np.arange(len(day)-1,-1,-1)/half))
            add("Recency-weighted global correction",f"Global half {half:g}; share {share:g}; slope {slope:g}",
                slope*t+.5*((1-share)*gb+share*wg)+.5*(.25*st+.75*w))
        centred=er-pd.Series(vd).map(day).to_numpy()
        centred_w,_=stock_estimate(centred,age_weights(40.))
        for share in [.25,.5,.75,1.]:
            add("Daily-centred weighted stock bias",f"Centred share {share:g}; slope {slope:g}",
                slope*t+.5*gb+.5*(.25*st+.75*((1-share)*w+share*(gb+centred_w))))
        pool_mad=max(float(np.median(np.abs(er-np.median(er)))),1e-8)
        local_mad={s:float(np.median(np.abs(er[vs==s]-np.median(er[vs==s])))) for s in stock_symbols}
        for strength in [.1,.25,.5,1.,2.]:
            mix=np.array([.75/(1+strength*local_mad[s]/pool_mad) for s in ts])
            add("Uncertainty-aware recency blend",f"MAD shrink {strength:g}; slope {slope:g}",
                slope*t+.5*gb+.5*((1-mix)*st+mix*w))
        for cap in [.01,.025,.05,.1,.25,.5]:
            bound=np.array([cap*local_mad[s] for s in ts])
            bias=.25*st+.75*w
            capped=gb+np.clip(bias-gb,-bound,bound)
            add("Robust bias-deviation cap",f"MAD cap {cap:g}; slope {slope:g}",
                slope*t+.5*gb+.5*capped)
    # Match known signal-session conditions while retaining recency weights.
    vg=np.empty(len(v),int);tg=np.empty(len(t),int)
    for s in stock_symbols:
        bounds=np.quantile(fit.loc[fit.symbol==s,"volatility_5d"].dropna().clip(lower=.002),[1/3,2/3])
        vg[vs==s]=np.searchsorted(bounds,validation.volatility_5d.to_numpy()[vs==s].clip(.002))
        tg[ts==s]=np.searchsorted(bounds,test.volatility_5d.to_numpy()[ts==s].clip(.002))
    market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median())
    conditions=[
        ("stock volatility",vg,tg),
        ("SPY regime",(validation.market_volatility_20d.to_numpy()>market_cut).astype(int),
         (test.market_volatility_20d.to_numpy()>market_cut).astype(int)),
        ("weekday",pd.to_datetime(vd).dayofweek,pd.to_datetime(ctx["test_dates"]).dayofweek)]
    for slope in [.075,.1,.125]:
        er,day,gb,stock,st,sv=components(slope)
        original,_=weighted_stocks(slope,40.)
        for condition,valid_groups,test_groups in conditions:
            for boost,share in product([1.25,1.5,2.,3.,5.],[.25,.5,.75,1.]):
                expert={}
                for s in stock_symbols:
                    mask=vs==s
                    for group in set(test_groups[ts==s]):
                        weights=age_weights(40.)[mask]*np.where(valid_groups[mask]==group,boost,1.)
                        expert[(s,group)]=weighted_median(er[mask],weights)
                matched=np.array([expert[(s,group)] for s,group in zip(ts,test_groups)])
                mixed=(1-share)*original+share*matched
                add("Condition-matched recency: "+condition,
                    f"{condition} boost {boost:g}; expert share {share:g}; slope {slope:g}",
                    slope*t+.5*gb+.5*(.25*st+.75*mixed))
    for signal,prob in ctx["signals"].items():
        support=np.where(reference<0,prob,1-prob)
        for confidence,flip_size,keep_size,quantile in product(
            [.55,.6,.65,.7,.75,.8,.9],[.25,.5,.75,1.,1.5,2.],[.75,1.,1.25],[.25,.5,.75,1.]):
            cap=float(np.quantile(np.abs(val_reference),quantile))
            flip=(reference!=0)&(support>=confidence)&(np.abs(reference)<=cap)
            add("Classifier reversal with magnitude cap",
                f"{signal}; confidence {confidence:g}; flip {flip_size:g}; keep {keep_size:g}; cap q {quantile:g}",
                np.where(flip,-flip_size*reference,keep_size*reference))
    blocks.append((predictions,ctx["actual"]))
def score(selected,name):
    pred=np.concatenate([p[name] for p,y in selected]);y=np.concatenate([y for p,y in selected])
    return float(100*np.abs(pred-y).mean()),int((np.sign(pred)==np.sign(y)).sum()),len(y)
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.136422,613,1116),(1.091047,807,1512)),baseline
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
lines=["# Refinements of 40-session stock-bias weighting / 75% blend / 10% raw","",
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
