# Current feature guide

## Where to find each feature

- History & System: automatic all-stock training and predictions, stock stages,
  timings, searchable issues, failed/partial retries, prediction history, price
  integrity checks, demo guide/evidence exports and database backup controls.
- Models & OSINT: live and historical news coverage, SEC coverage, saved models
  and targeted stage retries. News-only training shortages are labelled
  Insufficient Model B news history; genuine errors remain failures. SEC absence
  is a separate warning. Retries require valid inputs and available workers.
- Research Results: matched A/B/SVR/zero-return outcomes, date filters,
  cumulative errors and counts of stocks beating zero-return MAE.
- Backtesting Results: historical research and one-/five-session SVR trials.
  The daily and five-session trials keep separate journals and model caches.
  Starting the daily trial initially enables the five-session trial; either can
  subsequently be paused independently. Sync all stocks refreshes the universe.

The separate demonstration examples panel and presentation download button are
currently hidden. Their saved files are retained for later use.

## Forecast horizons and evaluation

One-session and five-session neural models are trained separately. Five-session
folders use -5d; forecasts use the five_trading_days horizon. Training labels use
the first/fifth later stored price row, with weekly labels crossing the first
held-out feature date purged. A weekly forecast is not five times a daily return.

Five-session evaluation checks every expected NYSE session price and remains
pending if any required date is missing. The explicit calendar covers 2025-2028
and requires maintenance for exceptional closures. Unsupported dates are withheld.
First forecasts and their base closes are preserved. Old historical/manual
records remain stored but may be excluded from prospective comparisons.

## Research runs and comparisons

New research jobs freeze their inputs and checkpoint each completed stock/seed.
Resume failed/interrupted jobs from Backtesting Results. An unfinished stock is
recomputed. Changed settings, code/runtime or damaged checkpoints require a new
run. Older jobs without checkpoints cannot resume.

Common cohorts require A, B, SVR and zero return on matching stock, as-of date,
horizon, base close and outcome date. Individual cohorts compare one method with
zero return on its own matched outcomes. Conflicting outcomes are excluded;
scores from different cohorts are not directly comparable. MAE/RMSE measure
return percentage points; direction uses negative, zero and positive signs.

Cumulative curves use outcomes available now, not a historical real-time archive.
Five-session windows can overlap. Retrospective news availability is unverified;
small samples and descriptive rankings do not establish accuracy or profitability.
A complete recent stored price range also does not prove current freshness.

## Backups and validation

Online SQLite backups run once per Regina calendar day, verify integrity and keep
seven completed snapshots in storage/backups. Earlier snapshots survive failed
attempts. ENABLE_DATABASE_BACKUPS=false disables scheduling. Model weights, SVR
journals and external research files need separate backups. PROFESSOR_DEMO.md
contains restoration guidance.

