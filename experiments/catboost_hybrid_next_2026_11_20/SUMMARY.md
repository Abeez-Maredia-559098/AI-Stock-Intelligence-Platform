# CatBoost classifier-assisted hybrid follow-up

Tested 12656 configurations in 14 families; 3 improved directional accuracy AND lowered MAE in EACH period. The named baseline reproduced exactly. Rank qualifiers by total correct calls, then sample-weighted pooled MAE. All evaluation dates are extensively reused; this is exploratory selection, not fresh validation.

| Family | Tested | Joint improvements |
|---|---:|---:|
| Fine confidence, sizes and cap | 5879 | 0 |
| Direction-specific confidence | 1323 | 0 |
| SPY-regime confidence | 1323 | 0 |
| Stock-volatility confidence | 1728 | 0 |
| Single-weekday confidence | 225 | 0 |
| Weekday-group confidence | 576 | 0 |
| **Classifier probability blend** | **540** | **3** |
| Classifier agreement gate | 108 | 0 |
| Own intraday confirmation | 189 | 0 |
| Peer intraday confirmation | 189 | 0 |
| Stock-and-peer confirmation | 189 | 0 |
| SPY-return confirmation | 135 | 0 |
| Calibration-maximum cap multiplier | 72 | 0 |
| Confidence-linked reversal size | 180 | 0 |

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Named classifier-assisted baseline | 616/1116 | 55.20% | 1.135756 | 808/1512 | 53.44% | 1.090690 | 1.109827 |
| CatBoost share 0.9 with Pooled logistic C=1; confidence 0.6; flip 2; keep 0.75 | 617/1116 | 55.29% | 1.135741 | 809/1512 | 53.51% | 1.090343 | 1.109621 |
| CatBoost share 0.9 with Pooled logistic C=1; confidence 0.6; flip 2; keep 1 | 617/1116 | 55.29% | 1.135590 | 809/1512 | 53.51% | 1.090665 | 1.109743 |
| **CatBoost share 0.9 with Pooled logistic C=1; confidence 0.6; flip 3; keep 0.75** | **617/1116** | **55.29%** | **1.135464** | **809/1512** | **53.51%** | **1.090433** | **1.109556** |

## Exact winning rule

Keep the underlying recency-corrected regression forecast r = 0.10 * raw CatBoost regression return + 0.50 * global_bias + 0.125 * ordinary_stock_bias + 0.375 * recency_weighted_stock_bias (40-session half-life). This r is BEFORE the old classifier-reversal step.
Blend the pooled direction probabilities: p_up = 0.90 * CatBoostClassifier p_up + 0.10 * pooled LogisticRegression(C=1) p_up. Both classifier signals were fitted using the pre-calibration training rows in the frozen source experiment. This is a probability average, not a blend of two return forecasts.
Opposite-direction support is p_up when r < 0 and 1-p_up when r > 0. Set cap C to max(abs(r_calibration)), calculated on the earlier calibration rows.
If r != 0, opposite support >= 0.60, and abs(r) <= C, predict -3 * r. Otherwise predict 0.75 * r. The confidence blend, threshold and sizes replace the previous reversal rule; do not apply them to an already reversed forecast.

All three qualifiers have the same directional counts. The 3x/0.75x version wins on lowest pooled MAE. The 2x/0.75x version has lower later-period MAE than the overall winner, but worse earlier-period MAE. There is no single qualifier that dominates all others in every reported metric.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying blend** | **55.29% (617/1116)** | **1.135464** | **53.51% (809/1512)** | **1.090433** |

Versus the named baseline: just 1 extra correct call in EACH period; MAE improvements about 0.000292 and 0.000257 percentage points. These tiny historical gains do not establish statistical significance or fresh-date improvement.
Earlier signal period 2024-11-06 to 2025-08-08: 1116 forecasts, three walk-forward refits. Later 2025-11-05 to 2026-11-05: 1512 forecasts, fixed-fit replay. AAPL, MSFT, NVDA, JPM, XOM, JNJ. Next-session open-to-close target.
Frozen snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. No additional data downloads or model refits were used. The scores do not establish performance across all S&P 500 stocks.
Every candidate: ALL_RESULTS.md / ALL_RESULTS.csv. Best strict qualifier per family: FAMILY_WINNERS.md. Live app models and the original trained artifacts were not changed.
