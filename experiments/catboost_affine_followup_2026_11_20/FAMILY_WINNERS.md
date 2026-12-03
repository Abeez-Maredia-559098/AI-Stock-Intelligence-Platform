# Best strict qualifier in each family

Each row is selected within its family by total correct calls, then pooled MAE, subject to improvement in BOTH metrics in EACH period.

| Model | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Global slope: Global raw slope 0.09 | 609/1116 | 54.57% | 1.137440 | 778/1512 | 51.46% | 1.092862 |
| Post-calibration size — no joint qualifier | — | — | — | — | — | — |
| Small offset and size: Offset +0.0001; size 0.75 | 608/1116 | 54.48% | 1.137219 | 778/1512 | 51.46% | 1.092609 |
| **Stock bias: Stock bias share 0.5; slope 0.125** | **608/1116** | **54.48%** | **1.136771** | **788/1512** | **52.12%** | **1.092376** |
| SPY-regime bias — no joint qualifier | — | — | — | — | — | — |
| Stock/SPY-regime bias — no joint qualifier | — | — | — | — | — | — |
| Mean/median blend: Mean bias share 1; slope 0.1 | 607/1116 | 54.39% | 1.137325 | 780/1512 | 51.59% | 1.092890 |
| Recent bias — no joint qualifier | — | — | — | — | — | — |
| Weighted recent bias: Bias half-life 40; share 0.1; slope 0.075 | 607/1116 | 54.39% | 1.137406 | 778/1512 | 51.46% | 1.092730 |
| Regime-specific slopes: Raw slope calm/hot 0.025/0.075 | 608/1116 | 54.48% | 1.137263 | 778/1512 | 51.46% | 1.092736 |
| Volatility-specific slopes — no joint qualifier | — | — | — | — | — | — |
| Direction plus separate sizes: Pooled logistic C=0.1; confidence 0.575; flip size 2; keep size 0.75 | 608/1116 | 54.48% | 1.137264 | 781/1512 | 51.65% | 1.092285 |
| Small-forecast direction: Pooled logistic C=1; confidence 0.6; size cap quantile 0.75; flip size 1.5 | 608/1116 | 54.48% | 1.137058 | 780/1512 | 51.59% | 1.092638 |
| Calibration-selected slope — no joint qualifier | — | — | — | — | — | — |
