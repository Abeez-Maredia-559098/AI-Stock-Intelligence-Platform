# Refinements of upward-only SPY momentum confidence with 6x reversal

Tested 109522 alternatives across 38 families; 9 strict qualifiers. Baseline reproduced within 1e-12 on frozen inputs.

Strict qualifier: higher directional accuracy and lower MAE in each period. Rank qualifiers by total correct directions, then pooled MAE. This does not mean lowest MAE among every tested candidate.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Current baseline | 638/1116 | 57.1685% | 1.130522004 | 832/1512 | 55.0265% | 1.086792516 |
| **BEST: Raw 0.1; half 40; recency mix 0.75; global share 0.45; flip 6; keep 1** | **639/1116** | **57.2581%** | **1.130359414** | **833/1512** | **55.0926%** | **1.086548850** |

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
| **Joint underlying calibration and hybrid** | **3374** | **4** | **639** | **1.130359** | **833** | **1.086549** |
| Matched calibration correction: stock volatility | 225 | 0 | - | - | - | - |
| Matched calibration correction: SPY regime | 225 | 0 | - | - | - | - |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 | - | - | - | - |
| Three-cell confidence adjustments | 10560 | 0 | - | - | - | - |
| Observed-volume confidence | 1296 | 2 | 639 | 1.130304 | 833 | 1.086658 |
| Range-to-volatility confidence | 1296 | 0 | - | - | - | - |
| Five-peer intraday-breadth confidence | 864 | 0 | - | - | - | - |
| Fixed probability temperature | 189 | 0 | - | - | - | - |
| Volume percentile and directional adjustments | 21167 | 0 | - | - | - | - |
| Additional volume-conditioned cell adjustment | 3240 | 3 | 639 | 1.130304 | 833 | 1.086658 |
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

Selection uses repeatedly reused historical periods. These are exploratory results subject to multiple-testing and selection bias, not independent validation. No claim of all-S&P-500 performance. No live frontend/backend changes or new training/data downloads.

Snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace

## Exact selected configuration

Keep the 92.5% CatBoost / 7.5% logistic direction probabilities; relative-volume adjustment; original three confidence shifts; and upward-only 2.5 percentage-point reduction for high-stock/high-SPY volatility when SPY 20-session return <= -0.5%. Keep 6x reversed size.

Change global-versus-stock bias weighting from 50/50 to 45/55. The stock bias remains 25% ordinary stock-median calibration residual and 75% recency-weighted stock-median residual, with 40-session half-life. Raw prediction scale stays 10%. Change retained size from 93.75% to 100%.

For calibration residual e = actual return - 0.1 * raw prediction, define G as median across dates of the daily cross-stock median residual, S as the stock median residual, and W as the stock weighted median residual (weights 2^(-age/40), age in common calibration sessions). New underlying return r = 0.1*raw + 0.45*G + 0.1375*S + 0.4125*W. Recompute direction-dependent thresholds from the sign of this new r and the magnitude guard from its calibration predictions. Final return is -6*r when the reversal rule passes, otherwise r.

There are nine qualifying configurations, including duplicate forecasts from overlapping volume-rule families; nine is not a count of independent model discoveries. All nine have the same 639/1116 earlier and 833/1512 later correct counts. The selected winner has lowest pooled MAE among these qualifiers, not the lowest MAE in each period individually.
