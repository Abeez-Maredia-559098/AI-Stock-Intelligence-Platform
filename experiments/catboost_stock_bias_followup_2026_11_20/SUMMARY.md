# CatBoost stock-bias follow-up summary

Tested 2716 alternatives in 18 families. Strict qualifiers: 67. The named baseline reproduced exactly. Qualifiers must improve correct-call count and MAE in EACH period. Rank qualifiers by total correct calls, then pooled MAE. These are exploratory selections on repeatedly reused dates.

| Family | Tested | Joint improvements |
|---|---:|---:|
| Fine slope/stock-bias blend | 860 | 0 |
| Post-calibration size | 7 | 0 |
| Correction strength plus size | 24 | 0 |
| Global/stock residual quantiles | 146 | 0 |
| Daily-centred stock residuals | 30 | 0 |
| Global/stock mean-median mix | 124 | 0 |
| Dispersion-based stock shrinkage | 25 | 0 |
| Recent stock bias | 100 | 3 |
| Recent global bias | 100 | 0 |
| Recent global and stock bias | 100 | 6 |
| **Recency-weighted stock bias** | **75** | **24** |
| Recency-weighted both biases | 75 | 21 |
| Conditional stock bias: Weekday | 5 | 0 |
| Conditional stock bias: SPY regime | 5 | 0 |
| Conditional stock bias: Stock signal-session direction | 5 | 0 |
| Classifier direction and sizes | 960 | 13 |
| Classifier probability tilt | 72 | 0 |
| Calibration-selected parameters | 3 | 0 |

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Baseline: 12.5% raw plus 50/50 global-stock bias | 608/1116 | 54.48% | 1.136771 | 788/1512 | 52.12% | 1.092376 |
| **BEST: 10% raw; 40-session stock-bias half-life; 75% weighted-stock blend** | **613/1116** | **54.93%** | **1.136422** | **807/1512** | **53.37%** | **1.091047** |

## Exact winning rule

Use calibration residual e = actual return - 0.10 * raw CatBoost return.
Global bias G = median across calibration dates of the median residual across stocks.
Ordinary stock bias S = median of that stock's calibration residuals.
Weighted stock bias W = weighted median of that stock's calibration residuals, using weights 2^(-session_age / 40). Session age is measured over the common calibration signal dates; it is not calendar-day age.
Forecast = 0.10 * raw return + 0.50 * G + 0.125 * S + 0.375 * W.
Equivalently: retain a 50/50 global/stock correction; inside the stock half, use 25% ordinary median and 75% recency-weighted median. Both corrections are recomputed for the new 0.10 raw scale.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | Not a magnitude forecast | 51.46% (778/1512) | Not a magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying rule** | **54.93% (613/1116)** | **1.136422** | **53.37% (807/1512)** | **1.091047** |

Compared with the named baseline: 5 extra correct calls earlier and 19 later; MAE reductions about 0.000349 and 0.001330 percentage points. Compared with always-up: 10 extra correct calls earlier and 29 later. These small historical gains are not evidence of statistical significance or fresh-date performance.
Earlier signal dates 2024-11-06 to 2025-08-08: 1116 forecasts across three walk-forward refits. Later 2025-11-05 to 2026-11-05: 1512 fixed-fit replay forecasts. AAPL, MSFT, NVDA, JPM, XOM, JNJ; next-session open-to-close target.
Frozen snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. This is the canonical snapshot used in the last experiment, not a fresh replication of the legacy CatBoost report.
All individual scores: ALL_RESULTS.md / ALL_RESULTS.csv. Best joint qualifier per family: FAMILY_WINNERS.md. No application model or original trained artifact was changed.
