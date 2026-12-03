
### Repeated continuation: own-stock and peer confirmation signals

Tested 11250 signal-and-size combinations. Standardized own/peer intraday moves clipped at 1, 1.5, 2, 2.5, 3 or 4; inverse-volatility peer-weight power 0, 0.5, 1, 1.5 or 2; calm exponential strength 0, 0.25, 0.45, 0.6 or 0.8; volatile strength 0, 0.15, 0.3, 0.45 or 0.6; own-stock share 0.25, 0.4, 0.5, 0.6 or 0.75; reversed size 4x, 6x or 8x. The ordinary peer median is retained. Confirmation cutoffs and confidence are the named baseline. Strict qualifiers: 0. Full table: experiments/confirmation_cutoff_2026_11_20_continuation/SIGNAL_RESULTS.csv; BEST column highlights the winner. Same reused dates; exploratory selection only.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| **Baseline** | **629/1116** | **56.36%** | **1.134446** | **825/1512** | **54.56%** | **1.090232** |
