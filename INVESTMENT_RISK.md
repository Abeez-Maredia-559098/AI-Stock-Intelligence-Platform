# Investment risk indicators

The Risk Indicators page now presents historical investment-risk measures and
separate SEC financial-health facts. The old Rise/Fall technical checklists are
retained in source for compatibility, but are not used by the current page or its
rankings. Momentum, breakouts, bullish setups and bearish setups do not enter the
new risk score.

## Historical market-risk index

Choose a one-, three-, or five-year history. Each ranked stock uses the same
selected window: 253, 757, or 1,261 completed exchange sessions, respectively,
giving 252 daily returns per year. No incomplete daily bar or
future observation is included. A score is issued only when the stock's entire
closing-price window, SPY comparison and recent volume are available. Short IPO
histories, gaps, stale prices, missing volume and unavailable/constant SPY inputs
produce an unknown/unranked result, never an invented low score.

| Measure | Calculation | Weight | Risk-scale endpoints |
|---|---|---|---|
| Volatility | Sample standard deviation of daily simple returns × √252 | 25% | 15% → 60% |
| Maximum drawdown | Largest loss from a prior closing-price peak within the window | 25% | 10% → 60% |
| Tail loss | Negative mean of returns at/below the sample fifth percentile, floored at zero | 25% | 2% → 8% per day |
| Trading liquidity | Median adjusted close × volume over the latest 20 sessions | 15% | $100 million → $1 million, logarithmic |
| Market sensitivity | Covariance of stock and SPY daily returns / SPY variance | 10% | Absolute beta 0.5 → 2.0 |

Factors map to 0–100 between the endpoints and are capped outside that range.
Higher means more measured market risk. The weighted index is rounded to one
decimal. Lower is below 33, Moderate is 33 to below 67, Higher is 67 and above.
These weights, endpoints and bands are explicit screening assumptions, not an
industry standard, calibrated probability, recommendation, or guarantee of safety.
Volatility, drawdown and tail loss overlap; their separate weights do not imply
independent sources of risk. Turnover is a liquidity proxy, not executable market
depth or a bid–ask spread. Absolute beta captures sensitivity in either direction.

The common selected window supports comparison but may omit older crises and does
not predict future worst-case loss. Rank and labels refer only to this market-risk
index. Valuation, debt covenants, currency, portfolio concentration, time horizon,
and personal suitability are not scored.

## SEC financial health

Expanding a stock exposes a separate Check financial health action. It uses the
existing issuer-verified, SEC-only fundamental agent at the selected session's
closing cutoff, then displays source facts rather than converting that agent's
positive/negative outlook into investment risk.

Available facts include annual/discrete quarterly net margins, annual operating
cash flow, equity/assets and liabilities/assets, with source filings and period
dates. Negative profit, operating cash flow or equity are review flags only when
the periods are fresh: 200 days for quarterly/balance-sheet facts, 550 days for
annual facts. Stale facts remain labelled context only. Missing facts remain
unknown. Liabilities/assets is explicitly not debt/assets and is not assigned a
generic danger threshold, especially across financial and non-financial sectors.
Negative equity may reflect buybacks and does not itself establish distress.

Expanded facts include current assets/current liabilities, supported borrowing
components, their current share, cash/borrowings, operating-income/interest
coverage, operating cash flow less capital expenditure, supported annual
borrowings/operating cash flow, and three-year operating cash-flow consistency.
All numerator/denominator statement periods match exactly where applicable;
annual borrowings are matched to the annual cash-flow end date. Missing debt
components are never assumed to be zero. A commercial-paper decomposition is
labelled a partial subset and does not satisfy full borrowing coverage.

Only supported gross interest/debt-interest tags are used, never net interest or
tax-interest expense. Operating income is not necessarily EBIT. Annual flows
remain distinct from quarterly or year-to-date flows. Three-year consistency
requires three consecutive annual periods; old years are historical context and
freshness of that pattern is determined by the newest year.

The current sector map is shown explicitly. Generic current-ratio, interest and
cash-generation flags are suppressed for Financials and unverified sectors.
Financial-sector coverage explicitly lists regulatory capital and funding
liquidity as unavailable, rather than pretending industrial ratios validate a
bank or insurer. Coverage is availability of evidence, not financial safety.

Financial-health facts are **not included in the market-risk ranking**. This is
an investment-risk screening page, not a comprehensive credit or valuation model.

