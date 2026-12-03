# Best strict qualifier per method

Only candidates increasing accuracy and lowering MAE in EACH period qualify; rank by total correct calls, then pooled MAE.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Fine blend/upward cutoff/sizes — no joint qualifier | — | — | — | — | — | — | — |
| Single direction/regime/group cutoff — no joint qualifier | — | — | — | — | — | — | — |
| Paired fine direction-cell cutoffs — no joint qualifier | — | — | — | — | — | — | — |
| SPY-momentum-specific confidence — no joint qualifier | — | — | — | — | — | — | — |
| Stock-momentum-specific confidence — no joint qualifier | — | — | — | — | — | — | — |
| Direction-cell probability blend: Probability direction cell 11; CB share 0.875; flip 5; keep 0.875 | 633/1116 | 56.72% | 1.131737 | 823/1512 | 54.43% | 1.088235 | 1.106709 |
| Paired direction-cell probability blend: Probability directions 5/11; shares 0.85/0.85; flip 5 | 633/1116 | 56.72% | 1.131737 | 823/1512 | 54.43% | 1.088315 | 1.106755 |
| Three-classifier probability blend — no joint qualifier | — | — | — | — | — | — | — |
| Log-odds blend and cutoff shift — no joint qualifier | — | — | — | — | — | — | — |
| Group/regime magnitude-cap multiplier — no joint qualifier | — | — | — | — | — | — | — |
| Up/down reversal-size asymmetry — no joint qualifier | — | — | — | — | — | — | — |
| Confidence-excess reversal size — no joint qualifier | — | — | — | — | — | — | — |
| Joint underlying calibration and hybrid: Raw 0.1; half 40; recency mix 0.7; global share 0.45; flip 5; keep 0.875 | 633/1116 | 56.72% | 1.131732 | 822/1512 | 54.37% | 1.088505 | 1.106861 |
| Matched calibration correction: stock volatility — no joint qualifier | — | — | — | — | — | — | — |
| Matched calibration correction: SPY regime — no joint qualifier | — | — | — | — | — | — | — |
| Matched calibration correction: joint stock/SPY regime — no joint qualifier | — | — | — | — | — | — | — |
| Three-cell confidence adjustments — no joint qualifier | — | — | — | — | — | — | — |
| **Observed-volume confidence: volume_ratio_20d; q 0.75; cell 5; high True; shift +0.025; flip 6; keep 0.875** | **633/1116** | **56.72%** | **1.131653** | **823/1512** | **54.43%** | **1.087821** | **1.106435** |
| Range-to-volatility confidence — no joint qualifier | — | — | — | — | — | — | — |
| Five-peer intraday-breadth confidence — no joint qualifier | — | — | — | — | — | — | — |
| Fixed probability temperature — no joint qualifier | — | — | — | — | — | — | — |
