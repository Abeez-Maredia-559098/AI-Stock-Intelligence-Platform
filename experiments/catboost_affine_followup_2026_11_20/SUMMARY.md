# Follow-up: 10% raw CatBoost plus recalibrated bias

Baseline reproduced exactly. Tested 1586 configurations in 14 families. Strict qualifiers: 65. A qualifier must increase correct calls and lower MAE in EACH period. Winner maximizes total correct calls, then minimizes pooled MAE. Extensively reused dates: exploratory selection only.

| Family | Variants | Joint improvements |
|---|---:|---:|
| Global slope | 10 | 2 |
| Post-calibration size | 6 | 0 |
| Small offset and size | 40 | 2 |
| **Stock bias** | **35** | **1** |
| SPY-regime bias | 35 | 0 |
| Stock/SPY-regime bias | 35 | 0 |
| Mean/median blend | 35 | 3 |
| Recent bias | 140 | 0 |
| Weighted recent bias | 175 | 2 |
| Regime-specific slopes | 49 | 4 |
| Volatility-specific slopes | 125 | 0 |
| Direction plus separate sizes | 720 | 36 |
| Small-forecast direction | 180 | 15 |
| Calibration-selected slope | 1 | 0 |

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Baseline: 10% raw plus global calibration bias | 605/1116 | 54.21% | 1.137441 | 777/1512 | 51.39% | 1.092923 |
| **BEST: 12.5% raw plus 50/50 global/stock bias** | **608/1116** | **54.48%** | **1.136771** | **788/1512** | **52.12%** | **1.092376** |

Winner formula: forecast = 0.125 * raw CatBoost return + 0.5 * global_bias + 0.5 * stock_bias.
Global bias = median over calibration dates of the median across stocks of (actual return - 0.125 * raw calibration return). Stock bias = the selected stock's median calibration residual using that same 0.125 slope. Corrections use pre-evaluation calibration rows only.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying variant** | **54.48% (608/1116)** | **1.136771** | **52.12% (788/1512)** | **1.092376** |

Versus the named baseline: 3 extra correct calls earlier and 11 later; MAE improvements about 0.000670 and 0.000546 percentage points. Versus always-up: 5 extra correct calls earlier and 10 later. Small exploratory gains, without a fresh-validation or statistical-significance claim.
Earlier signal dates: 2024-11-06 to 2025-08-08, 1116 forecasts, three walk-forward refits. Later: 2025-11-05 to 2026-11-05, 1512 forecasts, fixed-fit replay. Six stocks: AAPL, MSFT, NVDA, JPM, XOM, JNJ. Target: next-session open-to-close return.
The named baseline uses the prior frozen canonical-order refit, not the older legacy CatBoost report. Data snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace.
All 1586 candidates and controls are in ALL_RESULTS.md and ALL_RESULTS.csv. Family winners are in FAMILY_WINNERS.md. No live application model or original artifact changed.
