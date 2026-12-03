# Refinements of the 5x reversal and three confidence shifts

Tested 86059 alternatives across 32 families; 27 strict qualifiers. Baseline reproduced within 1e-12 on frozen inputs.

Strict qualifier: higher directional accuracy and lower MAE in each period. Rank qualifiers by total correct directions, then pooled MAE. This does not mean lowest MAE among every tested candidate.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Current baseline | 635/1116 | 56.8996% | 1.131279108 | 825/1512 | 54.5635% | 1.087711876 |
| **BEST: market_return_20d; cell 5; positive False; shift -0.025; flip 5; keep 0.875** | **637/1116** | **57.0789%** | **1.131013367** | **828/1512** | **54.7619%** | **1.087457424** |

Candidate labels describe changes relative to the current reproduced baseline unless they explicitly replace an underlying threshold/blend/calibration. Direction cell order is stock volatility low/middle/high, SPY calm/volatile, reversal down/up (12 cells).

Earlier: 2024-11-06 through 2025-08-08, three walk-forward blocks, 1,116 forecasts. Later: 2025-11-05 through 2026-11-05, fixed-fit replay, 1,512 forecasts. Same original six stocks; next-session open-to-close target.

## All method families

Each row reports that family's best strict qualifier. A dash means no candidate met all four improvements; individual scores remain available in ALL_RESULTS.csv and ALL_RESULTS.md.

| Family | Tested | Qualifiers | Earlier correct | Earlier MAE (pp) | Later correct | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Fine blend/upward cutoff/sizes | 3025 | 0 | - | - | - | - |
| Single direction/regime/group cutoff | 2592 | 0 | - | - | - | - |
| Paired fine direction-cell cutoffs | 2376 | 0 | - | - | - | - |
| **SPY-momentum-specific confidence** | **1944** | **3** | **637** | **1.131013** | **828** | **1.087457** |
| Stock-momentum-specific confidence | 1296 | 0 | - | - | - | - |
| Direction-cell probability blend | 1620 | 0 | - | - | - | - |
| Paired direction-cell probability blend | 3168 | 0 | - | - | - | - |
| Three-classifier probability blend | 270 | 0 | - | - | - | - |
| Log-odds blend and cutoff shift | 270 | 0 | - | - | - | - |
| Group/regime magnitude-cap multiplier | 378 | 0 | - | - | - | - |
| Up/down reversal-size asymmetry | 225 | 0 | - | - | - | - |
| Confidence-excess reversal size | 108 | 0 | - | - | - | - |
| Joint underlying calibration and hybrid | 3374 | 6 | 636 | 1.130963 | 826 | 1.087533 |
| Matched calibration correction: stock volatility | 225 | 0 | - | - | - | - |
| Matched calibration correction: SPY regime | 225 | 0 | - | - | - | - |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 | - | - | - | - |
| Three-cell confidence adjustments | 10560 | 0 | - | - | - | - |
| Observed-volume confidence | 1296 | 7 | 636 | 1.130940 | 827 | 1.087458 |
| Range-to-volatility confidence | 1296 | 3 | 637 | 1.130959 | 826 | 1.087531 |
| Five-peer intraday-breadth confidence | 864 | 0 | - | - | - | - |
| Fixed probability temperature | 189 | 0 | - | - | - | - |
| Volume percentile and directional adjustments | 21167 | 0 | - | - | - | - |
| Additional volume-conditioned cell adjustment | 3240 | 8 | 636 | 1.130940 | 827 | 1.087458 |
| Smooth volume-confidence adjustment | 1080 | 0 | - | - | - | - |
| Volume-percentile ramp | 480 | 0 | - | - | - | - |
| Volume-conditioned probability blend | 1296 | 0 | - | - | - | - |
| Volume-conditioned magnitude cap | 144 | 0 | - | - | - | - |
| Volume-conditioned forecast sizes | 450 | 0 | - | - | - | - |
| Volume and range corroboration | 486 | 0 | - | - | - | - |
| Volume-matched stock calibration | 150 | 0 | - | - | - | - |
| Joint local confidence surface | 21608 | 0 | - | - | - | - |
| Smooth confidence-dependent reversal magnitude | 432 | 0 | - | - | - | - |

Selection uses repeatedly reused historical periods. These are exploratory results subject to multiple-testing and selection bias, not independent validation. No claim of all-S&P-500 performance. No live frontend/backend changes or new training/data downloads.

Snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace

## Exact selected rule

Retain the reproduced baseline's three confidence adjustments, relative-volume rule, calibrated return, 92.5% CatBoost / 7.5% logistic probabilities, 5x reversed size and 87.5% retained size. If stock volatility is in its high training tercile, SPY volatility is above its training median, and signal-day SPY trailing 20-session return is non-positive, subtract 0.025 from BOTH upward- and downward-reversal thresholds. Here cell 5 is the SIX-cell group/regime index (high stock volatility, volatile SPY), not direction cell 5.

| High-stock-volatility / volatile-SPY threshold | Baseline | Selected when SPY 20-session return <= 0 |
|---|---:|---:|
| Up reversal, ordinary relative volume | 49% | **46.5%** |
| Up reversal, high relative volume | 51.5% | **49%** |
| Down reversal, ordinary relative volume | 55% | **52.5%** |
| Down reversal, high relative volume | 57.5% | **55%** |

Other conditions keep the baseline thresholds. This is a 2.5 percentage-point threshold reduction, not a 2.5% reduction in predicted return.
