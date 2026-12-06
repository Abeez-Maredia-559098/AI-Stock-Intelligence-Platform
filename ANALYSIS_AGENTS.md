# Three-agent stock research

Search for a stock, open **Three-agent analysis**, and select **Run three-agent analysis**.
The three specialists collect evidence concurrently. A reproducible consensus reviewer combines their scores and explains agreement, disagreement, and missing coverage. No external language-model provider is called by this workflow.

| Specialist | Source | Analysis |
|---|---|---|
| Technical | Existing Yahoo price/volume dataset in Convex | Completed daily bars, moving averages, RSI, momentum, relative volume, volatility |
| Fundamental | SEC Company Facts | Comparable annual/discrete-quarter financials, growth, margins, cash conversion, balance-sheet measures |
| Disclosure sentiment | SEC current reports and announcement exhibits | Disclosed business developments, directional language, negation, uncertainty |

These are rules-based analytical specialists, not generative AI agents. Technical scores use indicator calculations; financial scores use accounting comparisons; sentiment uses a limited disclosure-tone lexicon. Unrecognized language remains insufficient evidence rather than becoming fabricated neutral sentiment. The existing forecast models remain separate.

## Configuration

Use the existing Convex price/storage and Clerk authentication setup described in `CONVEX_SETUP.md` and `CLERK_SETUP.md`. Configure `SEC_USER_AGENT` with your application name and actual contact email in the server environment or ignored root `.env.local`. SEC financials and disclosures require no API key. This workflow requires no Gemini key or other language-model subscription.

Refresh the existing Yahoo dataset before technical analysis. Financial and disclosure collectors use only SEC.gov; they never substitute news aggregators, company websites, social media, Yahoo financials, or the earlier RSS directory.

## Coverage and verdict

- All reports share one UTC evidence cutoff. Incomplete price sessions and future filings are excluded. Company Facts are conservatively available the day after their filing date because exact acceptance times are not supplied there.
- Annual and actual discrete-quarter financial flows stay separate. YTD totals are not single quarters. Exact-period and same-date comparisons prevent incompatible ratios. Missing data and stale anchors withhold scores.
- Sentiment samples up to three current reports and two linked announcement exhibits per report from the prior 90 days. It measures SEC disclosure tone, not comprehensive company news or investor sentiment. SEC acceptance can occur after an issuer's original announcement.
- A combined verdict requires usable evidence from all three specialists. Two scores at least +0.25 with no score at or below -0.25 yield **Positive**. The symmetric rule yields **Negative**. Disagreement/no majority yields **Neutral**; inadequate coverage yields **Insufficient evidence**.
- Scores describe evidence direction, not expected returns or calibrated probabilities. Evidence-completeness percentages are heuristics. The three perspectives cover different horizons and their agreement does not establish investment accuracy.
- Successful reports are cached in memory for ten minutes. Failed/incomplete reports can be retried immediately. Raw SEC facts retain a 24-hour Convex/process cache; filing documents use bounded memory caches. No local runtime-data fallback is added.
- SEC collectors share process-local pacing at five request starts per second. Other processes/features must respect the SEC aggregate per-user limit too.
- Reports do not train models, change forecasts, save private prediction records, or place trades.

## CLI and API

```powershell
python -m sp500_ml analyze --ticker AAPL
python -m sp500_ml analyze --ticker AAPL --as-of 2026-10-20T21:00:00Z
```

An unzoned cutoff is UTC. Historical filtering is not a guarantee of historical completeness or a backtest. The old `--evidence-only` flag remains accepted but is no longer necessary.

Both authenticated servers expose `POST /api/analysis-team` with JSON `{"ticker":"AAPL"}`. The legacy boolean `use_ai` is accepted for compatibility and cannot enable model calls. One workflow runs per server process at a time; a busy process returns HTTP 429.

The existing Gemini-powered feature elsewhere in the project is outside this change; the three-agent workflow does not import or call it. Existing server credentials are preserved.

Official sources: [SEC APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces), [SEC fair-access guidance](https://www.sec.gov/about/developer-resources).

## Understanding disagreement

The review now includes a plain-language explainer above the specialist cards. It compares each usable specialist's direction and original summary, identifies direct opposition, neutral/no-consensus and missing evidence separately, and explains the existing verdict rule. Expand the explanation to see why different evidence windows can produce different views. Possible reasons are examples, not established causes. The explainer never changes a score, forecast, or combined verdict.
