# Stock-volatility hybrid: next refinement batch

Tested 19056 alternatives across 15 families. Strict qualifiers: 198. The named baseline reproduced exactly. A strict qualifier increases correct directions AND lowers MAE in EACH period. Rank qualifiers by total correct calls, then sample-weighted pooled MAE. These dates are repeatedly reused: exploratory comparisons only.

| Method family | Tested | Joint improvements |
|---|---:|---:|
| Fine group confidence and blend | 6299 | 141 |
| Group-specific reversal size | 1125 | 0 |
| Group-specific retained size | 1500 | 0 |
| Group-specific probability blend | 1000 | 0 |
| Direction-specific group thresholds | 432 | 0 |
| Direction-specific group thresholds paired | 1440 | 4 |
| SPY-regime-specific group thresholds | 432 | 3 |
| **SPY-regime-specific group thresholds paired** | **1440** | **42** |
| Weekday-specific group thresholds | 360 | 5 |
| Group-specific calibration caps | 2304 | 0 |
| Group-specific disagreement blend | 768 | 0 |
| Three-classifier group-gated blend | 288 | 0 |
| Volatility-specific raw scales | 1152 | 3 |
| Volatility-matched stock correction | 300 | 0 |
| Weekday-matched stock correction | 216 | 0 |

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Baseline: stock-volatility thresholds 62.5/62.5/57.5%, flip 4x | 618/1116 | 55.38% | 1.134799 | 813/1512 | 53.77% | 1.090320 | 1.109208 |
| **BEST: lower middle/high thresholds in volatile SPY; flip 5x** | **623/1116** | **55.82%** | **1.134475** | **816/1512** | **53.97%** | **1.090126** | **1.108959** |

## Exact winning policy

The 90/10 direction probability blend is unchanged: p_up = 0.90 * pooled CatBoostClassifier p_up + 0.10 * pooled LogisticRegression(C=1) p_up.
Underlying regressor forecast r is unchanged: r = 0.10 * raw CatBoost regression return + 0.50 * G + 0.125 * S + 0.375 * W. All biases use residuals actual - 0.10 * raw calibration return. G is median daily stock-median residual; S is ordinary stock median; W is weighted stock median with 40-session recency half-life.
Stock-volatility groups use each stock's five-session close-to-close volatility terciles learned from pre-calibration training rows, flooring volatility at 0.002. SPY regime uses signal-date 20-session SPY volatility: volatile if strictly above the median of its unique training-date values; calm otherwise.

| Stock volatility group | Calm SPY opposite-confidence threshold | Volatile SPY opposite-confidence threshold |
|---|---:|---:|
| Low | 62.5% | 62.5% |
| Middle | 62.5% | 60.0% |
| High | 57.5% | 55.0% |

Let opposite support be p_up when r < 0 and 1-p_up when r > 0. Let cap C = max(abs(r_calibration)) on the earlier calibration rows.
If r != 0, opposite support meets the group's SPY-specific threshold and abs(r) <= C, forecast -5*r. Otherwise forecast 0.75*r. Replace the old reversal step; do not multiply an already reversed forecast.
The winning label's cells 3 and 5 mean middle-volatility/volatile-SPY and high-volatility/volatile-SPY, respectively. Both cutoffs were reduced by 0.025; other cutoffs are unchanged.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying rule** | **55.82% (623/1116)** | **1.134475** | **53.97% (816/1512)** | **1.090126** |

Versus the named baseline: 5 extra correct calls earlier and 3 later. MAE improvements are approximately 0.000323 and 0.000193 percentage points. These small historical differences are not evidence of statistical significance or improved future performance.
Earlier signal period: 2024-11-06 to 2025-08-08, 1116 forecasts, three walk-forward refits. Later: 2025-11-05 to 2026-11-05, 1512 forecasts, fixed-fit replay. Six stocks: AAPL, MSFT, NVDA, JPM, XOM, JNJ. Next-session open-to-close target.
Source snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. No new market data or ML model refits were used. Some variants recalculated corrections using earlier calibration rows. This does not establish accuracy across the full S&P 500.
Every candidate: ALL_RESULTS.md / ALL_RESULTS.csv. Best qualifier in each family: FAMILY_WINNERS.md. The live app and original trained artifacts are unchanged.
