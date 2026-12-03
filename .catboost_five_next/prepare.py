from pathlib import Path
p=Path('C:/S-P500_AI-main/experiments/catboost_volume_next_run.py')
s=p.read_text()
s=s.replace('catboost_volume_next_2026_11_20','catboost_five_next_2026_11_20')
s=s.replace('baseline_name="Baseline: high-volume high/volatile confidence adjustment, flip 6x, 92.5/7.5 blend, keep 0.875x"','baseline_name="Baseline: volume adjustment and three confidence shifts, flip 5x, CB 0.925, keep 0.875"')
s=s.replace('return threshold_without_volume(r)+.025*(high_hot&baseline_volume)','return (threshold_without_volume(r)+.025*(high_hot&baseline_volume)\n                -.01*((group==0)&(~hot)&(r>0))\n                +.01*((group==1)&(~hot)&(r<0))\n                -.01*((group==2)&hot&(r<0)))')
s=s.replace('threshold=None,flip_size=6.','threshold=None,flip_size=5.')
s=s.replace('((1.131653,633,1116),(1.087821,823,1512))','((1.131279,635,1116),(1.087712,825,1512))')
s=s.replace('catboost_upward_next_2026_11_20/results.json','catboost_volume_next_2026_11_20/results.json')
s=s.replace('# Refinements of high-relative-volume confidence adjustment and 6x reversal','# Refinements of volume adjustment and three confidence shifts with 5x reversal')
extra='''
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
'''
s=s.replace('    blocks.append(predictions)',extra+'    blocks.append(predictions)')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_five_next/run.py').write_text(s)
compile(s,'run.py','exec')
print('Prepared finite new batch')
