# Results: continuation from calm-middle confirmation cutoffs and 6x reversal size

**Retained model: the requested baseline. No alternative strictly increased directional accuracy and decreased MAE in BOTH historical periods.** Three repeated search stages were completed; this was a finite search, not an exhaustive or unlimited one.

| Search family | Variants | Strict qualifiers |
|---|---:|---:|
| Finer single/paired confirmation cutoffs and reversal size | 7,344 | 0 |
| Confidence by stock-volatility group and reversal size | 648 | 0 |
| Confidence by reversal direction and reversal size | 147 | 0 |
| Group confidence plus group-specific reversal size | 5,832 | 0 |
| Combined cutoff, group confidence and reversal size | 89,424 | 0 |
| Own/peer blend, caps, inverse-volatility weight, unusual-peer weighting and reversal size | 11,250 | 0 |
| **Total** | **114,645** | **0** |

The retained baseline uses -0.175 upward and +0.100 downward confirmation cutoffs for middle-volatility stocks on calm SPY days. On volatile SPY days the middle cutoffs remain -0.15 upward and +0.075 downward. Calm-SPY downward reversals outside the middle group retain -0.25. Other confirmation cutoffs remain zero. Classifier confidence remains 55%. Reversed forecast magnitude is 6x the original calibrated/shrunk Ridge forecast.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| **RETAINED BEST UNDER JOINT REQUIREMENT: baseline** | **629/1116** | **56.36%** | **1.134446** | **825/1512** | **54.56%** | **1.090232** |
| Most correct predictions overall: up confidence 50%, down 55%, 8x | 620/1116 | 55.56% | 1.136332 | 839/1512 | 55.49% | 1.089227 |
| Lowest pooled MAE: low/middle/high confidence 56%/54%/55%, 8x | 626/1116 | 56.09% | 1.134542 | 830/1512 | 54.89% | 1.088684 |

The two alternatives above are tradeoffs, not qualifying winners: both worsen earlier accuracy and MAE. No production model was changed.

Earlier sample: 2024-11-06 through 2025-08-08 signal dates, three walk-forward refits. Later sample: 2025-11-05 through 2026-11-05, fixed-fit replay. Six stocks: AAPL, MSFT, NVDA, JPM, XOM, JNJ. Prediction target: next-session open-to-close return. Baseline reproduced exactly before each search. Winner criterion requires strictly higher correct count and strictly lower MAE in each period, then ranks by total correct predictions and pooled MAE.

Full results:
- ALL_RESULTS.md: all 13,971 initial alternatives, baseline bold.
- COMBINED_RESULTS.csv: all 89,424 combined alternatives, retained baseline marked BEST.
- SIGNAL_RESULTS.csv: all 11,250 signal alternatives, retained baseline marked BEST.
- results.json and matched_contexts.npz preserve the initial scores and matched forecast context; the three Python experiment scripts reproduce the searches using project data.

All periods have been extensively reused for model selection. These are exploratory historical comparisons, not fresh validation. Small differences should not be presented as reliable improvements on unseen data.
