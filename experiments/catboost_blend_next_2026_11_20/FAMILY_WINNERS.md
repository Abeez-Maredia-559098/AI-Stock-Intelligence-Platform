# Best strict qualifier per method

Select on total correct calls, then pooled MAE, among candidates strictly improving both metrics in each period.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Fine blend/confidence/sizes — no joint qualifier | — | — | — | — | — | — | — |
| Direction-specific confidence — no joint qualifier | — | — | — | — | — | — | — |
| SPY-regime confidence — no joint qualifier | — | — | — | — | — | — | — |
| **Stock-volatility confidence: Confidence low/mid/high 0.625/0.625/0.575; flip 4; keep 0.75** | **618/1116** | **55.38%** | **1.134799** | **813/1512** | **53.77%** | **1.090320** | **1.109208** |
| Weekday confidence: Weekday 2 confidence 0.55; flip 2; keep 0.75 | 619/1116 | 55.47% | 1.135314 | 812/1512 | 53.70% | 1.090333 | 1.109434 |
| SPY-regime probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Volatility-specific probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Direction-specific probability blend: CB share up/down 0.9/1; confidence 0.6; flip 4; keep 0.75 | 618/1116 | 55.38% | 1.134353 | 810/1512 | 53.57% | 1.090355 | 1.109039 |
| Three-classifier probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Log-odds probability averaging — no joint qualifier | — | — | — | — | — | — | — |
| Disagreement-specific blending: Disagreement CB share 0.85; confidence 0.6; flip 3; keep 0.75 | 618/1116 | 55.38% | 1.135327 | 810/1512 | 53.57% | 1.090418 | 1.109489 |
| Confidence-linked reversal size — no joint qualifier | — | — | — | — | — | — | — |
| Confirmation gate: Own-stock — no joint qualifier | — | — | — | — | — | — | — |
| Confirmation gate: Peer — no joint qualifier | — | — | — | — | — | — | — |
| Confirmation gate: Own-and-peer — no joint qualifier | — | — | — | — | — | — | — |
| Joint bias calibration and hybrid gate — no joint qualifier | — | — | — | — | — | — | — |
