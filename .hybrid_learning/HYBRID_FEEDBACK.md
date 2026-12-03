# Retained hybrid: feedback learning

This is the retained experimental CatBoost/logistic hybrid, not the dashboard's separate pooled CatBoost regressor. Its frozen base recipe retains 92.5/7.5 direction probabilities, the relative-volume overlay, three confidence adjustments, upward-only SPY reduction when high-stock/high-SPY volatility and SPY 20-session return <= -0.5%, 45/55 global/stock calibration bias, 40-session stock-error half-life, 10% raw scale, 6x reversed size and 100% retained size.

The initial artifact was prepared locally as `models/retained_hybrid_feedback.joblib`. The separate ledger is `models/retained_hybrid_feedback.sqlite`. Existing dashboard and historical artifacts are not replaced. Newly trained weights are not the old historical evaluation artifact; historical evaluation scores do not certify this new artifact.

From `C:\S-P500_AI-main`, run one cycle after refreshing saved prices:

```powershell
python -m sp500_ml.hybrid_feedback
```

Or keep feedback cycles running every 15 minutes in an open terminal:

```powershell
python -m sp500_ml.hybrid_feedback --watch
```

Stop with Ctrl+C. Watch mode reads the project's saved price source; it does not download fresh prices, install a scheduled task, or keep running after the process stops. Refresh market/stock prices through the existing project workflow. Forecasts are recorded only after the signal session closes and before the next session opens. If stocks lack the same latest signal date or the recording window is closed, the cycle still settles available outcomes and processes learning, but explains why it records no new forecast. It never fabricates earlier forecasts to fill gaps.

## What learns

1. Each prospective prediction records its frozen original hybrid return, active corrected return, optional candidate return, version IDs and UTC creation time. Re-running the same session does not overwrite it.
2. Outcomes settle only after their actual target exchange session closes and the saved target date matches the recorded execution date. Pending predictions are excluded.
3. After 20 completed common sessions, freeze a candidate error correction using only those sessions. Errors are `actual - original hybrid forecast`, so an adopted correction is not accidentally added a second time.
4. The global error is the median across session-median errors. For each stock, compute a recency-weighted median error with weights `2^(-session_age/40)`. Candidate stock correction is `clip(0.45 * global_error + 0.55 * stock_weighted_median_error, -0.0025, +0.0025)`. Return units are decimals, so the limit is +/-0.25 percentage points. Correct forecasts as well as mistakes are used to avoid learning only from a biased subset.
5. Candidate forecast = original hybrid forecast + candidate stock correction. The candidate runs in shadow alongside the active version on at least 20 later completed common sessions. No validation outcome is used to modify the frozen candidate.
6. Promote only when the candidate has strictly more correct directions AND strictly lower mean absolute return error than the active version on the same 20-session shadow panel. Otherwise reject it and retain the active version. Each later candidate requires another 20 new completed learning sessions after the previous validation endpoint. Outcomes are never recycled as a repeated validation window.

Initially version 1 has zero correction. The earliest first promotion requires 20 learning sessions plus 20 later shadow sessions, assuming complete data and timely forecast recording. A passing candidate can still fail in subsequent markets; this is a comparison gate, not a guarantee.

This is automatic **error-calibration learning**, not incremental CatBoost tree retraining or autonomous threshold search. The classifiers, regressor, blend, volatility boundaries and reversal policy remain frozen. A new base training run requires a separate artifact and ledger so old feedback cannot be mixed with a new model. No dashboard integration is implied by this separate experimental command.

## Initial preparation and new training

Already prepared for AAPL, MSFT, NVDA, JPM, XOM and JNJ. Do not rerun `--train` against an existing artifact. For a fresh base or a different ticker pool, use new paths:

```powershell
python -m sp500_ml.hybrid_feedback --train --tickers AAPL MSFT NVDA JPM XOM JNJ --artifact models/hybrid_v2.joblib
python -m sp500_ml.hybrid_feedback --artifact models/hybrid_v2.joblib --ledger models/hybrid_v2.sqlite --watch
```

Training uses saved completed labels, a purged pre-calibration fit, and 60 common calibration signal sessions. The ledger binds to the artifact SHA256 and rejects a different artifact. A process lock prevents concurrent cycles from creating or promoting conflicting candidates.

## Validation

```powershell
python -m unittest tests.test_hybrid_feedback tests.test_catboost_dashboard -v
```

Tests cover chronological training/target purging, baseline rule behavior, prospective-only recording, duplicate prevention, closed-session settlement, immutability, complete ticker panels, capped corrections, shadow promotion/rejection, fresh-window requirements, artifact isolation and process locking. Synthetic promotion tests prove implementation behavior; no claim of real improved accuracy or MAE is made before prospective results exist.
