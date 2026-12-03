# Corrected pooled CatBoost experiment summary

Tested 367 alternative configurations in 14 families on identical six-stock rows. Strict qualifiers: 91. A strict qualifier must increase correct directions AND reduce MAE in EACH historical period. Among qualifiers the best has most total correct directions, then lowest sample-weighted MAE.

Earlier: 2024-11-06–2025-08-08, 1116 forecasts, three refits. Later: 2025-11-05–2026-11-05, 1512 forecasts, fixed-fit replay. All dates are repeatedly reused; this is exploratory selection, not fresh validation.

| Family | Alternatives | Strict qualifiers |
|---|---:|---:|
| Global shrinkage | 4 | 0 |
| Bias strength | 35 | 0 |
| Stock-median bias | 20 | 19 |
| Mean-bias | 20 | 0 |
| SPY-regime bias | 20 | 10 |
| Stock/SPY-regime bias | 20 | 11 |
| Recent | 80 | 0 |
| Weighted-median | 40 | 0 |
| Validation-tuned | 1 | 0 |
| **Affine (overall best)** | 7 | 3 |
| CatBoost direction | 30 | 10 |
| Pooled logistic C=0.1 | 30 | 10 |
| Pooled logistic C=1 | 30 | 6 |
| Stock logistic | 30 | 22 |

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Baseline: corrected pooled CatBoost | 547/1116 | 49.01% | 1.143546 | 737/1512 | 48.74% | 1.101586 |
| **Best regressor-only: Affine slope 0.1 with calibrated intercept** | **605/1116** | **54.21%** | **1.137441** | **777/1512** | **51.39%** | **1.092923** |

Best regressor-only candidate: ['Affine slope 0.1 with calibrated intercept', [[1.1374413065592854, 605, 1116], [1.09292267518065, 777, 1512]]]
Best overall candidate: ['Affine slope 0.1 with calibrated intercept', [[1.1374413065592854, 605, 1116], [1.09292267518065, 777, 1512]]]

Classifier-assisted variants are hybrids: they take direction from an added model and magnitude from the corrected CatBoost regressor.
The original trained model and the application's active artifacts were not modified.
All individual results are in ALL_RESULTS.md; data and forecasts are frozen in data_snapshot.joblib and forecast_contexts.joblib.

## Baseline reproducibility and simple controls

Baseline audit: this run refits the named algorithm on the current frozen snapshot, with the application's sorted pool symbols. It does NOT reproduce the older report's later baseline (1.0986 pp MAE, 51.32% direction). The refitted baseline here is 1.101586 pp and 48.74%; do not treat the two reports as identical-baseline replications. The unsorted preliminary run is preserved separately and excluded from winner selection.

| Control / candidate | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | Not a magnitude forecast | 51.46% (778/1512) | Not a magnitude forecast |
| Zero-return forecast | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying variant: 0.10 raw scale + recalibrated offset** | **54.21% (605/1116)** | **1.137441** | **51.39% (777/1512)** | **1.092923** |

The winner beats always-up by two calls earlier and loses by one call later. Its later MAE is only about 0.000005 percentage points below the zero-return control. This is not sufficient evidence of a useful generalizing advantage.

Winner formula: prediction = 0.10 * raw CatBoost return + median_daily(median_stock(actual calibration return - 0.10 * raw calibration return)). This recomputes the offset after scaling; it is not merely multiplying the old corrected forecast by 0.10.

367 distinct configurations were rerun using canonical app pool ordering. The preliminary noncanonical-order pass is retained in preliminary_input_order and is not part of the 367 canonical result rows. The live model and original trained artifact are unchanged.
