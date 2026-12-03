# Combined two-batch comparison

124,827 tested configurations across 46 family/batch entries; zero strict qualifiers. The current baseline is retained. Counts represent tested configurations, including overlapping/equivalent policies, not independent model discoveries.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| **RETAINED BASELINE** | **639/1116** | **57.2581%** | **1.130359414** | **833/1512** | **55.0926%** | **1.086548850** |

| Approach | Tested configurations | Strict qualifiers |
|---|---:|---:|
| Fine blend/upward cutoff/sizes | 3025 | 0 |
| Single direction/regime/group cutoff | 2592 | 0 |
| Paired fine direction-cell cutoffs | 2376 | 0 |
| SPY-momentum-specific confidence | 1944 | 0 |
| Stock-momentum-specific confidence | 1296 | 0 |
| Direction-cell probability blend | 1620 | 0 |
| Paired direction-cell probability blend | 3168 | 0 |
| Three-classifier probability blend | 270 | 0 |
| Log-odds blend and cutoff shift | 270 | 0 |
| Group/regime magnitude-cap multiplier | 378 | 0 |
| Up/down reversal-size asymmetry | 225 | 0 |
| Confidence-excess reversal size | 108 | 0 |
| Joint underlying calibration and hybrid | 3374 | 0 |
| Matched calibration correction: stock volatility | 225 | 0 |
| Matched calibration correction: SPY regime | 225 | 0 |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 |
| Three-cell confidence adjustments | 10560 | 0 |
| Observed-volume confidence | 1296 | 0 |
| Range-to-volatility confidence | 1296 | 0 |
| Five-peer intraday-breadth confidence | 864 | 0 |
| Fixed probability temperature | 189 | 0 |
| Volume percentile and directional adjustments | 21167 | 0 |
| Additional volume-conditioned cell adjustment | 3240 | 0 |
| Smooth volume-confidence adjustment | 1080 | 0 |
| Volume-percentile ramp | 480 | 0 |
| Volume-conditioned probability blend | 1296 | 0 |
| Volume-conditioned magnitude cap | 144 | 0 |
| Volume-conditioned forecast sizes | 450 | 0 |
| Volume and range corroboration | 486 | 0 |
| Volume-matched stock calibration | 150 | 0 |
| Joint local confidence surface | 21608 | 0 |
| Smooth confidence-dependent reversal magnitude | 432 | 0 |
| Joint SPY horizon and directional confidence | 14175 | 0 |
| Two-horizon SPY confirmation | 324 | 0 |
| Training-percentile SPY momentum cutoff | 540 | 0 |
| Fine upward-only SPY cutoff and sizes | 7875 | 0 |
| Signal-strength-conditioned upward confidence | 324 | 0 |
| Small-forecast directional reversal sizes | 225 | 0 |
| Fine calibration around 45/55 baseline | 8100 | 0 |
| Direction-dependent calibration bias | 225 | 0 |
| Volatility-dependent global bias share | 243 | 0 |
| Power-shaped forecast magnitude | 54 | 0 |
| Robust residual quantile calibration | 5103 | 0 |
| Winsorized mean and median calibration blend | 540 | 0 |
| Volatility-cell additive calibration offsets | 540 | 0 |
| SPY-regime additive calibration offsets | 500 | 0 |

Selection criterion: strictly more correct directions and strictly lower MAE in EACH historical period. No new winner is claimed. Earlier dates: 2024-11-06 to 2025-08-08; later: 2025-11-05 to 2026-11-05. Same original six stocks and frozen snapshot. This is exploratory reuse of historical evaluation periods; fresh chronological validation remains necessary. No live model changes.

Batch 1: catboost_bias45_next_2026_11_20/ALL_RESULTS.md and ALL_RESULTS.csv. Batch 2: catboost_bias45_repeat_2026_11_20/ALL_RESULTS.md and ALL_RESULTS.csv.
