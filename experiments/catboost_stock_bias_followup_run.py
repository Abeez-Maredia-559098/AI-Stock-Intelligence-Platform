"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_stock_bias_followup_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: 0.125 raw + 50/50 global/stock bias"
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
    from sp500_ml.horizons import target_date_column
    fit=rows[(rows.index<cal)&(rows[target_date_column("open_to_close")]<cal)]
    market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median())
    vh=validation.market_volatility_20d.to_numpy()>market_cut
    th=test.market_volatility_20d.to_numpy()>market_cut
    def corrections(slope):
        errors=vy-slope*v
        daily=daily_median(errors,vd)
        global_bias=float(daily.median())
        specific=pd.Series(errors).groupby(vs).median().to_dict()
        sb=np.array([specific[s] for s in ts])
        vb=np.array([specific[s] for s in vs])
        return errors,daily,global_bias,specific,sb,vb
    errors,daily,gb,specific,sb,vb=corrections(.125)
    reference=.125*t+.5*gb+.5*sb
    val_reference=.125*v+.5*gb+.5*vb
    predictions={baseline_name:reference,"Zero return":np.zeros(len(t))}
    def add(family,name,prediction):
        prediction=np.asarray(prediction,dtype=float)
        assert prediction.shape==reference.shape and np.isfinite(prediction).all(),name
        assert name not in predictions,name
        predictions[name]=prediction;families[name]=family
    for slope,share in product([round(.05+.005*i,3) for i in range(41)],
                              [round(.05*i,2) for i in range(21)]):
        if slope==.125 and share==.5:continue
        e,d,g,stock,s,vb1=corrections(slope)
        add("Fine slope/stock-bias blend",f"Slope {slope:g}; stock share {share:g}",
            slope*t+(1-share)*g+share*s)
    for size in [.25,.5,.75,.9,1.1,1.25,1.5]:
        add("Post-calibration size",f"Post-calibration size {size:g}",size*reference)
    for strength,size in product([.5,.75,.9,1.1,1.25,1.5],[.5,.75,1.,1.25]):
        add("Correction strength plus size",f"Bias strength {strength:g}; size {size:g}",
            size*(.125*t+strength*(.5*gb+.5*sb)))
    for gq,sq,share in product([.4,.45,.475,.5,.525,.55,.6],
                              [.4,.45,.475,.5,.525,.55,.6],[.25,.5,.75]):
        if (gq,sq,share)==(.5,.5,.5):continue
        g=float(daily.quantile(gq))
        qs=pd.Series(errors).groupby(vs).quantile(sq).to_dict()
        local=np.array([qs[s] for s in ts])
        add("Global/stock residual quantiles",f"Global q {gq:g}; stock q {sq:g}; share {share:g}",
            .125*t+(1-share)*g+share*local)
    for slope in [.075,.1,.125,.15,.175]:
        e,d,g,stock,s,vb1=corrections(slope)
        centred=e-pd.Series(vd).map(d).to_numpy()
        centred_stock=pd.Series(centred).groupby(vs).median().to_dict()
        cs=np.array([centred_stock[symbol] for symbol in ts])
        for share in [0.,.1,.25,.5,.75,1.]:
            add("Daily-centred stock residuals",f"Centred stock residual share {share:g}; slope {slope:g}",
                slope*t+g+share*cs)
        gmean=float(pd.Series(e,index=vd).groupby(level=0).mean().mean())
        smeans=pd.Series(e).groupby(vs).mean().to_dict()
        for gw,sw in product([0.,.25,.5,.75,1.],repeat=2):
            if gw==0 and sw==0 and slope==.125:continue
            local=(1-sw)*s+sw*np.array([smeans[symbol] for symbol in ts])
            global_b=(1-gw)*g+gw*gmean
            add("Global/stock mean-median mix",f"Mean blend global {gw:g}, stock {sw:g}; slope {slope:g}",
                slope*t+.5*global_b+.5*local)
        sd=pd.Series(e).groupby(vs).std().to_dict()
        pooled=float(np.std(e))
        for strength in [.1,.25,.5,1.,2.]:
            share=np.array([.5/(1+strength*sd[symbol]/max(pooled,1e-8)) for symbol in ts])
            add("Dispersion-based stock shrinkage",f"Dispersion shrink {strength:g}; slope {slope:g}",
                slope*t+(1-share)*g+share*s)
        for n,share in product([10,20,30,40],[.1,.25,.5,.75,1.]):
            days=set(d.tail(n).index)
            keep=np.array([date in days for date in pd.to_datetime(vd)])
            recent_stock=pd.Series(e[keep]).groupby(vs[keep]).median().to_dict()
            recent_s=np.array([recent_stock.get(symbol,stock[symbol]) for symbol in ts])
            recent_g=float(d.tail(n).median())
            add("Recent stock bias",f"Recent stock {n}d share {share:g}; slope {slope:g}",
                slope*t+.5*g+.5*((1-share)*s+share*recent_s))
            add("Recent global bias",f"Recent global {n}d share {share:g}; slope {slope:g}",
                slope*t+.5*((1-share)*g+share*recent_g)+.5*s)
            add("Recent global and stock bias",f"Recent both {n}d share {share:g}; slope {slope:g}",
                slope*t+.5*((1-share)*g+share*recent_g)+.5*((1-share)*s+share*recent_s))
        for half,share in product([5,10,20,40,80],[.25,.5,.75]):
            weights=np.exp2(-np.arange(len(d)-1,-1,-1)/half)
            wg=weighted_median(d.to_numpy(),weights)
            day_weight=dict(zip(d.index,weights))
            ws={}
            for symbol in set(vs):
                mask=vs==symbol
                w=np.array([day_weight[pd.Timestamp(date)] for date in vd[mask]])
                ws[symbol]=weighted_median(e[mask],w)
            ws_t=np.array([ws[symbol] for symbol in ts])
            add("Recency-weighted stock bias",f"Weighted stock half {half:g}; share {share:g}; slope {slope:g}",
                slope*t+.5*g+.5*((1-share)*s+share*ws_t))
            add("Recency-weighted both biases",f"Weighted both half {half:g}; share {share:g}; slope {slope:g}",
                slope*t+.5*((1-share)*g+share*wg)+.5*((1-share)*s+share*ws_t))
    # Conditional median corrections: all labels precede evaluation.
    for condition,vg,tg in [
        ("Weekday",pd.to_datetime(vd).dayofweek,pd.to_datetime(ctx["test_dates"]).dayofweek),
        ("SPY regime",vh.astype(int),th.astype(int)),
        ("Stock signal-session direction",(validation.intraday_return.to_numpy()>0).astype(int),
         (test.intraday_return.to_numpy()>0).astype(int))]:
        conditional={}
        for symbol in set(vs):
            for group in set(vg):
                own=errors[(vs==symbol)&(vg==group)]
                conditional[(symbol,group)]=float(np.median(own)) if len(own)>=5 else specific[symbol]
        selected=np.array([conditional.get((symbol,group),specific[symbol]) for symbol,group in zip(ts,tg)])
        for share in [.1,.25,.5,.75,1.]:
            add("Conditional stock bias: "+condition,f"{condition} bias share {share:g}",
                .125*t+.5*gb+.5*((1-share)*sb+share*selected))
    for signal,prob in ctx["signals"].items():
        support=np.where(reference<0,prob,1-prob)
        for confidence,flip_size,keep_size in product([.5,.525,.55,.575,.6,.65,.7,.75,.8,.9],
                                                     [.25,.5,.75,1.,1.5,2.],[.5,.75,1.,1.25]):
            flip=(reference!=0)&(support>=confidence)
            add("Classifier direction and sizes",
                f"{signal}; confidence {confidence:g}; flipped {flip_size:g}; kept {keep_size:g}",
                np.where(flip,-flip_size*reference,keep_size*reference))
        magnitude=float(np.median(np.abs(vy)))
        for strength,size in product([.01,.025,.05,.1,.25,.5],[.5,.75,1.]):
            add("Classifier probability tilt",f"{signal}; probability tilt {strength:g}; size {size:g}",
                size*(reference+strength*(2*prob-1)*magnitude))
    # Calibrate the scalar slope and stock share on pre-evaluation data only.
    candidates=[]
    val_mae=float(np.abs(val_reference-vy).mean())
    for slope,share in product([.05,.075,.1,.125,.15,.175,.2],[.1,.25,.5,.75,1.]):
        e,d,g,stock,s,vb1=corrections(slope)
        pv=slope*v+(1-share)*g+share*vb1
        candidates.append((int((np.sign(pv)==np.sign(vy)).sum()),float(np.abs(pv-vy).mean()),
                           slope,share,slope*t+(1-share)*g+share*s))
    for policy in ["mae","direction","direction under MAE cap"]:
        eligible=[x for x in candidates if policy!="direction under MAE cap" or x[1]<=val_mae]
        # Baseline is one of the grid configurations and always meets its own cap.
        selected=min(eligible,key=(lambda x:(x[1],-x[0])) if policy=="mae" else (lambda x:(-x[0],x[1])))
        add("Calibration-selected parameters","Calibration-selected "+policy,selected[-1])
    blocks.append((predictions,ctx["actual"]))
def score(selected,name):
    pred=np.concatenate([p[name] for p,y in selected]);y=np.concatenate([y for p,y in selected])
    return float(100*np.abs(pred-y).mean()),int((np.sign(pred)==np.sign(y)).sum()),len(y)
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.136771,608,1116),(1.092376,788,1512)),baseline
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
lines=["# Refinements of 12.5% raw CatBoost + 50/50 stock/global bias","",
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
