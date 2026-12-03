# Daily news research collector

Restart the backend normally: `npm.cmd run dev` from backend.
The collector starts in the background, once on startup when due, then every 24 hours while the backend stays running. A restart respects the last completed run. Partial failures retry after an hour. It polls its schedule every 15 minutes; it does not run while the backend is stopped.

Default pilot stocks: AAPL, MSFT, ACGL. This is not an all-503-stock collection.
Set RESEARCH_NEWS_SYMBOLS in backend/.env to a comma-separated list to change the pilot.
Set ENABLE_RESEARCH_NEWS=false to disable collection.
FINNHUB_API_KEY is read from .env; no key is printed or stored in research files.
Uses existing .finbert-test-venv and .finviz-test-venv environments. Optional RESEARCH_NEWS_PYTHON and RESEARCH_FINVIZ_PYTHON override executable paths.
FinBERT is pinned to revision 4556d13015211d73dccd3fdd39d39232506f3e43, loaded only from local cache, and scores headlines only, with P(positive)-P(negative).

Manual run: `node scripts/runResearchNews.js` from backend.
Status: GET http://127.0.0.1:3001/api/research/news/status
Files: backend/storage/news-research/status.json, collector.log, news-research.sqlite, and SYMBOL-daily.json.
The database has articles, aliases, observations, scores and checks tables. Raw provider observations preserve URLs, source, displayed timestamps, reported publication time, first retrieval and last retrieval. Finnhub is queried first. Matching normalized URL or exact normalized headline deduplicates feeds; this is not semantic story deduplication.

Daily features use the later of first eligible-provider retrieval and score completion, in New York calendar time. Finviz publication timezone is unverified and is NEVER used to backdate feature availability. Reported publication/display dates are used only for a seven-day recency filter; older Finviz table entries remain in the ledger but do not contribute to current sentiment. Strictly earlier feature dates must be used by any future forecast evaluator. The combined Finnhub/Finviz variant remains research-only. The separate live
Model B publisher imports eligible closed Finnhub-only availability dates into
news_daily; see MODEL_B_NEWS.md.

Repeated collections preserve first retrieval, score cache and article history. Failed scoring keeps raw articles for retry. Historical snapshots are not imported as prospective observations. Current acquisition date begins the research dataset; enough shared chronological train/test sessions must accumulate before comparing prediction accuracy and zero-return outcomes. Daily JSON provides Finnhub-only and combined variants plus their common feature dates; it is not yet a prediction benchmark.

Validation: `\.finbert-test-venv\Scripts\python.exe tests/testResearchNews.py` from backend (use `.\.finbert-test-venv\Scripts\python.exe` in PowerShell).