## Runtime and persistence

The local dashboard starts the investment-risk worker instead of the legacy
technical checklist worker. Scan progress, factors and unknowns are stored in the
Convex-backed `backtests/investment_risk_scan_v2.json` dataset. The previous v1
report is retained. The generic
dataset store already supports this key; no new schema is needed. A cloud lease
guards each resumable batch of 12, with twelve parallel price reads/calculations.
The UI can advance batches through its authenticated API on serverless hosting.

## Missing-data recovery

The scan distinguishes **not yet assessed** stocks from failed downloads and
incomplete evidence. Each stock with gaps, stale data or an apparently short
history gets a full provider-history retry before it is left unranked. SPY is
also refreshed from full history when required benchmark closes are missing.
Failed downloads are retried against real provider data; prices are never filled
or borrowed from another company.

Already current, complete cloud histories are reused after their normal integrity
checks when the periodic full adjustment refresh is not due. This avoids redundant
provider downloads during the initial scan. Stale, gapped, insufficient, or
refresh-due histories cannot use this fast path.

After the initial scan, recovery targets only unresolved stocks in rotating
batches of up to 12, with four concurrent requests and a five-minute automatic
cooldown. Rotation prevents a persistent failure at the start of the list from
starving later stocks. Healthy rows remain available. The local worker and an
open browser page can both advance recovery. **Recover missing data** bypasses
the cooldown for a requested targeted retry; **Rescan** rebuilds the whole scan.

Short histories are checked against the provider's full history once per scan.
If fewer than 253 closes are genuinely available there, the stock waits for new
sessions rather than receiving a fabricated year. The UI lists missing close
dates/counts, missing recent volume, stale prices, and undefined benchmark input,
along with recovery attempts and restored counts. SEC custom-tag limitations and
unreported financial facts likewise remain unknown, not invented or treated as
evidence of safety.

Routes: GET `/api/investment-risk`, POST `/api/investment-risk/scan` (optional
`restart=true`), GET `/api/investment-risk/financials?ticker=...&session=...`.

## Score validation and prospective evidence

Each stock has a **Check score evidence** action for the selected history. The
authenticated GET `/api/investment-risk/validation?ticker=...&session=...&years=...`
evaluates the fixed score at historical dates, using earlier data only and disjoint
63-session subsequent windows. It reports average subsequent maximum drawdown and
the observed frequency of a 10%+ drawdown by risk band. Actual entry open and the
following closes are required; missing future prices are excluded, not filled or
treated as zero loss. Up to fifteen years of observations are available.

The final chronological third is displayed separately; each band requires at least
ten observations before describing an ordering of its mean losses. The remaining
sample and exclusions are retained in the report. Weights, thresholds and bands
are not optimized or silently changed using these results. A one-stock retrospective
check cannot validate a market-wide ranking. It is labelled exploratory and notes
survivorship, absent delisted outcomes, small groups and adjusted-price revisions.
No score is advertised as predictively validated by this diagnostic.

On a completed live scan, an immutable daily snapshot of actually issued scores
is stored at `backtests/investment_risk_observations/investment_risk_v2_DATE.json`.
Only the current completed session can be snapshotted. The real issuance time and
the next unopened exchange session are recorded. A later rescan cannot overwrite
the original scores. The prospective check uses only matured, disjoint windows
issued before entry; new observations need 63 completed sessions before assessment.
Incomplete future or delisting outcomes remain excluded and visible. These records
are shared research assessments, not backfilled user predictions or executed trades.

The financial profile remains separate from market-risk ranking. Combining the
two into a calibrated overall investment-risk rating is deliberately not claimed.

Search, colored least/most sorting, persistent selection of up to five comparison
stocks, fixed 20-row pagination, financial-health evidence and explicit unranked
coverage are retained. An incomplete scan labels its ranking as partial.

## Sources and verification

The [SEC liquidity definition](https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability)
explains difficulty selling without materially affecting price. The
[SEC guide to 10-K/10-Q reports](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/how-read)
describes financial statements, liquidity/capital resources and risk disclosures.
These sources motivate the dimensions; they do not endorse this index's weights.

Tests cover independent metric calculations, relative risk, future-data exclusion,
unknown/short/stale histories, undefined beta, dated financial facts, authenticated
routes, scan resumption and explicit failure accounting. No forecast, model or
saved-prediction history is rewritten by this feature.
