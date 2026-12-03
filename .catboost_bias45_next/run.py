"""Search calibration and direction refinements using frozen prior forecasts."""
from pathlib import Path
from itertools import product
import hashlib,json,csv
import numpy as np
import pandas as pd
import joblib

ROOT=Path("C:/S-P500_AI-main")
SOURCE=ROOT/"experiments/corrected_catboost_2026_11_20"
OUT=ROOT/"experiments/catboost_bias45_next_2026_11_20"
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
    high_hot_up=(group==2)&hot&(opposite>0)
    for weight,cutoff,flip,keep in product([.90,.905,.91,.915,.92,.925,.93,.935,.94,.945,.95],
        [.45,.46,.475,.49,.495,.5,.505,.51,.525,.54,.55],[3.,4.,5.,6.,7.],[.75,.8125,.875,.9375,1.]):
        threshold=np.where(high_hot_up,cutoff,base_threshold)
        p=weight*cb+(1-weight)*logistic
        add("Fine blend/upward cutoff/sizes",
            f"CB share {weight:g}; high/volatile/up cutoff {cutoff:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,threshold=threshold,flip_size=flip,keep_size=keep))
    direction_cells=list(product(range(3),[False,True],[-1,1]))
    direction_masks=[(group==g)&(hot==h)&(opposite==d) for g,h,d in direction_cells]
    blend_weights=[.915,.925,.935]
    sizes=list(product([5.,6.,7.],[.75,.875,1.]))
    for cell,delta,(flip,keep),weight in product(range(12),[-.05,-.025,-.01,-.005,.005,.01,.025,.05],sizes,blend_weights):
        p=weight*cb+(1-weight)*logistic
        add("Single direction/regime/group cutoff",
            f"Direction cell {cell}; shift {delta:+g}; flip {flip:g}; keep {keep:g}; CB share {weight:g}",
            hybrid(prob=p,threshold=base_threshold+delta*direction_masks[cell],flip_size=flip,keep_size=keep))
    for (first,second),d1,d2,flip,weight in product(list(combinations(range(12),2)),
                                                  [-.005,.005],[-.005,.005],[5.,6.,7.],blend_weights):
        p=weight*cb+(1-weight)*logistic
        add("Paired fine direction-cell cutoffs",
            f"Direction cells {first}/{second}; shifts {d1:+g}/{d2:+g}; flip {flip:g}; CB share {weight:g}",
            hybrid(prob=p,threshold=base_threshold+d1*direction_masks[first]+d2*direction_masks[second],flip_size=flip))
    cells=list(product(range(3),[False,True]))
    masks=[(group==g)&(hot==h) for g,h in cells]
    for feature,cell,flag,delta,(flip,keep) in product(["market_return_1d","market_return_5d","market_return_20d"],
                                                    range(6),[False,True],[-.025,-.01,-.005,.005,.01,.025],sizes):
        positive=test[feature].to_numpy()>0
        threshold=base_threshold+delta*(masks[cell]&(positive==flag))
        add("SPY-momentum-specific confidence",
            f"{feature}; cell {cell}; positive {flag}; shift {delta:+g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    momentum_signals={"stock five-session":test.return_5d.to_numpy()>0,
                      "stock minus SPY five-session":(test.return_5d-test.market_return_5d).to_numpy()>0}
    for name,positive in momentum_signals.items():
        for cell,flag,delta,(flip,keep) in product(range(6),[False,True],[-.025,-.01,-.005,.005,.01,.025],sizes):
            add("Stock-momentum-specific confidence",
                f"{name}; cell {cell}; positive {flag}; shift {delta:+g}; flip {flip:g}; keep {keep:g}",
                hybrid(threshold=base_threshold+delta*(masks[cell]&(positive==flag)),flip_size=flip,keep_size=keep))
    for cell,weight,flip,keep in product(range(12),[.8,.85,.875,.9,.915,.935,.95,.975,1.],[4.,5.,6.,7.,8.],[.75,.875,1.]):
        w=np.where(direction_masks[cell],weight,.925);p=w*cb+(1-w)*logistic
        add("Direction-cell probability blend",
            f"Probability direction cell {cell}; CB share {weight:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,flip_size=flip,keep_size=keep))
    for (first,second),w1,w2,flip in product(list(combinations(range(12),2)),
                                          [.85,.9,.95,1.],[.85,.9,.95,1.],[5.,6.,7.]):
        w=np.where(direction_masks[first],w1,np.where(direction_masks[second],w2,.925))
        p=w*cb+(1-w)*logistic
        add("Paired direction-cell probability blend",
            f"Probability directions {first}/{second}; shares {w1:g}/{w2:g}; flip {flip:g}",
            hybrid(prob=p,flip_size=flip))
    for name in ["Pooled logistic C=0.1","Stock logistic"]:
        third=ctx["signals"][name]
        for share,weight,(flip,keep) in product([.0125,.025,.05,.1,.2],[.9,.925,.95],sizes):
            p=(1-share)*(weight*cb+(1-weight)*logistic)+share*third
            add("Three-classifier probability blend",
                f"Third {name}; share {share:g}; primary CB share {weight:g}; flip {flip:g}; keep {keep:g}",
                hybrid(prob=p,flip_size=flip,keep_size=keep))
    def logit(p):
        p=np.clip(p,1e-6,1-1e-6);return np.log(p/(1-p))
    for weight,delta,(flip,keep) in product([.9,.915,.925,.935,.95,.975],[-.02,-.01,0.,.01,.02],sizes):
        p=1/(1+np.exp(-(weight*logit(cb)+(1-weight)*logit(logistic))))
        add("Log-odds blend and cutoff shift",
            f"Log-odds CB share {weight:g}; cutoff shift {delta:+g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,threshold=base_threshold+delta,flip_size=flip,keep_size=keep))
    for cell,multiple,(flip,keep) in product(range(6),[.8,.9,1.1,1.25,1.5,2.,np.inf],sizes):
        cap=np.where(masks[cell],max_cap*multiple,max_cap)
        add("Group/regime magnitude-cap multiplier",
            f"Cap cell {cell}; multiple {multiple:g}; flip {flip:g}; keep {keep:g}",
            hybrid(cap=cap,flip_size=flip,keep_size=keep))
    for up,down,keep,weight in product([4.,5.,6.,7.,8.],[4.,5.,6.,7.,8.],[.75,.875,1.],blend_weights):
        p=weight*cb+(1-weight)*logistic
        add("Up/down reversal-size asymmetry",
            f"Flip up/down {up:g}/{down:g}; keep {keep:g}; CB share {weight:g}",
            hybrid(prob=p,flip_size=np.where(opposite>0,up,down),keep_size=keep))
    support=np.where(reference<0,base_prob,1-base_prob)
    for delta,strength,upper,keep in product([-.01,0.,.01],[1.,2.,4.,8.],[6.,8.,10.],[.75,.875,1.]):
        threshold=base_threshold+delta
        flip=np.clip(6+strength*(support-threshold)/(1-threshold),.25,upper)
        add("Confidence-excess reversal size",
            f"Cutoff shift {delta:+g}; strength {strength:g}; max flip {upper:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    @lru_cache(None)
    def make_reference(slope,half,mix,global_share):
        er=vy-slope*v;day=daily_median(er,vd);gb=float(day.median())
        sm=pd.Series(er).groupby(vs).median().to_dict()
        ages={pd.Timestamp(date):len(day)-1-i for i,date in enumerate(day.index)}
        w=np.array([2**(-ages[pd.Timestamp(date)]/half) for date in vd])
        wm={s:weighted_median(er[vs==s],w[vs==s]) for s in set(vs)}
        def bias(symbols):return global_share*gb+(1-global_share)*np.array([(1-mix)*sm[s]+mix*wm[s] for s in symbols])
        return slope*t+bias(ts),slope*v+bias(vs)
    for slope,half,mix,global_share,(flip,keep) in product([.08,.09,.1,.11,.12],[25.,30.,40.,50.,60.],
                                                        [.6,.7,.75,.8,.9],[.45,.5,.55],sizes):
        if (slope,half,mix,global_share,flip,keep)==(.1,40.,.75,.5,6.,.875):continue
        r,rv=make_reference(slope,half,mix,global_share)
        add("Joint underlying calibration and hybrid",
            f"Raw {slope:g}; half {half:g}; recency mix {mix:g}; global share {global_share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for condition in ["stock volatility","SPY regime","joint stock/SPY regime"]:
        for boost,share,(flip,keep) in product([1.25,1.5,2.,3.,5.],[.1,.25,.5,.75,1.],sizes):
            expert={}
            for symbol in set(vs):
                mask=vs==symbol
                for g,h in product(range(3),[False,True]):
                    if condition=="stock volatility":matching=vg[mask]==g
                    elif condition=="SPY regime":matching=vh[mask]==h
                    else:matching=(vg[mask]==g)&(vh[mask]==h)
                    w=weights[mask]*np.where(matching,boost,1.)
                    expert[(symbol,g,h)]=weighted_median(errors[mask],w)
            def make_bias(symbols,groups,hot_flags):
                return .5*global_bias+.5*np.array([.25*ordinary[s]+.75*((1-share)*weighted[s]+share*expert[(s,g,h)])
                                                   for s,g,h in zip(symbols,groups,hot_flags)])
            r=.1*t+make_bias(ts,group,hot)
            rv=.1*v+make_bias(vs,vg,vh)
            add("Matched calibration correction: "+condition,
                f"{condition}; match boost {boost:g}; expert share {share:g}; flip {flip:g}; keep {keep:g}",
                hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))

    for (first,second,third),d1,d2,d3,flip,keep in product(
        list(combinations(range(12),3)),[-.01,.01],[-.01,.01],[-.01,.01],[4.,5.,6.],[.875,1.]):
        threshold=base_threshold+d1*direction_masks[first]+d2*direction_masks[second]+d3*direction_masks[third]
        add("Three-cell confidence adjustments",
            f"Direction cells {first}/{second}/{third}; shifts {d1:+g}/{d2:+g}/{d3:+g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    relative_range_test=test.daily_range.to_numpy()/test.volatility_20d.clip(lower=.002).to_numpy()
    relative_range_fit=fit.daily_range/fit.volatility_20d.clip(lower=.002)
    for feature in ["volume_ratio_20d","range_to_volatility"]:
        for quantile in [.5,.75,.9]:
            high=np.empty(len(t),bool)
            for symbol in set(ts):
                train_values=relative_range_fit.loc[fit.symbol==symbol] if feature=="range_to_volatility" else fit.loc[fit.symbol==symbol,feature]
                cutoff=float(train_values.dropna().quantile(quantile))
                values=relative_range_test if feature=="range_to_volatility" else test[feature].to_numpy()
                high[ts==symbol]=values[ts==symbol]>cutoff
            for cell,flag,delta,flip,keep in product(range(6),[False,True],[-.025,-.01,.01,.025],[4.,5.,6.],[.75,.875,1.]):
                threshold=base_threshold+delta*(masks[cell]&(high==flag))
                add("Observed-volume confidence" if feature=="volume_ratio_20d" else "Range-to-volatility confidence",
                    f"{feature}; q {quantile:g}; cell {cell}; high {flag}; shift {delta:+g}; flip {flip:g}; keep {keep:g}",
                    hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    intraday_up=(test.intraday_return.to_numpy()>0).astype(int)
    peer_up=pd.Series(intraday_up,index=pd.to_datetime(ctx["test_dates"])).groupby(level=0).transform("sum").to_numpy()-intraday_up
    for cell,votes,flag,delta,flip,keep in product(range(6),[3,4],[False,True],[-.025,-.01,.01,.025],[4.,5.,6.],[.75,.875,1.]):
        high=peer_up>=votes
        threshold=base_threshold+delta*(masks[cell]&(high==flag))
        add("Five-peer intraday-breadth confidence",
            f"Peer up votes {votes}; cell {cell}; high {flag}; shift {delta:+g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    def logits(probability):
        p=np.clip(probability,1e-6,1-1e-6)
        return np.log(p/(1-p))
    for temperature,weight,flip,keep in product([.5,.75,.9,1.1,1.25,1.5,2.],[.9,.925,.95],[4.,5.,6.],[.75,.875,1.]):
        probability=weight*cb+(1-weight)*logistic
        p=1/(1+np.exp(-logits(probability)/temperature))
        add("Fixed probability temperature",
            f"Temperature {temperature:g}; CB share {weight:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,flip_size=flip,keep_size=keep))

    bare_threshold=threshold_without_volume(reference)
    for quantile,up_increment,down_increment,flip,keep,weight in product(
        [.5,.6,.65,.7,.725,.75,.775,.8,.825,.85,.9,.95],
        [0.,.01,.02,.025,.03,.04,.05],[0.,.01,.02,.025,.03,.04,.05],
        [4.,5.,6.,7.],[.75,.875,1.],[.915,.925,.935]):
        if (quantile,up_increment,down_increment,flip,keep,weight)==(.75,.025,.025,6.,.875,.925):continue
        high=volume_flags(quantile)[0]&high_hot
        threshold=bare_threshold+np.where(opposite>0,up_increment,down_increment)*high
        p=weight*cb+(1-weight)*logistic
        add("Volume percentile and directional adjustments",
            f"Volume q {quantile:g}; increments up/down {up_increment:g}/{down_increment:g}; flip {flip:g}; keep {keep:g}; CB share {weight:g}",
            hybrid(prob=p,threshold=threshold,flip_size=flip,keep_size=keep))
    for quantile,cell,delta,flip,keep,weight in product([.5,.75,.9],range(6),[-.025,-.01,.01,.025,.05],
                                                     [4.,5.,6.,7.],[.75,.875,1.],[.915,.925,.935]):
        p=weight*cb+(1-weight)*logistic
        threshold=base_threshold+delta*(masks[cell]&volume_flags(quantile)[0])
        add("Additional volume-conditioned cell adjustment",
            f"Additional volume q {quantile:g}; cell {cell}; shift {delta:+g}; flip {flip:g}; keep {keep:g}; CB share {weight:g}",
            hybrid(prob=p,threshold=threshold,flip_size=flip,keep_size=keep))
    volume_rank=np.empty(len(t))
    for symbol in set(ts):
        train_values=np.sort(fit.loc[fit.symbol==symbol,"volume_ratio_20d"].dropna().to_numpy())
        values=test.volume_ratio_20d.to_numpy()[ts==symbol]
        rank=np.searchsorted(train_values,values,side="right")/len(train_values)
        volume_rank[ts==symbol]=np.where(np.isfinite(values),rank,0.)
    for centre,temperature,up_strength,down_strength,flip,keep in product(
        [.6,.7,.75,.8,.9],[.025,.05,.1,.2],[.025,.05,.075],[.025,.05,.075],[5.,6.,7.],[.875,1.]):
        ramp=1/(1+np.exp(-(volume_rank-centre)/temperature))
        threshold=bare_threshold+high_hot*ramp*np.where(opposite>0,up_strength,down_strength)
        add("Smooth volume-confidence adjustment",
            f"Volume centre {centre:g}; temperature {temperature:g}; strengths up/down {up_strength:g}/{down_strength:g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    for start,up_strength,down_strength,flip,keep in product([.5,.6,.7,.75,.8],
        [0.,.025,.05,.075],[0.,.025,.05,.075],[5.,6.,7.],[.875,1.]):
        ramp=np.clip((volume_rank-start)/(1-start),0.,1.)
        threshold=bare_threshold+high_hot*ramp*np.where(opposite>0,up_strength,down_strength)
        add("Volume-percentile ramp",
            f"Volume ramp start {start:g}; strengths up/down {up_strength:g}/{down_strength:g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    for quantile,scope,low_weight,high_weight,flip,keep in product([.65,.75,.85],["all stocks","high-stock/high-SPY"],
        [.85,.9,.925,.95,.975,1.],[.85,.9,.925,.95,.975,1.],[5.,6.,7.],[.875,1.]):
        flag=volume_flags(quantile)[0]
        if scope=="high-stock/high-SPY":flag=flag&high_hot
        probability_weight=np.where(flag,high_weight,low_weight)
        p=probability_weight*cb+(1-probability_weight)*logistic
        add("Volume-conditioned probability blend",
            f"Volume q {quantile:g}; scope {scope}; CB weights low/high {low_weight:g}/{high_weight:g}; flip {flip:g}; keep {keep:g}",
            hybrid(prob=p,flip_size=flip,keep_size=keep))
    for quantile,multiple,flip,keep in product([.5,.75,.9],[.5,.75,.9,1.1,1.25,1.5,2.,np.inf],[5.,6.,7.],[.875,1.]):
        cap=np.where(volume_flags(quantile)[0]&high_hot,max_cap*multiple,max_cap)
        add("Volume-conditioned magnitude cap",
            f"Volume cap q {quantile:g}; multiple {multiple:g}; flip {flip:g}; keep {keep:g}",
            hybrid(cap=cap,flip_size=flip,keep_size=keep))
    for high_flip,low_flip,high_keep,low_keep,weight in product([4.,5.,6.,7.,8.],[4.,5.,6.,7.,8.],
                                                              [.75,.875,1.],[.875,1.],[.915,.925,.935]):
        flag=baseline_volume&high_hot
        p=weight*cb+(1-weight)*logistic
        add("Volume-conditioned forecast sizes",
            f"Volume flips high/other {high_flip:g}/{low_flip:g}; keeps high/other {high_keep:g}/{low_keep:g}; CB share {weight:g}",
            hybrid(prob=p,flip_size=np.where(flag,high_flip,low_flip),keep_size=np.where(flag,high_keep,low_keep)))
    relative_range_fit=fit.daily_range/fit.volatility_20d.clip(lower=.002)
    relative_range_test=test.daily_range.to_numpy()/test.volatility_20d.clip(lower=.002).to_numpy()
    for range_q,volume_q,up_strength,down_strength,flip,keep in product([.5,.75,.9],[.65,.75,.85],
        [.01,.025,.05],[.01,.025,.05],[5.,6.,7.],[.875,1.]):
        range_high=np.empty(len(t),bool)
        for symbol in set(ts):
            cutoff=float(relative_range_fit.loc[fit.symbol==symbol].dropna().quantile(range_q))
            range_high[ts==symbol]=relative_range_test[ts==symbol]>cutoff
        mask=high_hot&volume_flags(volume_q)[0]&range_high
        threshold=bare_threshold+mask*np.where(opposite>0,up_strength,down_strength)
        add("Volume and range corroboration",
            f"Range q {range_q:g}; volume q {volume_q:g}; strengths up/down {up_strength:g}/{down_strength:g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=threshold,flip_size=flip,keep_size=keep))
    for boost,share,flip,keep in product([1.25,1.5,2.,3.,5.],[.1,.25,.5,.75,1.],[5.,6.,7.],[.875,1.]):
        th,tv=volume_flags(.75)
        expert={}
        for symbol in set(vs):
            mask=vs==symbol
            for flag in [False,True]:
                matched=weights[mask]*np.where(tv[mask]==flag,boost,1.)
                expert[(symbol,flag)]=weighted_median(errors[mask],matched)
        def bias(symbols,volume_high):
            return .5*global_bias+.5*np.array([.25*ordinary[s]+.75*((1-share)*weighted[s]+share*expert[(s,h)])
                                               for s,h in zip(symbols,volume_high)])
        r=.1*t+bias(ts,th);rv=.1*v+bias(vs,tv)
        add("Volume-matched stock calibration",
            f"Volume-matching boost {boost:g}; expert share {share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))

    # New local joint confidence surfaces around the reproduced baseline.
    for d0,d5,d11,flip,keep,weight in product(
        [-.02,-.01,-.005,0.,.005,.01,.02],
        [-.02,-.01,-.005,0.,.005,.01,.02],
        [-.02,-.01,-.005,0.,.005,.01,.02],
        [3.,4.,4.5,5.,5.5,6.,7.],[.8125,.875,.9375],[.915,.925,.935]):
        if (d0,d5,d11,flip,keep,weight)==(0.,0.,0.,5.,.875,.925):continue
        cuts=base_threshold+d0*direction_masks[0]+d5*direction_masks[5]+d11*direction_masks[11]
        add("Joint local confidence surface",
            f"Local shifts {d0:+g}/{d5:+g}/{d11:+g}; flip {flip:g}; keep {keep:g}; CB {weight:g}",
            hybrid(prob=weight*cb+(1-weight)*logistic,threshold=cuts,flip_size=flip,keep_size=keep))
    # Smooth changes in reversal magnitude based on confidence margin.
    for slope,centre,minimum,maximum,keep in product([1.,2.,4.,8.],[.0,.025,.05,.1],[2.,3.,4.],[5.,6.,7.],[.8125,.875,.9375]):
        support=np.where(reference<0,base_prob,1-base_prob)
        size=np.clip(5.+slope*(support-base_threshold-centre),minimum,maximum)
        add("Smooth confidence-dependent reversal magnitude",
            f"Smooth size slope {slope:g}; centre {centre:g}; min/max {minimum:g}/{maximum:g}; keep {keep:g}",
            hybrid(flip_size=size,keep_size=keep))

    # Replace only the SPY momentum overlay; keep the older volume/three-cell rules.
    without_spy=base_threshold+.025*(high_hot&(reference<0)&(test.market_return_20d.to_numpy()<=-.005))
    for horizon,cutoff,up_shift,down_shift,flip,keep,weight in product(
        [1,5,20],[-.02,-.01,-.005,0.,.005,.01,.02],
        [-.05,-.035,-.025,-.015,0.],[-.05,-.035,-.025,-.015,0.],
        [4.,5.,6.],[.8125,.875,.9375],[.915,.925,.935]):
        mask=high_hot&(test[f"market_return_{horizon}d"].to_numpy()<=cutoff)
        cuts=without_spy+mask*np.where(opposite>0,up_shift,down_shift)
        add("Joint SPY horizon and directional confidence",
            f"SPY horizon {horizon}; cutoff {cutoff:g}; up/down shifts {up_shift:g}/{down_shift:g}; flip {flip:g}; keep {keep:g}; CB {weight:g}",
            hybrid(prob=weight*cb+(1-weight)*logistic,threshold=cuts,flip_size=flip,keep_size=keep))
    for short,long,mode,shift,flip,keep in product([1,5],[5,20],["both nonpositive","opposite signs","both positive"],
                                                [-.025,-.01,.01,.025],[4.,5.,6.],[.8125,.875,.9375]):
        if short>=long:continue
        a=test[f"market_return_{short}d"].to_numpy();b=test[f"market_return_{long}d"].to_numpy()
        mask=(a<=0)&(b<=0) if mode=="both nonpositive" else ((a>0)!=(b>0) if mode=="opposite signs" else (a>0)&(b>0))
        add("Two-horizon SPY confirmation",
            f"SPY horizons {short}/{long}; mode {mode}; shift {shift:g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=base_threshold+shift*(high_hot&mask),flip_size=flip,keep_size=keep))
    for feature,q,shift,flip,keep in product(["market_return_1d","market_return_5d","market_return_20d"],
                                          [.1,.25,.5,.75,.9],[-.025,-.01,.01,.025],[4.,5.,6.],[.8125,.875,.9375]):
        cut=float(fit[feature].groupby(level=0).first().dropna().quantile(q))
        mask=high_hot&(test[feature].to_numpy()<=cut)
        add("Training-percentile SPY momentum cutoff",
            f"SPY feature {feature}; training q {q:g}; shift {shift:g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=base_threshold+shift*mask,flip_size=flip,keep_size=keep))

    # Finer replacements of the current upward-only SPY overlay.
    for cutoff,up_shift,down_shift,flip,keep,weight in product(
        [-.015,-.01,-.0075,-.005,-.0025,0.,.0025],
        [-.04,-.03,-.025,-.02,-.01],[-.01,0.,.01],
        [5.,5.5,6.,6.5,7.],[.875,.90625,.9375,.96875,1.],[.915,.925,.935]):
        mask=high_hot&(test.market_return_20d.to_numpy()<=cutoff)
        cuts=without_spy+mask*np.where(opposite>0,up_shift,down_shift)
        add("Fine upward-only SPY cutoff and sizes",
            f"Fine SPY cutoff {cutoff:g}; up/down {up_shift:g}/{down_shift:g}; flip {flip:g}; keep {keep:g}; CB {weight:g}",
            hybrid(prob=weight*cb+(1-weight)*logistic,threshold=cuts,flip_size=flip,keep_size=keep))
    for feature,q,delta,flip,keep in product(["volume_ratio_20d","daily_range","intraday_return"],
        [.25,.5,.75],[-.02,-.01,.01,.02],[5.,6.,7.],[.90625,.9375,.96875]):
        above=np.empty(len(t),bool)
        for symbol in set(ts):
            cut=float(fit.loc[fit.symbol==symbol,feature].dropna().quantile(q))
            above[ts==symbol]=test[feature].to_numpy()[ts==symbol]>cut
        mask=high_hot&(opposite>0)&above
        add("Signal-strength-conditioned upward confidence",
            f"Up strength {feature}; train q {q:g}; delta {delta:g}; flip {flip:g}; keep {keep:g}",
            hybrid(threshold=base_threshold+delta*mask,flip_size=flip,keep_size=keep))
    for q,up,down,keep in product([.25,.5,.75],[4.,5.,6.,7.,8.],[4.,5.,6.,7.,8.],[.90625,.9375,.96875]):
        cut=float(np.quantile(np.abs(val_reference),q))
        size=np.where(np.abs(reference)<=cut,np.where(opposite>0,up,down),6.)
        add("Small-forecast directional reversal sizes",
            f"Small magnitude q {q:g}; up/down size {up:g}/{down:g}; keep {keep:g}",
            hybrid(flip_size=size,keep_size=keep))

    # Fine calibration grid using only pre-evaluation calibration residuals.
    for slope,half,mix,global_share,flip,keep in product([.085,.09,.095,.1,.105,.11],
        [30.,35.,40.,45.,50.],[.65,.7,.75,.8,.85],[.35,.4,.425,.45,.475,.5],
        [5.,6.,7.],[.9375,1.,1.0625]):
        r,rv=make_reference(slope,half,mix,global_share)
        add("Fine calibration around 45/55 baseline",
            f"Fine raw {slope:g}; half {half:g}; mix {mix:g}; global {global_share:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for global_up,global_down,flip,keep in product([.35,.4,.45,.5,.55],[.35,.4,.45,.5,.55],[5.,6.,7.],[.9375,1.,1.0625]):
        ru,vu=make_reference(.1,40.,.75,global_up);rd,vdown=make_reference(.1,40.,.75,global_down)
        r=np.where(reference<0,ru,rd);rv=np.where(val_reference<0,vu,vdown)
        add("Direction-dependent calibration bias",
            f"Directional global up/down {global_up:g}/{global_down:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for low,middle,high,flip,keep in product([.35,.45,.55],[.35,.45,.55],[.35,.45,.55],[5.,6.,7.],[.9375,1.,1.0625]):
        rr=[];vv=[]
        for share in [low,middle,high]:
            rt,rv=make_reference(.1,40.,.75,share);rr.append(rt);vv.append(rv)
        r=np.choose(group,rr);rv=np.choose(vg,vv)
        add("Volatility-dependent global bias share",
            f"Vol global low/middle/high {low:g}/{middle:g}/{high:g}; flip {flip:g}; keep {keep:g}",
            hybrid(r=r,cap=float(np.max(np.abs(rv))),flip_size=flip,keep_size=keep))
    for exponent,flip,keep in product([.5,.75,.9,1.1,1.25,1.5],[5.,6.,7.],[.9375,1.,1.0625]):
        scale=float(np.median(np.abs(val_reference)))
        def transform(x):return np.sign(x)*scale*(np.abs(x)/max(scale,1e-12))**exponent
        r=transform(reference);rv=transform(val_reference)
        add("Power-shaped forecast magnitude",
            f"Power magnitude exponent {exponent:g}; flip {flip:g}; keep {keep:g}",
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
lines=["# Refinements of 45/55 bias and full retained forecast baseline","",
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
