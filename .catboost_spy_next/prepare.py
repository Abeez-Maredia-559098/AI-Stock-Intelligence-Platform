from pathlib import Path
s=Path('C:/S-P500_AI-main/experiments/catboost_five_next_run.py').read_text()
s=s.replace('OUT=ROOT/"experiments/catboost_five_next_2026_11_20"','OUT=ROOT/"experiments/catboost_spy_next_2026_11_20"')
s=s.replace('baseline_name="Baseline: volume adjustment and three confidence shifts, flip 5x, CB 0.925, keep 0.875"','baseline_name="Baseline: SPY 20-session nonpositive confidence adjustment, flip 5x, CB 0.925, keep 0.875"')
s=s.replace('-.01*((group==2)&hot&(r<0)))','-.01*((group==2)&hot&(r<0))\n                -.025*(high_hot&(test.market_return_20d.to_numpy()<=0)))')
s=s.replace('((1.131279,635,1116),(1.087712,825,1512))','((1.131013,637,1116),(1.087457,828,1512))')
s=s.replace('ROOT/"experiments/catboost_volume_next_2026_11_20/results.json"','ROOT/"experiments/catboost_five_next_2026_11_20/results.json"')
s=s.replace('# Refinements of volume adjustment and three confidence shifts with 5x reversal','# Refinements of SPY momentum-conditioned confidence baseline')
extra='''
    # Replace only the SPY momentum overlay; keep the older volume/three-cell rules.
    without_spy=base_threshold+.025*(high_hot&(test.market_return_20d.to_numpy()<=0))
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
'''
s=s.replace('    blocks.append(predictions)',extra+'    blocks.append(predictions)')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_spy_next/run.py').write_text(s)
compile(s,'run.py','exec')
print('Prepared new baseline and three additional experiment families')