Run node --test tests/*.test.js from backend and npm.cmd run build from frontend.
Tests use isolated fixtures; their synthetic scores are not research findings.


## Data coverage, news operations, results and portfolio risk

Models & OSINT now includes an all-stock coverage dashboard, searches and issue filters, downloadable JSON and 50-row pages. It distinguishes price dates, actual collection times, historical articles, news-covered sessions and model availability. Short price histories are explicitly identified. Coverage is based on saved data and does not assert live exchange freshness.

News job controls pause at saved boundaries and resume retained work. Live workers stop at provider/scoring-batch boundaries; history finishes the current stock. Shared network/provider failures stop further stock requests with a one-hour cooldown. Historical temporary failures have at most three attempts; 401/403/429 stop immediately. Restarted backends retain pause/cooldown files under storage/news-job-controls. Existing already-running Python workers must finish or be relaunched to pick up updated worker code.

Collection prioritizes stocks with enough coverage but no model, then stocks closest to readiness, then zero-coverage stocks and ready saved models. Reviewed provider ticker mappings are stored under storage/news-research/ticker-aliases.json. The UI requires issuer, evidence, reason and explicit same-issuer verification; no company-name guesses or parent/spin-off history substitution is performed. Mapping validation checks format and the imported symbol, not independent verification of the submitted evidence. Existing stored articles are retained.

Research Results has a one-/five-session scorecard for Model A, Model B and SVR, each paired with its own zero-return cohort. It shows evaluated sample/date counts, MAE improvement, signed error and the latest 20 evaluated forecast dates. Different per-model cohorts must not be interpreted as a common cross-model ranking; the existing matched-results panel provides that view.

After portfolio analysis, risk insights show sector weights, pair correlations (minimum 20 matched price intervals), constant-current-holdings historical drawdown, a uniform 10% shock and sector-only 20% shocks. Latest missing prices suppress weights and scenario totals. These scenarios are not forecasts or actual cash-flow-adjusted performance. Returns exclude dividends.

Heavy portfolio/import, backtest and comparison modules load on demand. Off-screen comparison/backtest panels defer mounting; polling stops when the browser document is hidden and resumes on return without overlapping requests. Existing tab-specific panels still unmount on navigation.


## All-stock news-count experiment

Research Results → “Does removing news volume help?” now lists every imported stock, with company and sector. The original AAPL/MSFT record remains available and is labelled separately. New results come from `/api/project/news-count-experiment?symbol=...`; POST `{ "action": "run" }` runs/resumes both periods for the imported universe; `{ "action": "pause" }` stops after the current stock/period.

Periods: Q4 2025 (63 test sessions) and Q1 2026 (61 test sessions), expanding training from January 2024, minimum 252 strictly earlier training rows, retraining every 21 sessions, 30 epochs, seeds 11/29/47/71/101, ridge penalty 1. Original and candidate use identical frozen data and targets. Only article count is removed from news/combined inputs; market/SEC controls reuse predictions. Every complete comparison uses the same outcomes across all five seeds. Ridge is deterministic and reused across seeds.

Inputs and seed outcomes are checkpointed under storage/news-count-experiment/checkpoints. Per-stock results, progress and worker.log are kept in the same experiment directory. Backend interruption is detected and unfinished work can resume. Data or code-contract changes do not silently rewrite completed evidence. Insufficient historical price/news/SEC coverage is a separate status, with reasons; it does not produce invented metrics. New all-stock results are retrospective and do not inherit the original two-stock Q1 planning claims. Live models and forecasts are unchanged.

Explicit reruns recheck insufficient-coverage stocks with a new frozen-input generation so newly collected history can be used. Completed paired results remain preserved; interrupted seed checkpoints resume from their original inputs.


## Research news gaps, targeted collection and readiness

Research Results now shows exact prior-news source intervals and monthly training/evaluation coverage for each stock and evaluation period. Missing input sessions are those without positive article count on a strictly earlier news date within seven calendar days. The monthly breakdown deduplicates input dates; an early test input may become a training input in a later expanding fold. Price-history failures are separate and do not create fabricated news gaps.

The recent option evaluates 21 sessions with a separate 295-observation market window and at least 252 strictly earlier training rows. Its cutoff is at most the last completed New York calendar month-end (or the latest stored close if earlier), fixed at launch. This preset is chosen by dates and coverage rules, not measured prediction performance. Original Q4/Q1 settings and results remain unchanged. Recent outputs are dated (recent-YYYY-MM-DD-symbol.json), and later cutoffs keep older files.

Readiness uses the same feature preparation and eligibility rules as the experiment. A background child checks imported stocks after backend startup, hourly, and after successful historical-worker exit. It performs no model training. Newly eligible stocks get persistent in-app flags that can be marked seen; changing the period cutoff does not masquerade as a data-driven readiness transition. Reports and activity are saved under storage/research-readiness; set ENABLE_RESEARCH_READINESS=false to disable scheduled checks. Explicit checks remain available.

GET /api/project/research-readiness?symbol=AAPL returns compact all-stock readiness plus full monthly/range detail for the selected stock. POST actions: refresh, acknowledge, backfill. Backfill accepts periodId, optional symbol, maxStocks (1–10, UI defaults to 3), and maxDaysPerStock (7–90). It prioritizes the highest minimum train/test coverage, skips ready stocks and those lacking prices, subtracts provider-matching ranges checked in the past seven days, and writes a bounded plan under storage/model-b-history/plans. Paused collectors and shared provider cooldowns are respected. Live and historical workers do not start overlapping provider jobs.

The historical worker's --plan accepts only validated plans in its plans directory. It fetches just those ranges, records successful checks (including empty responses), merges saved raw articles and updates training-only features. Resume retains the plan and downloader cache. Cached weekly ranges older than seven days are refreshed when a targeted plan requests them again. Provider ticker changes do not inherit old ticker check exclusions. A successful empty check is not usable news coverage. No new provider access or guaranteed historical availability is claimed.
