# Volume-confidence refinement results

64,019 alternatives across 30 families; 283 improved both metrics in both periods. Baseline reproduced to within 1e-12. All predictions use the same frozen six-stock inputs.

Best means: first require higher direction accuracy AND lower MAE in each period; then rank by total correct directions, then pooled MAE. It does not mean lowest MAE among every candidate.

## Best rule

Keep the 92.5% CatBoost / 7.5% logistic probabilities, the existing high-volume confidence adjustment, the calibrated return, and 87.5% retained size. Change reversed forecast size from 6x to 5x. Adjust reversal-confidence thresholds as follows:

- Low-volatility stock, calm SPY, downward reversal: 62.5% to 61.5%.
- Middle-volatility stock, calm SPY, upward reversal: 62.5% to 63.5%.
- High-volatility stock, volatile SPY, upward reversal: 50% to 49%; when relative volume exceeds the stock training 75th percentile, 52.5% to 51.5%.
- All other baseline thresholds and calibration magnitude guard remain unchanged.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Current baseline | 633/1116 | 56.7204% | 1.131652609 | 823/1512 | 54.4312% | 1.087821407 |
| **BEST selected candidate** | **635/1116** | **56.8996%** | **1.131279108** | **825/1512** | **54.5635%** | **1.087711876** |

Earlier: 2024-11-06 through 2025-08-08, three walk-forward blocks, 1,116 forecasts. Later: 2025-11-05 through 2026-11-05, fixed-fit replay, 1,512 forecasts. The two periods use different evaluation schedules; compare alternatives within each matched period.

Gains: two extra correct directions per period. MAE falls by 0.000373501 pp earlier and 0.000109531 pp later.

## All tested families

Each row shows that family's best strict qualifier. A dash means none of its candidates met all four improvements. Full candidate scores, including failures and tradeoffs, are in ALL_RESULTS.md and ALL_RESULTS.csv.

| Family | Tested | Strict qualifiers | Earlier correct | Earlier MAE (pp) | Later correct | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Fine blend/upward cutoff/sizes | 3025 | 0 | — | — | — | — |
| Single direction/regime/group cutoff | 2592 | 1 | 635 | 1.131279 | 824 | 1.087783 |
| Paired fine direction-cell cutoffs | 2376 | 0 | — | — | — | — |
| SPY-momentum-specific confidence | 1944 | 0 | — | — | — | — |
| Stock-momentum-specific confidence | 1296 | 0 | — | — | — | — |
| Direction-cell probability blend | 1620 | 4 | 634 | 1.131295 | 824 | 1.087714 |
| Paired direction-cell probability blend | 3168 | 66 | 634 | 1.131295 | 825 | 1.087643 |
| Three-classifier probability blend | 270 | 0 | — | — | — | — |
| Log-odds blend and cutoff shift | 270 | 0 | — | — | — | — |
| Group/regime magnitude-cap multiplier | 378 | 0 | — | — | — | — |
| Up/down reversal-size asymmetry | 225 | 0 | — | — | — | — |
| Confidence-excess reversal size | 108 | 0 | — | — | — | — |
| Joint underlying calibration and hybrid | 3374 | 2 | 634 | 1.131473 | 824 | 1.087815 |
| Matched calibration correction: stock volatility | 225 | 0 | — | — | — | — |
| Matched calibration correction: SPY regime | 225 | 0 | — | — | — | — |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 | — | — | — | — |
| **Three-cell confidence adjustments** | **10560** | **210** | **635** | **1.131279** | **825** | **1.087712** |
| Observed-volume confidence | 1296 | 0 | — | — | — | — |
| Range-to-volatility confidence | 1296 | 0 | — | — | — | — |
| Five-peer intraday-breadth confidence | 864 | 0 | — | — | — | — |
| Fixed probability temperature | 189 | 0 | — | — | — | — |
| Volume percentile and directional adjustments | 21167 | 0 | — | — | — | — |
| Additional volume-conditioned cell adjustment | 3240 | 0 | — | — | — | — |
| Smooth volume-confidence adjustment | 1080 | 0 | — | — | — | — |
| Volume-percentile ramp | 480 | 0 | — | — | — | — |
| Volume-conditioned probability blend | 1296 | 0 | — | — | — | — |
| Volume-conditioned magnitude cap | 144 | 0 | — | — | — | — |
| Volume-conditioned forecast sizes | 450 | 0 | — | — | — | — |
| Volume and range corroboration | 486 | 0 | — | — | — | — |
| Volume-matched stock calibration | 150 | 0 | — | — | — | — |

These are exploratory selections on repeatedly reused historical periods, not independent evidence of a predictive improvement. The four additional correct calls and tiny MAE gains may be selection noise. Fresh chronological testing is required. This experiment does not establish all-S&P-500 performance. No live frontend/backend model was changed.

Snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace.
