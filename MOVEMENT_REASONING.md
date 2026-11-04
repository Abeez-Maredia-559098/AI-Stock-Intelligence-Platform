# Historical movement reasoning

Selecting an incline or decline loads a sourced retrospective explanation through the authenticated `POST /api/moves/reasoning` endpoint. Both the local dashboard and Vercel support it. The server verifies the selected event against completed stored prices, the history window and (for declines) the decline threshold. Arbitrary dates are rejected.

Inclines receive a previous-close-to-event-close review. Declines receive onset, up to three largest daily losses before the trough, trough, and recovery reviews. Overlapping phase dates are merged and shown chronologically. Unrecovered declines have no invented recovery phase. The overall decline comparison covers peak to recovery, or peak to the latest available session; daily phases provide additional detail.

Measurements use adjusted closes, exact matching stock/benchmark sessions, prior-only 20-session volume averages, and prior-only daily volatility from up to 60 returns (at least 20 required). Missing comparisons remain unavailable. Sector ETFs use the existing current sector mapping and are explicitly not historical classifications.

Sources are existing SEC EDGAR and supported direct company-archive adapters. If the server already has `FINNHUB_API_KEY`, the existing company-news adapter supplies dated headlines/excerpts. No new subscription or language-model service is enabled. SEC access uses the existing contact configuration and rate limits. Negative legal, accounting, operating and financing topics are recognized alongside positive business topics.

Each phase checks a bounded window ending three calendar days after the selected date and starting at most seven days before it. Collection reviews at most three SEC reports and two linked exhibits per report. The UI shows coverage, provider failures and truncation. Parent filings and exhibits are grouped as one disclosure; this is not a count of independent confirmations. Up to eight source groups are displayed, with omitted counts when available.

Only timestamped sources published during the price interval, with more than a headline, are labeled possible catalysts. Later reporting, earlier context and unresolved timing remain separate. A topic match does not prove cause or impact direction. SEC acceptance may follow the original announcement. Evidence strength describes source timing, never probability or model accuracy.

Evidence is collected on event selection with a short cancellation delay in the browser. Collection uses two workers maximum. Convex's existing news datasets cache sourced results for six hours (empty results for ten minutes). Retrieved document versions and news excerpts are retained separately with their observation timestamps. No schema change is needed. Retrospective explanations are never used as historical training labels or to change saved predictions.

The output is extractive and rule based. It does not claim a generative AI has established causation. No verified catalyst is a valid result, and a long decline can contain unsampled catalysts outside the reviewed phase windows.

## Requested news sources

Finnhub supplies company news using the existing server-only `FINNHUB_API_KEY`. Reuters and Bloomberg items are attributed separately when returned by that feed, with original publisher links and explicit “via Finnhub” delivery attribution. These are not direct licensed publisher integrations; missing publisher coverage is shown as not returned or unavailable. A source-diverse bounded selection reserves space for matched Reuters and Bloomberg items without manufacturing coverage.

Reddit uses an optional server-only `REDDIT_ACCESS_TOKEN` with approved Reddit API access and `REDDIT_USER_AGENT`. Only read-only OAuth search is called, across r/stocks, r/investing and r/wallstreetbets. Up to 50 recent search hits are checked against the selected dates and ticker (short tickers require cashtags); at most five titles and permalinks are displayed. Search is not a complete historical archive. Post bodies and authors are not collected. Reddit discussions are fetched separately from the persisted news cache, are not archived here, and never become verified catalysts, financial sentiment scores or training labels. Expired/denied/rate-limited access is explicit. No credentials are sent to the frontend.
