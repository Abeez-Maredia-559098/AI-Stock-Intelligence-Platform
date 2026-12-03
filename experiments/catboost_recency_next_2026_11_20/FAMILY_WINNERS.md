# Best qualifying configuration in each family

Select only candidates improving both metrics in each period; rank by total correct calls, then pooled MAE.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Joint slope/half-life/bias blends — no joint qualifier | — | — | — | — | — | — |
| Two-half-life stock blend — no joint qualifier | — | — | — | — | — | — |
| Alternative recency curves — no joint qualifier | — | — | — | — | — | — |
| Truncated recency window — no joint qualifier | — | — | — | — | — | — |
| Old-observation weight floor — no joint qualifier | — | — | — | — | — | — |
| Weighted mean/median stock blend — no joint qualifier | — | — | — | — | — | — |
| Weighted stock residual quantile — no joint qualifier | — | — | — | — | — | — |
| Global residual quantile — no joint qualifier | — | — | — | — | — | — |
| Recency-weighted global correction — no joint qualifier | — | — | — | — | — | — |
| Daily-centred weighted stock bias — no joint qualifier | — | — | — | — | — | — |
| Uncertainty-aware recency blend — no joint qualifier | — | — | — | — | — | — |
| Robust bias-deviation cap — no joint qualifier | — | — | — | — | — | — |
| Condition-matched recency: stock volatility — no joint qualifier | — | — | — | — | — | — |
| Condition-matched recency: SPY regime — no joint qualifier | — | — | — | — | — | — |
| Condition-matched recency: weekday: weekday boost 2; expert share 0.5; slope 0.125 | 615/1116 | 55.11% | 1.136240 | 809/1512 | 53.51% | 1.091026 |
| **Classifier reversal with magnitude cap: CatBoost direction; confidence 0.65; flip 2; keep 0.75; cap q 1** | **616/1116** | **55.20%** | **1.135756** | **808/1512** | **53.44%** | **1.090690** |
