from pathlib import Path
import json
root=Path('C:/S-P500_AI-main');out=root/'experiments/catboost_spy_next_2026_11_20'
d=json.loads((out/'results.json').read_text())
note='''
## Exact selected policy

Retain the 92.5% CatBoost / 7.5% logistic probabilities, calibrated underlying return, relative-volume overlay and three original confidence shifts. REPLACE the previous SPY overlay (both reversal directions when SPY 20-session return <= 0) with: only for UPWARD reversals, when stock volatility is high, SPY volatility is high, and SPY trailing 20-session return <= -0.005 (-0.5%), subtract 0.025 (2.5 percentage points) from confidence. There is no SPY-momentum threshold subtraction for downward reversals.

Use 6x reversed forecast magnitude (was 5x) and 93.75% retained magnitude (was 87.5%). Keep the calibration magnitude guard. The upward threshold under the condition is 46.5% for ordinary relative volume or 49% for high relative volume. Outside that condition it remains 49% or 51.5%. Downward thresholds for the high-stock/high-SPY group remain 55% or 57.5%, respectively.

All thresholds use signal-day inputs; there is no automatic parameter learning in this fixed-policy replay. This experiment reuses the prior frozen predictions rather than retraining the underlying CatBoost/logistic models.
'''
for filename in ['SUMMARY.md','FAMILY_WINNERS.md']:
 p=out/filename;p.write_text(p.read_text(encoding='utf-8')+note,encoding='utf-8')
with (root/'EVALUATION.md').open('a',encoding='utf-8') as f:f.write('\n'+note)
for label,s in [('baseline',d['baseline']),('best',d['best'][1])]:print(label,[(100*c/n,m) for m,c,n in s])
print('Best row highlighted:', '**'+d['best'][0]+'**' in (out/'ALL_RESULTS.md').read_text(encoding='utf-8'))
print('Artifacts verified',[(p.name,p.stat().st_size) for p in out.iterdir() if p.is_file()])
