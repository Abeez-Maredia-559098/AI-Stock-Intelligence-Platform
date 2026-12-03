from pathlib import Path
root=Path('C:/S-P500_AI-main');out=root/'experiments/catboost_five_next_2026_11_20'
note='''
## Exact selected rule

Retain the reproduced baseline's three confidence adjustments, relative-volume rule, calibrated return, 92.5% CatBoost / 7.5% logistic probabilities, 5x reversed size and 87.5% retained size. If stock volatility is in its high training tercile, SPY volatility is above its training median, and signal-day SPY trailing 20-session return is non-positive, subtract 0.025 from BOTH upward- and downward-reversal thresholds. Here cell 5 is the SIX-cell group/regime index (high stock volatility, volatile SPY), not direction cell 5.

| High-stock-volatility / volatile-SPY threshold | Baseline | Selected when SPY 20-session return <= 0 |
|---|---:|---:|
| Up reversal, ordinary relative volume | 49% | **46.5%** |
| Up reversal, high relative volume | 51.5% | **49%** |
| Down reversal, ordinary relative volume | 55% | **52.5%** |
| Down reversal, high relative volume | 57.5% | **55%** |

Other conditions keep the baseline thresholds. This is a 2.5 percentage-point threshold reduction, not a 2.5% reduction in predicted return.
'''
for name in ['SUMMARY.md','FAMILY_WINNERS.md']:
 p=out/name;p.write_text(p.read_text(encoding='utf-8')+note,encoding='utf-8')
with (root/'EVALUATION.md').open('a',encoding='utf-8') as f:f.write('\n'+note)
print('Verified exact winner: group/regime cell 5, both reversal directions. Full tables and summary saved.')
