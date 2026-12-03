import json,csv,collections
from pathlib import Path
root=Path('C:/S-P500_AI-main'); out=root/'experiments/catboost_up6_next_2026_11_20'
d=json.loads((out/'results.json').read_text()); base=d['baseline']; best=d['best']
def qualifies(s):return all(m<b[0] and c>b[1] for (m,c,n),b in zip(s,base))
def rank(r):return (-sum(s[1] for s in r[1]),sum(s[0]*s[2] for s in r[1]))
g=collections.defaultdict(list)
for name,s in d['records']:
 if name in d['families']:g[d['families'][name]].append((name,s))
assert sum(map(len,g.values()))==d['tested']
assert len(d['records'])==d['tested']+2
assert sum(qualifies(s) for name,s in d['records'] if name in d['families'])==len(d['qualified'])
assert best==min(d['qualified'],key=rank) if best else not d['qualified']
rows=list(csv.DictReader((out/'ALL_RESULTS.csv').open(encoding='utf-8-sig')))
assert sum(r['BEST']=='True' for r in rows)==int(best is not None)
lines=['# Refinements of upward-only SPY momentum confidence with 6x reversal','','Tested '+str(d['tested'])+' alternatives across '+str(len(g))+' families; '+str(len(d['qualified']))+' strict qualifiers. Baseline reproduced within 1e-12 on frozen inputs.','','Strict qualifier: higher directional accuracy and lower MAE in each period. Rank qualifiers by total correct directions, then pooled MAE. This does not mean lowest MAE among every tested candidate.','','| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |','|---|---:|---:|---:|---:|---:|---:|']
def fmt(name,s,bold=False):
 v=[name,f'{s[0][1]}/{s[0][2]}',f'{s[0][1]/s[0][2]:.4%}',f'{s[0][0]:.9f}',f'{s[1][1]}/{s[1][2]}',f'{s[1][1]/s[1][2]:.4%}',f'{s[1][0]:.9f}']
 return '| '+' | '.join('**'+x+'**' if bold else x for x in v)+' |'
lines.append(fmt('Current baseline',base))
if best:lines += [fmt('BEST: '+best[0],best[1],True)]
lines += ['','Candidate labels describe changes relative to the current reproduced baseline unless they explicitly replace an underlying threshold/blend/calibration. Direction cell order is stock volatility low/middle/high, SPY calm/volatile, reversal down/up (12 cells). Six-cell group/regime indices omit direction; cell 5 there means high stock volatility and volatile SPY.','','Earlier: 2024-11-06 through 2025-08-08, three walk-forward blocks, 1,116 forecasts. Later: 2025-11-05 through 2026-11-05, fixed-fit replay, 1,512 forecasts. Same original six stocks; next-session open-to-close target.','','## All method families','','Each row reports that family\'s best strict qualifier. A dash means no candidate met all four improvements; individual scores remain available in ALL_RESULTS.csv and ALL_RESULTS.md.','','| Family | Tested | Qualifiers | Earlier correct | Earlier MAE (pp) | Later correct | Later MAE (pp) |','|---|---:|---:|---:|---:|---:|---:|']
summary=[]
for family,rec in g.items():
 q=[r for r in rec if qualifies(r[1])]; win=min(q,key=rank) if q else None
 v=[family,str(len(rec)),str(len(q))]+([str(win[1][0][1]),f'{win[1][0][0]:.6f}',str(win[1][1][1]),f'{win[1][1][0]:.6f}'] if win else ['-']*4)
 if best and win and win[0]==best[0]:v=['**'+x+'**' for x in v]
 lines.append('| '+' | '.join(v)+' |');summary.append({'family':family,'tested':len(rec),'qualified':len(q),'best':win})
lines += ['','Selection uses repeatedly reused historical periods. These are exploratory results subject to multiple-testing and selection bias, not independent validation. No claim of all-S&P-500 performance. No live frontend/backend changes or new training/data downloads.','','Snapshot SHA256: '+d['snapshot_sha256'],'']
report='\n'.join(lines)
for name in ['SUMMARY.md','FAMILY_WINNERS.md']:(out/name).write_text(report,encoding='utf-8')
(out/'family_results.json').write_text(json.dumps(summary,indent=2),encoding='utf-8')
with (root/'EVALUATION.md').open('a',encoding='utf-8') as f:f.write('\n\n'+report)
print(json.dumps({'tested':d['tested'],'families':len(g),'qualified':len(d['qualified']),'best':best,'family_counts':[(x['family'],x['tested'],x['qualified']) for x in summary]},indent=2))
