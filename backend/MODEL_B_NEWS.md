# Real news features for Model B

Models & OSINT now shows live/research collection and historical backfill as
separate job cards, including running/completed/interrupted status, current phase,
start/finish times and elapsed duration. New worker runs record stock/check counts
and FinBERT scoring progress. Older runs without timing metadata are labelled as
such. There is no invented remaining-time estimate. Job status refreshes every ten
seconds; training readiness is checked at most once per minute. A successful
backfill can still leave a stock short of the 100 eligible covered sessions needed
for training. The latest historical retry follows the worker's completion instead
of remaining queued after the worker exits.

Active source: Finnhub company news, deduplicated by canonical URL or normalized exact headline, scored by ProsusAI FinBERT revision 4556d13015211d73dccd3fdd39d39232506f3e43. The classifier receives headlines only. Daily values are mean P(positive)-P(negative), article count, positive-label count and negative-label count; the existing feature builder derives log count and positive/negative ratios. Sentiment labels are model estimates, not verified facts or stock-rise probabilities. Duplicate syndicated stories with rewritten headlines can remain.

Raw observations, URLs, provider publication timestamps, first retrieval times and individual probabilities remain in storage/news-research/news-research.sqlite. Daily files and collector logs are in the same directory. Existing Finviz news remains research-only; live Model B uses Finnhub-only scores. Retrospectively downloaded historical ablation files are not imported as prospective availability.

Live rows are published to news_daily with source finnhub_prospective_headline_finbert_v1. Daily availability uses the later of first Finnhub retrieval and scoring completion in New York calendar time. Only closed availability dates are published and the first saved row is immutable. Model B uses strictly prior-date features, never same-day values. Missing news is not fabricated as neutral observations. Older-than-seven-day prior news is excluded from the new model's training/prediction eligibility. Retraining requires at least 100 eligible news-covered sessions (and the existing news-day minimum). This means collection alone will not immediately enable predictions.

Mixed sentiment providers are refused. Trained model metadata stores its news source; predictions refuse a source change until retraining. Existing all-stock workflow detects source changes for retraining but still respects coverage checks and recording windows. No previous forecast is overwritten.

Collection starts with the backend and targets imported S&P 500 tickers. It runs daily, with an hourly retry schedule after failures. It shares a lock with the research collector; an existing collector is allowed to finish. Raw collection and scoring are paced/sequential and can take time. No provider calls run while the backend is stopped. Enable/disable with ENABLE_MODEL_B_NEWS=true/false; optional MODEL_B_NEWS_SYMBOLS restricts scope. No changes to API keys are required. FRED supplies macro data, not company news; the existing Model B feature list has no FRED fields.

Manual run from backend: node scripts/syncModelBNews.js
Pilot: node scripts/syncModelBNews.js --symbols AAPL,MSFT,ACGL
Status: GET /api/osint/model-b-news/status
Job report: storage/model-b-news-status.json
Collection log: storage/news-research/model-b-collector.log

No accuracy improvement is claimed. The completed historical ablation benchmark did not favor deploying news/SEC inputs overall. Treat new Model B forecasts as experimental and assess them against market-only and zero-return on matching prospective outcomes.

## Historical training backfill
All imported stocks are included by default. The resumable worker reuses raw Finnhub downloads in sp500-ablation/data and fills missing requested date ranges from 2025-10-15 through yesterday (New York date). Explicit retries reuse nonempty cached weekly ranges, recheck empty ranges, and refresh the latest 30 days. Both original research snapshots and newer raw downloads are merged; refreshed historical daily aggregates are updated from the complete scoring ledger. Successful empty responses count as checked ranges, not populated news dates. Old articles are rescored as headlines only with the identical pinned FinBERT method; headline-plus-summary research scores are not mixed into it.

Historical rows are stored separately in news_training_daily with a retrospective source label, method revision, and import time. Training explicitly merges this history with live rows (live rows win overlapping dates). Prediction loads live news_daily only; historical rows cannot substitute for fresh live news. The historical availability of old articles was not verified and is recorded as a limitation in newly trained Model B metadata. Existing forecasts are not changed.

Completed per-stock imports queue that stock for reconsideration by the automatic training workflow. Sufficient price/news coverage is still required. A stock may train successfully but wait to predict until fresh live news and a valid recording window are available. Empty or inadequate old news is reported rather than fabricated.

Backfill starts with the backend unless ENABLE_MODEL_B_HISTORY=false. Resume manually from backend: node scripts/backfillModelBHistory.js. It runs as a background process and preserves progress per stock. Pilot selection: --symbols AAPL,MSFT,ACGL. Keep one backfill worker; repeated launches detect its lock. The worker does not start a second concurrent model trainer; the existing all-stock workflow handles training.

Progress: storage/model-b-history/progress.json.
Log: storage/model-b-history/backfill.log.
Cached headline scores: storage/model-b-history/scoring.sqlite.
The status endpoint /api/osint/model-b-news/status includes historical progress.

Finished retries with fewer than 10 news dates or 100 eligible sessions display “Collection finished—insufficient news history.” Completion does not guarantee training readiness.

Targeted research backfills can override the default history interval with validated --plan ranges. Plans preserve pause/cooldown, cache and resume behavior, cap source days per stock, and trigger the separate research-readiness check on worker exit. See PROJECT_IMPROVEMENTS.md for the readiness and recent-period APIs.
