from pathlib import Path
s=Path('C:/S-P500_AI-main/experiments/catboost_spy_next_run.py').read_text()
s=s.replace('OUT=ROOT/"experiments/catboost_spy_next_2026_11_20"','OUT=ROOT/"experiments/catboost_up6_next_2026_11_20"')
s=s.replace('baseline_name="Baseline: SPY 20-session nonpositive confidence adjustment, flip 5x, CB 0.925, keep 0.875"','baseline_name="Baseline: SPY <= -0.5% upward-only adjustment, flip 6x, CB 0.925, keep 0.9375"')
s=s.replace('-.025*(high_hot&(test.market_return_20d.to_numpy()<=0)))','-.025*(high_hot&(r<0)&(test.market_return_20d.to_numpy()<=-.005)))')
s=s.replace('threshold=None,flip_size=5.,keep_size=.875','threshold=None,flip_size=6.,keep_size=.9375')
s=s.replace('without_spy=base_threshold+.025*(high_hot&(test.market_return_20d.to_numpy()<=0))','without_spy=base_threshold+.025*(high_hot&(reference<0)&(test.market_return_20d.to_numpy()<=-.005))')
s=s.replace('((1.131013,637,1116),(1.087457,828,1512))','((1.130522,638,1116),(1.086793,832,1512))')
s=s.replace('ROOT/"experiments/catboost_five_next_2026_11_20/results.json"','ROOT/"experiments/catboost_spy_next_2026_11_20/results.json"')
s=s.replace('# Refinements of SPY momentum-conditioned confidence baseline','# Refinements of upward-only SPY momentum confidence with 6x reversal')
extra='''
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
'''
s=s.replace('    blocks.append(predictions)',extra+'    blocks.append(predictions)')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_up6_next/run.py').write_text(s)
compile(s,'run.py','exec')
r=Path('C:/stock-intelligence-yahoo-sqlite/.catboost_spy_next/report.py').read_text().replace('catboost_spy_next_2026_11_20','catboost_up6_next_2026_11_20').replace('Refinements of SPY momentum-conditioned reversal confidence','Refinements of upward-only SPY momentum confidence with 6x reversal')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_up6_next/report.py').write_text(r)
print('Prepared new baseline and three new refinement families')
