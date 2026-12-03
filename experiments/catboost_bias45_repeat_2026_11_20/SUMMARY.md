# Refinements of 45/55 bias and full retained forecast baseline

Tested 6683 alternatives across 4 families; 0 strict qualifiers. Baseline reproduced within 1e-12 on frozen inputs.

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
| Robust residual quantile calibration | 5103 | 0 | - | - | - | - |
| Winsorized mean and median calibration blend | 540 | 0 | - | - | - | - |
| Volatility-cell additive calibration offsets | 540 | 0 | - | - | - | - |
| SPY-regime additive calibration offsets | 500 | 0 | - | - | - | - |

Selection uses repeatedly reused historical periods. These are exploratory results subject to multiple-testing and selection bias, not independent validation. No claim of all-S&P-500 performance. No live frontend/backend changes or new training/data downloads.

Snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace

No candidate improved both metrics in both periods; retain the current baseline.
