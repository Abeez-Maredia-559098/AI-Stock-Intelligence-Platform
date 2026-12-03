# Stock Intelligence: mid-term backend demonstration

This guide supports a manual walkthrough of the current dashboard. The separate
three-example demonstration panel and its presentation download button are
currently hidden. Retained presentation files are dated snapshots, not live
results; use current dashboard counts and matched outcomes when presenting.

## Before class

1. Start the backend from `C:\stock-intelligence-yahoo-sqlite\backend` with
   `npm.cmd run dev`. Start the frontend using its usual development command.
2. Let the automatic workflow run ahead of the presentation. The first pass now
   creates separate one-session and five-session models for each eligible stock.
   Do not rely on finishing all training during the demonstration.
3. In Models & OSINT, select a stock with available inputs. In History & System,
   download its evidence and this guide, and confirm a verified database backup.
4. Keep downloaded evidence for an offline fallback. A failed provider request
   should be shown as a failure, not replaced with invented data.

## Six-minute walkthrough

### 1. Data and storage — one minute

Show the stock explorer and selected stock's stored market date. Explain:

> Yahoo supplies daily OHLCV prices. Completed prices are stored in SQLite.
> The system reads those stored prices for features, training and evaluation.
> A live quote and a completed daily closing price serve different purposes.

Show DB Browser's `stock_prices` table if a backend storage view is requested.
Use a read-only view during the demo. Historical stored data is not a live quote.

### 2. Model inputs — one minute

Open Models & OSINT's News and SEC coverage section. Show article counts, live
availability dates, historical training dates, sentiment provider and SEC dates.

> Model A uses seven market features. Model B adds four news and four SEC
> features. Finnhub headlines are scored with a pinned FinBERT model.
> Sentiment is positive probability minus negative probability. It does not
> estimate the probability that a stock will rise.

Explain that live news availability uses retrieval/scoring dates and Model B uses
strictly prior dates. Older training news uses retrospective publication dates;
its historical availability was not verified. Missing SEC coverage is visible
and does not prove that the company had no filings. Missing news is not invented.

### 3. Automation and reproducibility — one minute

In History & System, expand All stock progress and issues. Show completed, partial, failed and skipped
counts, active stages and elapsed times. Show the retry control without starting
a duplicate job during an active pass.

> The workflow syncs prices, evaluates pending outcomes, trains models when their
> seven-day schedule is due, then records forecasts within its recording window.
> Two reusable workers overlap work while Yahoo syncs remain paced.
> Fixed seeds and saved model metadata make comparisons easier, but runtime and
> thread changes can still alter floating-point results.

The recording window is after 18:00 New York time on the as-of date, or the next
calendar morning before noon. In October, 18:00 New York is 16:00 in Regina.
The backend must remain running to carry out checks. It does not recreate
missed historical forecasts.

### 4. Forecast versus outcome — one minute

Show one preserved forecast in History & System. Point out its model, as-of date,
horizon, predicted return and actual outcome. If the outcome is pending, explain
why rather than presenting it as an evaluated prediction.

> One-session models learn the return to the next stored completed session.
> Five-session models learn the return to the fifth later stored session.
> The five-session return is trained directly; it is not five times a daily
> forecast. The two horizons have separate saved models and evaluation.

Weekend and holiday dates are not counted as sessions. The system relies on
complete stored price history for training. Five-session evaluation checks
expected NYSE dates and remains pending when a required price is missing.
Its explicit calendar covers 2025-2028.
Earlier training labels reaching the first weekly test feature date are purged.

### 5. Evidence and baselines — one minute

Open Research Results → Compare matching outcomes. Select one horizon, then an
individual model with zero return, and finally the common A+B+SVR comparison.

> Every approach in a displayed comparison uses the same stock, forecast date,
> base close, horizon and outcome date. Zero return predicts no price change.
> MAE and RMSE are percentage points of return, not dollars. Direction accuracy
> treats negative, zero and positive returns as distinct directions here.

Show matched stock/date outcomes, number of stocks and distinct forecast dates.
The common comparison can contain fewer dates than the individual comparisons.
Do not compare headline scores from different cohorts. Five-session windows can
overlap, so those observations are not statistically independent. A single
correct direction does not demonstrate predictive accuracy.

Historical benchmark results and the ARIMA research benchmark remain separate
from saved forward forecasts. Do not claim that OSINT, SVR or ARIMA improved
accuracy without sufficient matching evidence against the baseline.

### 6. Backup and conclusion — one minute

Show the latest verified SQLite backup and download the selected stock evidence.

> Daily online backups include committed database content, even when SQLite uses
> WAL files. Each backup is checked before being reported as successful. Seven
> completed snapshots are retained. External model weights and research files
> still require their own backup.

Finish with what is implemented, what has been measured, and what remains
uncertain. Avoid presenting pending forecasts as completed experiments.

## Optional backend requests in PowerShell

These read saved evidence and do not trigger training or call news providers:

```powershell
Invoke-RestMethod http://127.0.0.1:3001/api/health
Invoke-RestMethod http://127.0.0.1:3001/api/all-stock-workflow/status
Invoke-RestMethod http://127.0.0.1:3001/api/project/coverage/AAPL
Invoke-RestMethod 'http://127.0.0.1:3001/api/project/results?horizonDays=1&cohort=market&symbol=AAPL'
Invoke-RestMethod 'http://127.0.0.1:3001/api/project/results?horizonDays=5&cohort=all&symbol=AAPL'
Invoke-RestMethod http://127.0.0.1:3001/api/project/backups
```

Use the app's Download evidence control for a file instead of terminal output.

## Friday progress checklist

- Completed/failed/partial stocks and the main unresolved failure reasons.
- Number of stocks with fresh live Model B inputs and saved five-session models.
- New evaluated outcomes since last Friday, with distinct date counts.
- Matching model-versus-baseline MAE/RMSE and the exact comparison cohort.
- One concrete fix or feature delivered, with its test or demonstration.
- Next week's measurable task, without promising an accuracy improvement.

## Backup location and restoration

Snapshots are in `C:\stock-intelligence-yahoo-sqlite\backend\storage\backups`.
Stop the backend before restoring. Preserve the current database. Copy a verified
snapshot to a new filename, for example `storage/stock-intelligence-restored.sqlite`,
set `SQLITE_PATH` to that file in the local `.env`, and restart. Verify price and
forecast counts in DB Browser before continuing. Model weights under `models`
and SVR/research journals are separate files and are not part of this SQLite-only
backup. Keep their private backups as well; never publish `.env` or API keys.
