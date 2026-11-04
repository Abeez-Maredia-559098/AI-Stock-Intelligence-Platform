# Risk Indicators

Legacy directional checklist reference. The current page and ranking now use
[investment risk measures](INVESTMENT_RISK.md), not these Rise/Fall setup scores.

Rise and Fall Indicators share completed Yahoo price/volume history and 12 scan
workers. SPY and sector ETF inputs are shared for ten minutes; missing benchmark
bars are not filled. Sectors come from the existing Wikipedia constituent list.
Financial and announcement context comes exclusively from SEC.gov.

## Strength score

| Factor | Rule in the selected direction | Points |
| --- | --- | --- |
| Directional volume | Three-session average volume on upward/downward closes >= 1.5x preceding 20-session average; latest close in top/bottom 40% of daily range | 20 |
| Momentum | Five-session directional return >= one prior-volatility unit (20-session daily standard deviation times sqrt(5)) | 20 |
| Break | Above/below prior 20-session closing high/low by >= 0.2 prior daily volatility units | 20 |
| Market | Five-session outperformance/underperformance against SPY | 15 |
| Sector | Five-session outperformance/underperformance against the sector ETF | 15 |
| Confirmation | Three core conditions also met in the preceding session | 10 |

Missing inputs remain unknown, contribute no points, and reduce coverage. Score
is not a probability. Early means the three core conditions hold today; confirmed
means they also held yesterday. Incomplete/stale inputs are excluded. Strong is
75+ points with 85+ coverage, moderate 50+, and limited otherwise. Partial scores
can exist without an early/confirmed signal.

## Historical validation

Fixed rules use up to 1,260 sessions. First 70% is development context; final 30%
is a chronological holdout, also shown in two purged folds. Rise and fall are
evaluated independently over five and ten sessions. Close-to-close outcomes
require every intervening close and do not overlap within a horizon/fold.
Unsettled outcomes are excluded. Outcomes never influence today's score.

Reports show counts, correct-direction rates, failures, a same-stock holdout
baseline, average and direction-aligned returns, worst aligned returns, and a
20-basis-point illustrative round-trip cost deduction. Fall results are direction
measures, not executable short returns; borrowing, slippage and financing are not
modeled. Under 20 holdout samples or five per fold is insufficient. Evaluated does
not mean approved for investment use. Current constituents create survivorship
bias; current sector classifications limit point-in-time interpretation.

## SEC context and storage

Expand a stock for factors and history. **Load SEC context** retrieves financial
performance and filed-announcement tone using the signal session's exchange close
as cutoff. Sources and available dates are shown. The existing specialists enforce
filing availability and SEC request pacing. SEC_USER_AGENT must be configured;
unavailable evidence remains unknown. SEC context stays separate from price scores
and historical validation. SEC filings do not cover all company news.

Detailed reports use `marketIndicatorDetails`; scan summaries stay compact and
commit with details atomically under the scan lease. No new local data cache is
created. Shared benchmarks avoid per-stock downloads of sector/market inputs.

## Undo all improvements

Stocks with 2–25 complete sessions now have a separate **limited-history** card:
five-session raw return, directional volume over the last three sessions versus
the preceding five, and position against the prior ten-session range. Individual
metrics remain unknown if their own window is unavailable. Short-window metrics
never replace the full 26-session rules, qualify as confirmed, or enter the
lowest-fall-pressure ranking. Genuine gaps remain incomplete rather than being
treated as a new listing. Full rules take over when real history is sufficient.

Later navigation additions include company/code search, pagination and **Least risky stocks / Most risky stocks** sorting. Zero scores remain visible; both sorts use only complete coverage in the selected direction and are not overall investment-safety rankings. Least sorts its score ascending; most sorts descending. Compare checkboxes support up to five stocks across directions, searches and pages, showing both scores, setup stages and coverage side by side.
Coverage counts distinguish failed downloads from limited usable history. Gap
recovery requests full price history once, and completed scans retry recoverable
stocks at five-minute intervals. Short-history stocks wait for actual new trading
sessions; they are never filled with invented earlier prices.

Restore point: `restore_points/risk_indicators_before_enhancements_20261022/`.
Its manifest identifies exact backed-up and new files. On a user request to undo
these improvements, restore backed-up files, remove listed new files after
checking later edits, and redeploy Convex. Preserve credentials, datasets, models,
prediction history, the Risk Indicators names/layout, and earlier scan speedups.
