# Best strict qualifier per method

Among candidates improving both metrics in each period, maximize total correct calls and then minimize pooled MAE.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Fine group confidence and blend: Confidence 0.615/0.615/0.55; flip 3; keep 1; CB share 0.9 | 622/1116 | 55.73% | 1.134715 | 816/1512 | 53.97% | 1.089960 | 1.108965 |
| Group-specific reversal size — no joint qualifier | — | — | — | — | — | — | — |
| Group-specific retained size — no joint qualifier | — | — | — | — | — | — | — |
| Group-specific probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Direction-specific group thresholds — no joint qualifier | — | — | — | — | — | — | — |
| Direction-specific group thresholds paired: Direction-specific group thresholds: Cells 4/5; shifts -0.025/-0.025; flip 3; keep 1 | 622/1116 | 55.73% | 1.134715 | 815/1512 | 53.90% | 1.090046 | 1.109015 |
| SPY-regime-specific group thresholds: SPY-regime-specific group thresholds: Cell 5; shift -0.025; flip 5; keep 0.75 | 622/1116 | 55.73% | 1.134765 | 816/1512 | 53.97% | 1.090193 | 1.109121 |
| **SPY-regime-specific group thresholds paired: SPY-regime-specific group thresholds: Cells 3/5; shifts -0.025/-0.025; flip 5; keep 0.75** | **623/1116** | **55.82%** | **1.134475** | **816/1512** | **53.97%** | **1.090126** | **1.108959** |
| Weekday-specific group thresholds: Group 2 weekday 1; threshold shift -0.025; flip 5; keep 0.75 | 620/1116 | 55.56% | 1.134395 | 815/1512 | 53.90% | 1.089347 | 1.108477 |
| Group-specific calibration caps — no joint qualifier | — | — | — | — | — | — | — |
| Group-specific disagreement blend — no joint qualifier | — | — | — | — | — | — | — |
| Three-classifier group-gated blend — no joint qualifier | — | — | — | — | — | — | — |
| Volatility-specific raw scales: Raw scale 0.1/0.075/0.075; recency mix 0.75; flip 4; keep 0.75 | 621/1116 | 55.65% | 1.134424 | 814/1512 | 53.84% | 1.090260 | 1.109015 |
| Volatility-matched stock correction — no joint qualifier | — | — | — | — | — | — | — |
| Weekday-matched stock correction — no joint qualifier | — | — | — | — | — | — | — |
