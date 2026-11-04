# Automatic model improvement

Ridge and Gradient Boosting have a background, weekly evaluation and retraining
policy. Each existing stock/model/period is handled separately; Hybrid is excluded.
The local dashboard starts a separate worker process at lower Windows priority,
using one numerical compute thread. Show results does not wait for this worker.
New stock/model/period selections still need their initial training on first use.

## Running

Restart `npm run dashboard` to load the worker integration. The worker checks the
existing model inventory hourly, but each successful check is due only once every
seven days. State is stored in Convex, so restarting does not reset the schedule.
Failures retry after one hour. Only one worker may evaluate a given model at once.
Learning runs while the dashboard is running; it cannot run while the computer
is asleep or the server is off.

For serverless deployments, run a separate persistent Python worker with the same
Convex configuration and Python dependencies:

```powershell
npm run models:learn
```

For an operational check without leaving a worker running:

```powershell
npm run models:learn -- --once --limit 1
npm run models:learn -- --ticker AAPL --model ridge --target open_to_close
```

The worker uses the project's existing verified dataset storage. It does not
require a new schema or access to a user's private saved-prediction history.

## Evaluation and promotion

1. Refresh completed stock and market prices. Only labels whose full target period
   has completed by the common available input session are eligible. Actual returns
   come from those public adjusted prices; no synthetic outcomes are generated.
2. Require at least 60 non-overlapping completed outcomes with signal dates after
   the incumbent's actual training timestamp. Models without verified provenance
   retain their current version and record an error. New models wait for evidence.
   A five-session model therefore needs substantially more elapsed time than a
   one-session model. This is intentionally conservative.
3. Tune only before the evaluation window. Choose among 252-row, 756-row, and
   expanding histories, using a common 63-observation development validation period.
   Inner tuning uses chronological splits with a five-row purge; outer training
   also explicitly excludes labels ending on or after validation starts.
   Ridge retunes alpha. Gradient Boosting retunes learning rate, leaf count,
   iteration count, and L2 regularization. Imputation/scaling stay inside Ridge's
   pipeline. Feature availability is selected from earlier tuning data only.
4. Freeze the candidate for all 60 evaluation outcomes and compare it with the
   actual frozen incumbent on identical dates. Divide those observations into
   three chronological blocks. Promotion requires all of:
   - at least 2% lower mean absolute return error;
   - lower error than the zero-return baseline;
   - directional accuracy at least 50% and no worse than the incumbent;
   - improvement in at least two of the three chronological blocks;
   - a positive lower 95% percentile bound for paired mean-error improvement,
     using deterministic block resampling (five adjacent daily observations per
     block; individual observations for non-overlapping five-session outcomes).
5. Mark evaluated outcomes consumed even when the candidate is rejected. Future
   checks need fresh evidence; repeatedly tuning against the same promotion window
   is prohibited. This does not eliminate all sequential-testing or market-regime
   risks. The gate is an experimental engineering policy, not a calibrated promise.
6. On a pass, refit the chosen settings on the latest completed labels and archive
   the incumbent before activating the replacement. Verify every artifact and
   atomically replace the active manifest only if the incumbent has not changed
   during evaluation. Failed uploads or concurrent manual training do not expose
   a partial generation. The refitted model's future performance remains unproven.

Promotion metrics are labelled as data used for selection, not an untouched final
holdout. The new model has no final-holdout result yet. Historical saved predictions,
settlements, and previous model versions are preserved; the worker never overwrites
a forecast with hindsight or treats training examples as live saved predictions.

## Audit and rollback

Latest states live at `models/<artifact-prefix>_learning.json`; append-only audit
reports live under `models/.learning/<artifact-prefix>/` in Convex. Reports include
the policy, check/next-check times, waiting/retained/promoted/error status, completed
outcome count, dates, parameters, comparison statistics and previous/new version IDs.
These are operational records, not claims of profitability.

Every generation now carries an archived checksum manifest. Roll back the latest
automatic promotion for a particular selection with:

```powershell
npm run models:learn -- --rollback --ticker AAPL --model ridge --target open_to_close
```

Use `--model hist_gradient_boosting` and/or `--target open_to_close_5d` for the other
selections. Rollback verifies the archived bytes and refuses to overwrite a model
that has changed since that promotion. It preserves the consumed evaluation dates
and all audit/history files. Manual training remains an explicit override and is
not subject to this automatic gate.
