from pathlib import Path
import json,csv,io
root=Path('C:/S-P500_AI-main');a=root/'experiments/catboost_bias45_next_2026_11_20';b=root/'experiments/catboost_bias45_repeat_2026_11_20'
allfamilies=[]
for out in [a,b]:
 d=json.loads((out/'results.json').read_text());assert d['best'] is None and not d['qualified']
 assert len(d['records'])==d['tested']+2
 name,s=d['records'][0]
 p=out/'ALL_RESULTS.md';lines=p.read_text(encoding='utf-8').splitlines()
 for i,line in enumerate(lines):
  if line.startswith('| '+name+' |'):
   cells=[x.strip() for x in line.split('|')[1:-1]];cells[0]='RETAINED BASELINE: '+cells[0]
   lines[i]='| '+' | '.join('**'+x+'**' for x in cells)+' |'
 lines+=['','No new strict qualifier. Bold baseline is the retained reference, not a newly discovered improvement.']
 p.write_text('\n'.join(lines)+'\n',encoding='utf-8')
 rows=list(csv.DictReader((out/'ALL_RESULTS.csv').open(encoding='utf-8-sig')));fields=list(rows[0])+['Retained reference']
 with (out/'ALL_RESULTS.csv').open('w',newline='',encoding='utf-8-sig') as f:
  w=csv.DictWriter(f,fieldnames=fields);w.writeheader()
  for row in rows:row['Retained reference']=str(row['Candidate']==name);w.writerow(row)
 for filename in ['SUMMARY.md','FAMILY_WINNERS.md']:
  p=out/filename;txt=p.read_text(encoding='utf-8');txt=txt.replace('| Current baseline |','| **RETAINED BASELINE** |')
  txt+='\nNo candidate improved both metrics in both periods; retain the current baseline.\n';p.write_text(txt,encoding='utf-8')
 allfamilies += json.loads((out/'family_results.json').read_text())
lines=['# Combined two-batch comparison','','124,827 tested configurations across 46 family/batch entries; zero strict qualifiers. The current baseline is retained. Counts represent tested configurations, including overlapping/equivalent policies, not independent model discoveries.','','| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |','|---|---:|---:|---:|---:|---:|---:|','| **RETAINED BASELINE** | **639/1116** | **57.2581%** | **1.130359414** | **833/1512** | **55.0926%** | **1.086548850** |','','| Approach | Tested configurations | Strict qualifiers |','|---|---:|---:|']
for x in allfamilies:lines.append(f"| {x['family']} | {x['tested']} | {x['qualified']} |")
lines += ['','Selection criterion: strictly more correct directions and strictly lower MAE in EACH historical period. No new winner is claimed. Earlier dates: 2024-11-06 to 2025-08-08; later: 2025-11-05 to 2026-11-05. Same original six stocks and frozen snapshot. This is exploratory reuse of historical evaluation periods; fresh chronological validation remains necessary. No live model changes.','','Batch 1: catboost_bias45_next_2026_11_20/ALL_RESULTS.md and ALL_RESULTS.csv. Batch 2: catboost_bias45_repeat_2026_11_20/ALL_RESULTS.md and ALL_RESULTS.csv.','']
report='\n'.join(lines);(a/'COMBINED_SUMMARY.md').write_text(report,encoding='utf-8')
with (root/'EVALUATION.md').open('a',encoding='utf-8') as f:f.write('\n\n'+report)
assert sum(x['tested'] for x in allfamilies)==124827
assert len(allfamilies)==46
print('Verified 124827 configurations, 46 family entries, 0 strict qualifiers; retained reference highlighted in both full tables and CSVs.')
