from pathlib import Path
p=Path('C:/stock-intelligence-yahoo-sqlite/.catboost_bias45_next/run.py');s=p.read_text()
head=s[:s.index('    high_hot_up=')];suffix=s[s.index('    blocks.append(predictions)'):]
head=head.replace('catboost_bias45_next_2026_11_20','catboost_bias45_repeat_2026_11_20')
extra='''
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
'''
s=head+extra+suffix
s=s.replace('# Refinements of 45/55 bias and full retained forecast baseline','# Distinct repeat: robust residual calibration and additive corrections')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_bias45_next/repeat.py').write_text(s);compile(s,'repeat.py','exec')
r=Path('C:/stock-intelligence-yahoo-sqlite/.catboost_bias45_next/report.py').read_text().replace('catboost_bias45_next_2026_11_20','catboost_bias45_repeat_2026_11_20')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_bias45_next/report_repeat.py').write_text(r)
print('Distinct second batch prepared')
