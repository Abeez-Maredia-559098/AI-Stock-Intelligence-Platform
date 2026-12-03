# Refinements of 45/55 bias and full retained forecast baseline

Tested 118144 alternatives across 42 families; 0 strict qualifiers. Baseline reproduced within 1e-12 on frozen inputs.

Strict qualifier: higher directional accuracy and lower MAE in each period. Rank qualifiers by total correct directions, then pooled MAE. This does not mean lowest MAE among every tested candidate.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| **RETAINED BASELINE** | 639/1116 | 57.2581% | 1.130359414 | 833/1512 | 55.0926% | 1.086548850 |

Candidate labels describe changes relative to the current reproduced baseline unless they explicitly replace an underlying threshold/blend/calibration. Direction cell order is stock volatility low/middle/high, SPY calm/volatile, reversal down/up (12 cells). Six-cell group/regime indices omit direction; cell 5 there means high stock volatility and volatile SPY.

Earlier: 2024-11-06 through 2025-08-08, three walk-forward blocks, 1,116 forecasts. Later: 2025-11-05 through 2026-11-05, fixed-fit replay, 1,512 forecasts. Same original six stocks; next-session open-to-close target.

## All method families

Each row reports that family's best strict qualifier. A dash means no candidate met all four improvements; individual scores remain available in ALL_RESULTS.csv and ALL_RESULTS.md.

| Family | Tested | Qualifiers | Earlier correct | Earlier MAE (pp) | Later correct | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Fine blend/upward cutoff/sizes | 3025 | 0 | - | - | - | - |
| Single direction/regime/group cutoff | 2592 | 0 | - | - | - | - |
| Paired fine direction-cell cutoffs | 2376 | 0 | - | - | - | - |
| SPY-momentum-specific confidence | 1944 | 0 | - | - | - | - |
| Stock-momentum-specific confidence | 1296 | 0 | - | - | - | - |
| Direction-cell probability blend | 1620 | 0 | - | - | - | - |
| Paired direction-cell probability blend | 3168 | 0 | - | - | - | - |
| Three-classifier probability blend | 270 | 0 | - | - | - | - |
| Log-odds blend and cutoff shift | 270 | 0 | - | - | - | - |
| Group/regime magnitude-cap multiplier | 378 | 0 | - | - | - | - |
| Up/down reversal-size asymmetry | 225 | 0 | - | - | - | - |
| Confidence-excess reversal size | 108 | 0 | - | - | - | - |
| Joint underlying calibration and hybrid | 3374 | 0 | - | - | - | - |
| Matched calibration correction: stock volatility | 225 | 0 | - | - | - | - |
| Matched calibration correction: SPY regime | 225 | 0 | - | - | - | - |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 | - | - | - | - |
| Three-cell confidence adjustments | 10560 | 0 | - | - | - | - |
| Observed-volume confidence | 1296 | 0 | - | - | - | - |
| Range-to-volatility confidence | 1296 | 0 | - | - | - | - |
| Five-peer intraday-breadth confidence | 864 | 0 | - | - | - | - |
| Fixed probability temperature | 189 | 0 | - | - | - | - |
| Volume percentile and directional adjustments | 21167 | 0 | - | - | - | - |
| Additional volume-conditioned cell adjustment | 3240 | 0 | - | - | - | - |
| Smooth volume-confidence adjustment | 1080 | 0 | - | - | - | - |
| Volume-percentile ramp | 480 | 0 | - | - | - | - |
| Volume-conditioned probability blend | 1296 | 0 | - | - | - | - |
| Volume-conditioned magnitude cap | 144 | 0 | - | - | - | - |
| Volume-conditioned forecast sizes | 450 | 0 | - | - | - | - |
| Volume and range corroboration | 486 | 0 | - | - | - | - |
| Volume-matched stock calibration | 150 | 0 | - | - | - | - |
| Joint local confidence surface | 21608 | 0 | - | - | - | - |
| Smooth confidence-dependent reversal magnitude | 432 | 0 | - | - | - | - |
| Joint SPY horizon and directional confidence | 14175 | 0 | - | - | - | - |
| Two-horizon SPY confirmation | 324 | 0 | - | - | - | - |
| Training-percentile SPY momentum cutoff | 540 | 0 | - | - | - | - |
| Fine upward-only SPY cutoff and sizes | 7875 | 0 | - | - | - | - |
| Signal-strength-conditioned upward confidence | 324 | 0 | - | - | - | - |
| Small-forecast directional reversal sizes | 225 | 0 | - | - | - | - |
| Fine calibration around 45/55 baseline | 8100 | 0 | - | - | - | - |
| Direction-dependent calibration bias | 225 | 0 | - | - | - | - |
| Volatility-dependent global bias share | 243 | 0 | - | - | - | - |
| Power-shaped forecast magnitude | 54 | 0 | - | - | - | - |

Selection uses repeatedly reused historical periods. These are exploratory results subject to multiple-testing and selection bias, not independent validation. No claim of all-S&P-500 performance. No live frontend/backend changes or new training/data downloads.

Snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace

No candidate improved both metrics in both periods; retain the current baseline.
