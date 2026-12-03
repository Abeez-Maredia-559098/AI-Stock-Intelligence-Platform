# Follow-up to the 90/10 CatBoost-logistic hybrid

Tested 16691 configurations in 16 method families. Strict qualifiers: 31. The baseline reproduced exactly. A qualifier must increase correct calls AND lower MAE in EACH period. Rank qualifiers by total correct calls, then pooled MAE. These are exploratory selections on extensively reused dates.

| Method family | Tested | Joint improvements |
|---|---:|---:|
| Fine blend/confidence/sizes | 2969 | 0 |
| Direction-specific confidence | 324 | 0 |
| SPY-regime confidence | 324 | 0 |
| **Stock-volatility confidence** | **576** | **26** |
| Weekday confidence | 225 | 1 |
| SPY-regime probability blend | 864 | 0 |
| Volatility-specific probability blend | 1000 | 0 |
| Direction-specific probability blend | 864 | 3 |
| Three-classifier probability blend | 576 | 0 |
| Log-odds probability averaging | 180 | 0 |
| Disagreement-specific blending | 216 | 1 |
| Confidence-linked reversal size | 96 | 0 |
| Confirmation gate: Own-stock | 126 | 0 |
| Confirmation gate: Peer | 126 | 0 |
| Confirmation gate: Own-and-peer | 126 | 0 |
| Joint bias calibration and hybrid gate | 8099 | 0 |

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Baseline: 90/10 blend; 60% confidence; flip 3x; keep 0.75x | 617/1116 | 55.29% | 1.135464 | 809/1512 | 53.51% | 1.090433 | 1.109556 |
| **BEST: low/middle/high confidence 62.5%/62.5%/57.5%; flip 4x; keep 0.75x** | **618/1116** | **55.38%** | **1.134799** | **813/1512** | **53.77%** | **1.090320** | **1.109208** |

## Exact winner

Underlying forecast r is unchanged: r = 0.10 * raw CatBoost regression return + 0.50 * G + 0.125 * S + 0.375 * W. Calibration residuals are actual - 0.10 * raw. G is median daily stock-median error; S is ordinary stock median error; W is stock weighted-median error with a 40-session half-life.
Direction probability is unchanged: p_up = 0.90 * pooled CatBoostClassifier p_up + 0.10 * pooled LogisticRegression(C=1) p_up.
For each stock, learn volatility tercile boundaries from its pre-calibration training rows using five-session close-to-close volatility floored at 0.002. Apply these boundaries to the stock's observed signal-session volatility, using the same floor. This is stock-relative volatility, not the SPY market regime.
Use opposite-direction support >= 0.625 in the low or middle stock-volatility group, or >= 0.575 in the high group. Support is p_up if r < 0 and 1-p_up if r > 0.
Let C be max(abs(r_calibration)) on the pre-evaluation calibration rows. If r != 0, opposite support meets the group's threshold and abs(r) <= C, forecast -4*r. Otherwise forecast 0.75*r. Replace the previous reversal rule; do not multiply an already reversed forecast.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying rule** | **55.38% (618/1116)** | **1.134799** | **53.77% (813/1512)** | **1.090320** |

Versus the baseline: 1 extra correct call earlier and 4 later; MAE reductions about 0.000665 and 0.000113 percentage points. The historical gains are small. No significance, fresh-validation, or live-performance claim is made.
Earlier signal period 2024-11-06 to 2025-08-08: 1116 forecasts, three walk-forward refits. Later 2025-11-05 to 2026-11-05: 1512 forecasts, fixed-fit replay. Six stocks: AAPL, MSFT, NVDA, JPM, XOM, JNJ. Target: next-session open-to-close return.
Frozen snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. No model refits or additional market data. These results do not establish performance across all S&P 500 stocks.
All candidates and controls: ALL_RESULTS.md / ALL_RESULTS.csv. Best per method: FAMILY_WINNERS.md. The application's active models and original trained artifacts are unchanged.
