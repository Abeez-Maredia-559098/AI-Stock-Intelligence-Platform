# Best strict qualifier per method

Rank by total correct calls, then pooled MAE, after requiring improvement of both metrics in each period.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Fine blend/downward cutoff/sizes — no joint qualifier | — | — | — | — | — | — | — |
| **Single direction/regime/group cutoff: Direction cell 11; shift -0.05; flip 5; keep 0.875; CB share 0.925** | **632/1116** | **56.63%** | **1.131750** | **821/1512** | **54.30%** | **1.088539** | **1.106889** |
| Paired fine direction-cell cutoffs — no joint qualifier | — | — | — | — | — | — | — |
| SPY-momentum-specific confidence — no joint qualifier | — | — | — | — | — | — | — |
| Stock-momentum-specific confidence: stock minus SPY five-session; cell 5; positive False; shift +0.025; flip 7; keep 0.875 | 625/1116 | 56.00% | 1.132165 | 821/1512 | 54.30% | 1.088638 | 1.107122 |
| Direction-cell probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Paired direction-cell probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Three-classifier probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Log-odds blend and cutoff shift — no joint qualifier | — | — | — | — | — | — | — |
| Group/regime magnitude-cap multiplier — no joint qualifier | — | — | — | — | — | — | — |
| Up/down reversal-size asymmetry — no joint qualifier | — | — | — | — | — | — | — |
| Confidence-excess reversal size — no joint qualifier | — | — | — | — | — | — | — |
| Joint underlying calibration and hybrid: Raw 0.08; half 40; recency mix 0.6; global share 0.45; flip 6; keep 0.875 | 625/1116 | 56.00% | 1.132808 | 821/1512 | 54.30% | 1.089056 | 1.107636 |
| Matched calibration correction: stock volatility — no joint qualifier | — | — | — | — | — | — | — |
| Matched calibration correction: SPY regime — no joint qualifier | — | — | — | — | — | — | — |
| Matched calibration correction: joint stock/SPY regime — no joint qualifier | — | — | — | — | — | — | — |
