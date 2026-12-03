# Next refinements of the 92.5/7.5 direction-blended hybrid

Tested 20770 alternative configurations in 16 method families. Strict qualifiers: 22. The baseline reproduced exactly. Qualifiers must improve correct calls and MAE in EACH period. Rank qualifiers by total correct calls, then sample-weighted pooled MAE. These are exploratory comparisons on repeatedly reused dates.

| Method family | Tested | Joint improvements |
|---|---:|---:|
| Fine blend/downward cutoff/sizes | 2474 | 0 |
| **Single direction/regime/group cutoff** | **2592** | **13** |
| Paired fine direction-cell cutoffs | 2376 | 0 |
| SPY-momentum-specific confidence | 1944 | 0 |
| Stock-momentum-specific confidence | 1296 | 8 |
| Direction-cell probability blend | 1620 | 0 |
| Paired direction-cell probability blend | 3168 | 0 |
| Three-classifier probability blend | 270 | 0 |
| Log-odds blend and cutoff shift | 270 | 0 |
| Group/regime magnitude-cap multiplier | 378 | 0 |
| Up/down reversal-size asymmetry | 225 | 0 |
| Confidence-excess reversal size | 108 | 0 |
| Joint underlying calibration and hybrid | 3374 | 1 |
| Matched calibration correction: stock volatility | 225 | 0 |
| Matched calibration correction: SPY regime | 225 | 0 |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 |

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Baseline: 92.5/7.5 blend, high/calm downward 55%, flip 6x, keep 0.875x | 624/1116 | 55.91% | 1.132944 | 820/1512 | 54.23% | 1.089152 | 1.107749 |
| **BEST: high/volatile upward confidence 50%, flip 5x, keep 0.875x** | **632/1116** | **56.63%** | **1.131750** | **821/1512** | **54.30%** | **1.088539** | **1.106889** |

## Exact winning policy

The direction blend stays p_up = 0.925 * pooled CatBoostClassifier p_up + 0.075 * pooled LogisticRegression(C=1) p_up.
Keep the same underlying regression forecast r = 0.10 * raw CatBoost regression return + 0.50 * G + 0.125 * S + 0.375 * W. Calibration residuals are actual - 0.10 * raw. G is median daily stock-median residual, S the ordinary stock median residual, and W the weighted stock median residual with 40-session half-life.
Stock groups are learned per stock from training-only terciles of five-session close-to-close volatility, floored at 0.002. SPY is volatile when its signal-date 20-session volatility exceeds its median unique training-date value; otherwise calm.

| Stock-volatility group | SPY regime | Upward-reversal confidence | Downward-reversal confidence |
|---|---|---:|---:|
| Low | Calm | 62.5% | 62.5% |
| Low | Volatile | 62.5% | 62.5% |
| Middle | Calm | 62.5% | 62.5% |
| Middle | Volatile | 60.0% | 60.0% |
| High | Calm | 57.5% | 55.0% |
| High | Volatile | 50.0% | 55.0% |

Only the high-stock-volatility/volatile-SPY upward confidence cutoff changes, from 55% to 50%. Its candidate label's direction cell 11 means group=high, SPY=volatile, reversal=up. The estimated probabilities are classifier outputs, not guarantees of conditional accuracy.
Opposite-direction support is p_up when r < 0 and 1-p_up when r > 0. Let C=max(abs(r_calibration)). If r != 0, support meets the appropriate cutoff and abs(r) <= C, predict -5*r; otherwise predict 0.875*r. Replace the old reversal step; r is the pre-reversal regression forecast.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying policy** | **56.63% (632/1116)** | **1.131750** | **54.30% (821/1512)** | **1.088539** |

The winner added 8 correct calls earlier and 1 later versus the named baseline. MAE reductions are approximately 0.001195 and 0.000613 percentage points. These small historical differences do not establish statistical significance or fresh-date improvements.

## Later-MAE tradeoff among qualifiers

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Lowest later MAE among strict qualifiers: stock minus SPY five-session; cell 5; positive False; shift +0.025; flip 5; keep 0.875 | 625/1116 | 56.00% | 1.132724 | 821/1512 | 54.30% | 1.088466 | 1.107261 |
| **BEST overall by total correct calls, then pooled MAE** | **632/1116** | **56.63%** | **1.131750** | **821/1512** | **54.30%** | **1.088539** | **1.106889** |

The lowest-later-MAE alternative gets 625 earlier calls correct versus the overall winner's 632, while both get 821 later calls correct. It has slightly lower later MAE but higher earlier MAE. No claim is made that the overall winner minimizes every metric separately.
Earlier signal dates 2024-11-06 through 2025-08-08: 1116 forecasts, three walk-forward refits. Later 2025-11-05 through 2026-11-05: 1512 forecasts, fixed-fit replay. AAPL, MSFT, NVDA, JPM, XOM, JNJ. Target: next-session open-to-close return.
Frozen source SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. No additional market data or ML model refits. Some fixed policies recomputed corrections from earlier calibration outcomes. These results do not establish performance across all S&P 500 stocks.
Every candidate: ALL_RESULTS.md / ALL_RESULTS.csv. Best strict qualifier per family: FAMILY_WINNERS.md. The app and original trained artifacts are unchanged.
