from pathlib import Path
s=Path('C:/S-P500_AI-main/experiments/catboost_up6_next_run.py').read_text()
s=s.replace('OUT=ROOT/"experiments/catboost_up6_next_2026_11_20"','OUT=ROOT/"experiments/catboost_bias45_next_2026_11_20"')
s=s.replace('baseline_name="Baseline: SPY <= -0.5% upward-only adjustment, flip 6x, CB 0.925, keep 0.9375"','baseline_name="Baseline: global/stock bias 45/55, flip 6x, CB 0.925, keep 1"')
s=s.replace('reference=.1*t+.5*global_bias+.5*stock_t','reference=.1*t+.45*global_bias+.55*stock_t').replace('val_reference=.1*v+.5*global_bias+.5*stock_v','val_reference=.1*v+.45*global_bias+.55*stock_v')
s=s.replace('threshold=None,flip_size=6.,keep_size=.9375','threshold=None,flip_size=6.,keep_size=1.')
s=s.replace('((1.130522,638,1116),(1.086793,832,1512))','((1.130359,639,1116),(1.086549,833,1512))')
s=s.replace('ROOT/"experiments/catboost_spy_next_2026_11_20/results.json"','ROOT/"experiments/catboost_up6_next_2026_11_20/results.json"')
s=s.replace('# Refinements of upward-only SPY momentum confidence with 6x reversal','# Refinements of 45/55 bias and full retained forecast baseline')
extra='''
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
'''
s=s.replace('    blocks.append(predictions)',extra+'    blocks.append(predictions)')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_bias45_next/run.py').write_text(s);compile(s,'run.py','exec')
r=Path('C:/stock-intelligence-yahoo-sqlite/.catboost_up6_next/report.py').read_text().replace('catboost_up6_next_2026_11_20','catboost_bias45_next_2026_11_20').replace('Refinements of upward-only SPY momentum confidence with 6x reversal','Refinements of 45/55 bias and full retained forecast baseline')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_bias45_next/report.py').write_text(r)
print('Prepared baseline and four additional experiment families')
