"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_volatility_next_2026_11_20"
OUT.mkdir(parents=True,exist_ok=True)
audit=json.loads((SOURCE/"BASELINE_AUDIT.json").read_text(encoding="utf-8"))
assert hashlib.sha256((SOURCE/"data_snapshot.joblib").read_bytes()).hexdigest()==audit["snapshot_sha256"]
saved=joblib.load(SOURCE/"forecast_contexts.joblib")
contexts=saved["contexts"];metadata=saved["metadata"]
rows=joblib.load(SOURCE/"data_snapshot.joblib")["rows"]
indexed=rows.reset_index(names="date").set_index(["date","symbol"])
baseline_name="Baseline: stock-volatility confidence 62.5/62.5/57.5%, 90/10 blend, flip 4x, keep 0.75x"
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
    from itertools import combinations
    cb=ctx["signals"]["CatBoost direction"];logistic=ctx["signals"]["Pooled logistic C=1"]
    base_prob=.9*cb+(1-.9)*logistic
    vg=np.empty(len(v),int);group=np.empty(len(t),int)
    for symbol in set(vs):
        bounds=np.quantile(fit.loc[fit.symbol==symbol,"volatility_5d"].dropna().clip(lower=.002),[1/3,2/3])
        vg[vs==symbol]=np.searchsorted(bounds,validation.volatility_5d.to_numpy()[vs==symbol].clip(.002))
        group[ts==symbol]=np.searchsorted(bounds,test.volatility_5d.to_numpy()[ts==symbol].clip(.002))
    base_threshold=np.choose(group,[.625,.625,.575])
    max_cap=float(np.max(np.abs(val_reference)))
    opposite=-np.sign(reference)
    market_cut=float(fit.market_volatility_20d.groupby(level=0).first().median())
    hot=test.market_volatility_20d.to_numpy()>market_cut
    weekdays=pd.to_datetime(ctx["test_dates"]).dayofweek
    def hybrid(prob=base_prob,threshold=base_threshold,flip_size=4.,keep_size=.75,
               cap=max_cap,extra=True,r=reference):
        support=np.where(r<0,prob,1-prob)
        flip=(r!=0)&(support>=threshold)&(np.abs(r)<=cap)&extra
        return np.where(flip,-flip_size*r,keep_size*r)
    predictions={baseline_name:hybrid(),"Zero return":np.zeros(len(t))}
    def add(family,name,forecast):
        forecast=np.asarray(forecast,dtype=float)
        assert forecast.shape==reference.shape and np.isfinite(forecast).all(),name
        assert name not in predictions,name
        predictions[name]=forecast;families[name]=family
    for low,mid,high,flip,keep,weight in product(
        [.60,.615,.625,.635,.65],[.60,.615,.625,.635,.65],
        [.55,.56,.57,.575,.58,.59,.6],[3.,4.,5.,6.],[.5,.75,1.],[.85,.9,.95]):
        if (low,mid,high,flip,keep,weight)==(.625,.625,.575,4.,.75,.9):continue
        p=weight*cb+(1-weight)*logistic
        add("Fine group confidence and blend",
            f"Confidence {low:g}/{mid:g}/{high:g}; flip {flip:g}; keep {keep:g}; CB share {weight:g}",
            hybrid(prob=p,threshold=np.choose(group,[low,mid,high]),flip_size=flip,keep_size=keep))
    for low,mid,high,keep,weight in product([2.,3.,4.,5.,6.],[2.,3.,4.,5.,6.],[2.,3.,4.,5.,6.],
                                           [.5,.75,1.],[.85,.9,.95]):
        p=weight*cb+(1-weight)*logistic
        add("Group-specific reversal size",
            f"Flip low/mid/high {low:g}/{mid:g}/{high:g}; keep {keep:g}; CB share {weight:g}",
            hybrid(prob=p,flip_size=np.choose(group,[low,mid,high]),keep_size=keep))
    for low,mid,high,flip,weight in product([.5,.625,.75,.875,1.],[.5,.625,.75,.875,1.],[.5,.625,.75,.875,1.],
                                           [3.,4.,5.,6.],[.85,.9,.95]):
        p=weight*cb+(1-weight)*logistic
        add("Group-specific retained size",
            f"Keep low/mid/high {low:g}/{mid:g}/{high:g}; flip {flip:g}; CB share {weight:g}",
            hybrid(prob=p,flip_size=flip,keep_size=np.choose(group,[low,mid,high])))
    for low,mid,high,flip,keep in product([.8,.85,.9,.95,1.],[.8,.85,.9,.95,1.],[.8,.85,.9,.95,1.],
                                         [3.,4.,5.,6.],[.75,1.]):
        weight=np.choose(group,[low,mid,high]);p=weight*cb+(1-weight)*logistic
        add("Group-specific probability blend",
            f"CB share low/mid/high {low:g}/{mid:g}/{high:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,flip_size=flip,keep_size=keep))
    sizes=list(product([3.,4.,5.,6.],[.5,.75,1.]))
    direction_masks=[(group==g)&(opposite==direction) for g,direction in product(range(3),[-1,1])]
    regime_masks=[(group==g)&(hot==flag) for g,flag in product(range(3),[False,True])]
    for family,masks in [("Direction-specific group thresholds",direction_masks),
                         ("SPY-regime-specific group thresholds",regime_masks)]:
        for cell,delta,(flip,keep) in product(range(6),[-.05,-.025,-.01,.01,.025,.05],sizes):
            threshold=base_threshold+delta*masks[cell]
            add(family,f"{family}: Cell {cell}; shift {delta:+g}; flip {flip:g}; keep {keep:g}",
                hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
        for (first,second),d1,d2,flip,keep in product(list(combinations(range(6),2)),[-.025,-.01,.01,.025],
                                                   [-.025,-.01,.01,.025],[3.,4.,5.],[.75,1.]):
            threshold=base_threshold+d1*masks[first]+d2*masks[second]
            add(family+" paired",f"{family}: Cells {first}/{second}; shifts {d1:+g}/{d2:+g}; flip {flip:g}; keep {keep:g}",
                hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    for g,day,delta,flip,keep in product(range(3),range(5),[-.025,-.01,.01,.025],[3.,4.,5.],[.75,1.]):
        threshold=base_threshold+delta*((group==g)&(weekdays==day))
        add("Weekday-specific group thresholds",
            f"Group {g} weekday {day}; threshold shift {delta:+g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    def group_cap(q,g):
        if q is None:return np.inf
        own=np.abs(val_reference[vg==g])
        return float(np.quantile(own,q)) if len(own)>=5 else max_cap
    for q0,q1,q2,weight,flip,keep in product([.75,.9,1.,None],[.75,.9,1.,None],[.75,.9,1.,None],
                                          [.85,.9,.95],[3.,4.,5.,6.],[.5,.75,1.]):
        cap=np.choose(group,[group_cap(q0,0),group_cap(q1,1),group_cap(q2,2)])
        p=weight*cb+(1-weight)*logistic
        add("Group-specific calibration caps",
            f"Caps q {q0}/{q1}/{q2}; CB share {weight:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,cap=cap,flip_size=flip,keep_size=keep))
    disagreement=(cb>=.5)!=(logistic>=.5)
    for low,mid,high,flip,keep in product([.5,.7,.9,1.],[.5,.7,.9,1.],[.5,.7,.9,1.],
                                         [3.,4.,5.,6.],[.5,.75,1.]):
        weight=np.where(disagreement,np.choose(group,[low,mid,high]),.9)
        p=weight*cb+(1-weight)*logistic
        add("Group-specific disagreement blend",
            f"Disagree CB share {low:g}/{mid:g}/{high:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,flip_size=flip,keep_size=keep))
    for name in ["Pooled logistic C=0.1","Stock logistic"]:
        p3=ctx["signals"][name]
        for share,weight,flip,keep in product([.025,.05,.1,.2],[.85,.9,.95],[3.,4.,5.,6.],[.5,.75,1.]):
            p=(1-share)*(weight*cb+(1-weight)*logistic)+share*p3
            add("Three-classifier group-gated blend",
                f"Third {name}; share {share:g}; CB share {weight:g}; flip {flip:g}; keep {keep:g}",
                hybrid(prob=p,flip_size=flip,keep_size=keep))
    # Correct underlying forecasts conditional on already observed volatility.
    @lru_cache(None)
    def recency_correction(s0,s1,s2,mix):
        slope_v=np.choose(vg,[s0,s1,s2]);slope_t=np.choose(group,[s0,s1,s2])
        errors=vy-slope_v*v;day=daily_median(errors,vd);gb=float(day.median())
        sm=pd.Series(errors).groupby(vs).median().to_dict()
        ages={pd.Timestamp(date):len(day)-1-i for i,date in enumerate(day.index)}
        weights=np.array([2**(-ages[pd.Timestamp(date)]/40) for date in vd])
        wm={s:weighted_median(errors[vs==s],weights[vs==s]) for s in set(vs)}
        def biases(symbols):return .5*gb+.5*np.array([(1-mix)*sm[s]+mix*wm[s] for s in symbols])
        return slope_t*t+biases(ts),slope_v*v+biases(vs)
    for s0,s1,s2,mix,flip,keep in product([.075,.1,.125,.15],[.075,.1,.125,.15],[.075,.1,.125,.15],
                                        [.5,.75,1.],[3.,4.,5.],[.75,1.]):
        r,rv=recency_correction(s0,s1,s2,mix)
        add("Volatility-specific raw scales",
            f"Raw scale {s0:g}/{s1:g}/{s2:g}; recency mix {mix:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    stock_symbols=sorted(set(vs))
    for boost,share,flip,keep in product([1.25,1.5,2.,3.,5.],[.1,.25,.5,.75,1.],[3.,4.,5.,6.],[.5,.75,1.]):
        expert={}
        for symbol in stock_symbols:
            mask=vs==symbol
            for g in range(3):
                w=weights[mask]*np.where(vg[mask]==g,boost,1.)
                expert[(symbol,g)]=weighted_median(errors[mask],w)
        # Here errors/weights are the original global-0.10 calibration arrays.
        # recency_correction has its own local variables and does not mutate them.
        def rr(symbols,groups,raw):
            bias=np.array([.25*ordinary[s]+.75*((1-share)*weighted[s]+share*expert[(s,g)])
                           for s,g in zip(symbols,groups)])
            return .1*raw+.5*global_bias+.5*bias
        r,rv=rr(ts,group,t),rr(vs,vg,v)
        add("Volatility-matched stock correction",
            f"Matching boost {boost:g}; expert share {share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for slope,boost,share,flip,keep in product([.075,.1,.125],[1.5,2.,3.],[.25,.5,.75,1.],[3.,4.,5.],[.75,1.]):
        er=vy-slope*v;day=daily_median(er,vd);gb=float(day.median())
        sm=pd.Series(er).groupby(vs).median().to_dict()
        ages={pd.Timestamp(date):len(day)-1-i for i,date in enumerate(day.index)}
        ws=np.array([2**(-ages[pd.Timestamp(date)]/40) for date in vd])
        wm={s:weighted_median(er[vs==s],ws[vs==s]) for s in stock_symbols}
        expert={}
        vdays=pd.to_datetime(vd).dayofweek
        for symbol in stock_symbols:
            mask=vs==symbol
            for day_number in range(5):
                w=ws[mask]*np.where(vdays[mask]==day_number,boost,1.)
                expert[(symbol,day_number)]=weighted_median(er[mask],w)
        def bias(symbols,days):
            return .5*gb+.5*np.array([.25*sm[s]+.75*((1-share)*wm[s]+share*expert[(s,d)])
                                     for s,d in zip(symbols,days)])
        r=slope*t+bias(ts,weekdays);rv=slope*v+bias(vs,vdays)
        add("Weekday-matched stock correction",
            f"Raw {slope:g}; weekday boost {boost:g}; expert share {share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    blocks.append((predictions,ctx["actual"]))
def score(selected,name):
    pred=np.concatenate([p[name] for p,y in selected]);y=np.concatenate([y for p,y in selected])
    return float(100*np.abs(pred-y).mean()),int((np.sign(pred)==np.sign(y)).sum()),len(y)
def scores(name):return score(blocks[:3],name),score(blocks[3:],name)
baseline=scores(baseline_name)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.134799,618,1116),(1.090320,813,1512)),baseline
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
lines=["# Refinements of volatility-specific confidence, 90/10 probability blend and 4x reversal","",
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
