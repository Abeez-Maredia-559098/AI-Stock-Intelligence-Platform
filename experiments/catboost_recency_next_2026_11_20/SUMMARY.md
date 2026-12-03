# Next refinements of the 40-session recency-weighted CatBoost rule

Tested 7892 alternatives across 16 families; 39 strictly improved directional accuracy and MAE in EACH period. The named baseline reproduced exactly. Selection maximizes total correct calls among qualifiers, then minimizes sample-weighted MAE. Dates have been extensively reused: exploratory results, not fresh validation.

| Family | Tested | Joint improvements |
|---|---:|---:|
| Joint slope/half-life/bias blends | 4949 | 0 |
| Two-half-life stock blend | 162 | 0 |
| Alternative recency curves | 144 | 0 |
| Truncated recency window | 36 | 0 |
| Old-observation weight floor | 36 | 0 |
| Weighted mean/median stock blend | 54 | 0 |
| Weighted stock residual quantile | 90 | 0 |
| Global residual quantile | 120 | 0 |
| Recency-weighted global correction | 60 | 0 |
| Daily-centred weighted stock bias | 12 | 0 |
| Uncertainty-aware recency blend | 15 | 0 |
| Robust bias-deviation cap | 18 | 0 |
| Condition-matched recency: stock volatility | 60 | 0 |
| Condition-matched recency: SPY regime | 60 | 0 |
| Condition-matched recency: weekday | 60 | 1 |
| **Classifier reversal with magnitude cap** | **2016** | **38** |

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Named baseline | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Best regressor-only: weekday boost 2x, expert blend 50%, raw scale 12.5% | 615/1116 | 55.11% | 1.136240 | 809/1512 | 53.51% | 1.091026 |
| **BEST overall: CatBoost direction 65%; flip 2x; keep 0.75x; calibration-max cap** | **616/1116** | **55.20%** | **1.135756** | **808/1512** | **53.44%** | **1.090690** |

## Exact hybrid winner
First calculate the named baseline r = 0.10 * raw_return + 0.50 * G + 0.125 * S + 0.375 * W. Calibration residuals are actual - 0.10 * raw. G is the median daily stock-median residual; S is the ordinary stock residual median; W is the stock residual weighted median with a 40-session half-life.
Use the pooled CatBoost direction classifier already trained on the same pre-calibration training rows. Its probability is p_up. Support for the opposite direction is p_up when r < 0 and 1 - p_up when r > 0.
Set C to the maximum absolute named-baseline forecast on the calibration rows. If r is nonzero, opposite support >= 0.65, and abs(r) <= C, predict -2 * r. Otherwise predict 0.75 * r.
This is a regressor/classifier hybrid, not a pure change to the bias estimator. The cap is not removed at q=1: it is the calibration maximum, which may exclude more extreme evaluation forecasts.

## Regressor-only alternative
Recompute calibration errors at raw scale 0.125. Use G and S at that scale and W as the 40-session stock weighted median. Also calculate W_day using those same recency weights multiplied by 2 for calibration signal dates matching the evaluated signal weekday.
Prediction = 0.125 * raw + 0.50 * G + 0.125 * S + 0.1875 * W + 0.1875 * W_day. Weekdays are known at prediction time; only earlier calibration outcomes enter the weighted medians.

The two qualifying approaches both get 1424/2628 directions correct in total. The hybrid gets one more earlier and one fewer later than the regressor-only alternative. It ranks first because both its MAEs are lower; it does not dominate the alternative's directional accuracy in both periods.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST overall hybrid** | **55.20% (616/1116)** | **1.135756** | **53.44% (808/1512)** | **1.090690** |

Hybrid versus named baseline: 3 extra correct calls earlier, 1 later; MAE reductions about 0.000666 and 0.000357 percentage points. These are small gains on reused dates. No fresh-validation or statistical-significance claim is made.
Earlier signal dates: 2024-11-06 through 2025-08-08, 1116 forecasts, three walk-forward refits. Later: 2025-11-05 through 2026-11-05, 1512 forecasts, fixed-fit replay. AAPL, MSFT, NVDA, JPM, XOM, JNJ. Target: next-session open-to-close return.
Frozen data SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. No refits or new market data were used in this search. Historical scores do not establish performance across all S&P 500 stocks.
All individual results: ALL_RESULTS.md and ALL_RESULTS.csv. Best qualifier per family: FAMILY_WINNERS.md. Neither the app's active model nor the original trained artifact changed.
