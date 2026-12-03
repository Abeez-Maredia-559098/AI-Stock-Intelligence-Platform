import json,csv,collections
from pathlib import Path
root=Path('C:/S-P500_AI-main'); out=root/'experiments/catboost_volume_next_2026_11_20'
d=json.loads((out/'results.json').read_text()); baseline=d['baseline']; best=d['best']
def qualifies(s):return all(m<b[0] and c>b[1] for (m,c,n),b in zip(s,baseline))
def rank(r):return (-sum(s[1] for s in r[1]),sum(s[0]*s[2] for s in r[1]))
groups=collections.defaultdict(list)
for name,s in d['records']:
 if name in d['families']:groups[d['families'][name]].append((name,s))
assert sum(map(len,groups.values()))==d['tested']==64019
assert len(d['records'])==64021
assert sum(qualifies(s) for name,s in d['records'] if name in d['families'])==283
rows=list(csv.DictReader((out/'ALL_RESULTS.csv').open(encoding='utf-8-sig')))
assert sum(r['BEST']=='True' for r in rows)==1
assert min(d['qualified'],key=rank)==best
lines=['# Volume-confidence refinement results','','64,019 alternatives across '+str(len(groups))+' families; 283 improved both metrics in both periods. Baseline reproduced to within 1e-12. All predictions use the same frozen six-stock inputs.','','Best means: first require higher direction accuracy AND lower MAE in each period; then rank by total correct directions, then pooled MAE. It does not mean lowest MAE among every candidate.','','## Best rule','','Keep the 92.5% CatBoost / 7.5% logistic probabilities, the existing high-volume confidence adjustment, the calibrated return, and 87.5% retained size. Change reversed forecast size from 6x to 5x. Adjust reversal-confidence thresholds as follows:','','- Low-volatility stock, calm SPY, downward reversal: 62.5% to 61.5%.','- Middle-volatility stock, calm SPY, upward reversal: 62.5% to 63.5%.','- High-volatility stock, volatile SPY, upward reversal: 50% to 49%; when relative volume exceeds the stock training 75th percentile, 52.5% to 51.5%.','- All other baseline thresholds and calibration magnitude guard remain unchanged.','','| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |','|---|---:|---:|---:|---:|---:|---:|']
def row(name,s,bold=False):
 vals=[name,f'{s[0][1]}/{s[0][2]}',f'{s[0][1]/s[0][2]:.4%}',f'{s[0][0]:.9f}',f'{s[1][1]}/{s[1][2]}',f'{s[1][1]/s[1][2]:.4%}',f'{s[1][0]:.9f}']
 if bold:vals=['**'+v+'**' for v in vals]
 return '| '+' | '.join(vals)+' |'
lines += [row('Current baseline',baseline),row('BEST selected candidate',best[1],True)]
lines += ['','Earlier: 2024-11-06 through 2025-08-08, three walk-forward blocks, 1,116 forecasts. Later: 2025-11-05 through 2026-11-05, fixed-fit replay, 1,512 forecasts. The two periods use different evaluation schedules; compare alternatives within each matched period.','','Gains: two extra correct directions per period. MAE falls by '+f'{baseline[0][0]-best[1][0][0]:.9f}'+' pp earlier and '+f'{baseline[1][0]-best[1][1][0]:.9f}'+' pp later.','','## All tested families','','Each row shows that family\'s best strict qualifier. A dash means none of its candidates met all four improvements. Full candidate scores, including failures and tradeoffs, are in ALL_RESULTS.md and ALL_RESULTS.csv.','','| Family | Tested | Strict qualifiers | Earlier correct | Earlier MAE (pp) | Later correct | Later MAE (pp) |','|---|---:|---:|---:|---:|---:|---:|']
summary=[]
for family,records in groups.items():
 q=[r for r in records if qualifies(r[1])]; winner=min(q,key=rank) if q else None
 vals=[family,str(len(records)),str(len(q))]
 vals += [str(winner[1][0][1]),f'{winner[1][0][0]:.6f}',str(winner[1][1][1]),f'{winner[1][1][0]:.6f}'] if winner else ['—']*4
 if winner and winner[0]==best[0]:vals=['**'+v+'**' for v in vals]
 lines.append('| '+' | '.join(vals)+' |')
 summary.append({'family':family,'tested':len(records),'qualified':len(q),'best_strict_qualifier':winner})
lines += ['','These are exploratory selections on repeatedly reused historical periods, not independent evidence of a predictive improvement. The four additional correct calls and tiny MAE gains may be selection noise. Fresh chronological testing is required. This experiment does not establish all-S&P-500 performance. No live frontend/backend model was changed.','','Snapshot SHA256: '+d['snapshot_sha256']+'.','']
report='\n'.join(lines)
(out/'SUMMARY.md').write_text(report,encoding='utf-8'); (out/'FAMILY_WINNERS.md').write_text(report,encoding='utf-8');(out/'family_results.json').write_text(json.dumps(summary,indent=2),encoding='utf-8')
with (root/'EVALUATION.md').open('a',encoding='utf-8') as f:f.write('\n\n'+report)
print(report)
