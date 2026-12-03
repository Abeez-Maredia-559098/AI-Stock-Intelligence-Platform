# Best strict qualifier per family

Within each family, maximize correct calls and then minimize pooled MAE among candidates improving both metrics in each period.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Fine slope/stock-bias blend — no strict qualifier | — | — | — | — | — | — |
| Post-calibration size — no strict qualifier | — | — | — | — | — | — |
| Correction strength plus size — no strict qualifier | — | — | — | — | — | — |
| Global/stock residual quantiles — no strict qualifier | — | — | — | — | — | — |
| Daily-centred stock residuals — no strict qualifier | — | — | — | — | — | — |
| Global/stock mean-median mix — no strict qualifier | — | — | — | — | — | — |
| Dispersion-based stock shrinkage — no strict qualifier | — | — | — | — | — | — |
| Recent stock bias: Recent stock 20d share 0.25; slope 0.075 | 611/1116 | 54.75% | 1.135888 | 793/1512 | 52.45% | 1.091447 |
| Recent global bias — no strict qualifier | — | — | — | — | — | — |
| Recent global and stock bias: Recent both 20d share 0.25; slope 0.075 | 609/1116 | 54.57% | 1.135505 | 800/1512 | 52.91% | 1.091199 |
| **Recency-weighted stock bias: Weighted stock half 40; share 0.75; slope 0.1** | **613/1116** | **54.93%** | **1.136422** | **807/1512** | **53.37%** | **1.091047** |
| Recency-weighted both biases: Weighted both half 20; share 0.5; slope 0.1 | 614/1116 | 55.02% | 1.135794 | 805/1512 | 53.24% | 1.090906 |
| Conditional stock bias: Weekday — no strict qualifier | — | — | — | — | — | — |
| Conditional stock bias: SPY regime — no strict qualifier | — | — | — | — | — | — |
| Conditional stock bias: Stock signal-session direction — no strict qualifier | — | — | — | — | — | — |
| Classifier direction and sizes: CatBoost direction; confidence 0.6; flipped 2; kept 0.75 | 611/1116 | 54.75% | 1.136091 | 791/1512 | 52.31% | 1.090927 |
| Classifier probability tilt — no strict qualifier | — | — | — | — | — | — |
| Calibration-selected parameters — no strict qualifier | — | — | — | — | — | — |
