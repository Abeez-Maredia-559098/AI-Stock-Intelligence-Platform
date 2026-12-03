# Best strict qualifier per method

Only probability blending qualified. Other families are explicitly marked as having no strict improvement in both periods.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Fine confidence, sizes and cap — no joint qualifier | — | — | — | — | — | — | — |
| Direction-specific confidence — no joint qualifier | — | — | — | — | — | — | — |
| SPY-regime confidence — no joint qualifier | — | — | — | — | — | — | — |
| Stock-volatility confidence — no joint qualifier | — | — | — | — | — | — | — |
| Single-weekday confidence — no joint qualifier | — | — | — | — | — | — | — |
| Weekday-group confidence — no joint qualifier | — | — | — | — | — | — | — |
| **Classifier probability blend: CatBoost share 0.9 with Pooled logistic C=1; confidence 0.6; flip 3; keep 0.75** | **617/1116** | **55.29%** | **1.135464** | **809/1512** | **53.51%** | **1.090433** | **1.109556** |
| Classifier agreement gate — no joint qualifier | — | — | — | — | — | — | — |
| Own intraday confirmation — no joint qualifier | — | — | — | — | — | — | — |
| Peer intraday confirmation — no joint qualifier | — | — | — | — | — | — | — |
| Stock-and-peer confirmation — no joint qualifier | — | — | — | — | — | — | — |
| SPY-return confirmation — no joint qualifier | — | — | — | — | — | — | — |
| Calibration-maximum cap multiplier — no joint qualifier | — | — | — | — | — | — | — |
| Confidence-linked reversal size — no joint qualifier | — | — | — | — | — | — | — |
