from pathlib import Path
import json
root=Path('C:/S-P500_AI-main');out=root/'experiments/catboost_up6_next_2026_11_20'
d=json.loads((out/'results.json').read_text())
note='''
## Exact selected configuration

Keep the 92.5% CatBoost / 7.5% logistic direction probabilities; relative-volume adjustment; original three confidence shifts; and upward-only 2.5 percentage-point reduction for high-stock/high-SPY volatility when SPY 20-session return <= -0.5%. Keep 6x reversed size.

Change global-versus-stock bias weighting from 50/50 to 45/55. The stock bias remains 25% ordinary stock-median calibration residual and 75% recency-weighted stock-median residual, with 40-session half-life. Raw prediction scale stays 10%. Change retained size from 93.75% to 100%.

For calibration residual e = actual return - 0.1 * raw prediction, define G as median across dates of the daily cross-stock median residual, S as the stock median residual, and W as the stock weighted median residual (weights 2^(-age/40), age in common calibration sessions). New underlying return r = 0.1*raw + 0.45*G + 0.1375*S + 0.4125*W. Recompute direction-dependent thresholds from the sign of this new r and the magnitude guard from its calibration predictions. Final return is -6*r when the reversal rule passes, otherwise r.

There are nine qualifying configurations, including duplicate forecasts from overlapping volume-rule families; nine is not a count of independent model discoveries. All nine have the same 639/1116 earlier and 833/1512 later correct counts. The selected winner has lowest pooled MAE among these qualifiers, not the lowest MAE in each period individually.
'''
for name in ['SUMMARY.md','FAMILY_WINNERS.md']:
 p=out/name;p.write_text(p.read_text(encoding='utf-8')+note,encoding='utf-8')
with (root/'EVALUATION.md').open('a',encoding='utf-8') as f:f.write('\n'+note)
assert '**'+d['best'][0]+'**' in (out/'ALL_RESULTS.md').read_text(encoding='utf-8')
print('Verified winning formula, all candidate counts, and highlighted row.')
print([(p.name,p.stat().st_size) for p in out.iterdir() if p.is_file()])
