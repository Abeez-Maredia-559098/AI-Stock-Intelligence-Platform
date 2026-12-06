"""S&P 500 Ridge/logistic forecasting with the retained six-stock peer group.

The base rule is frozen; prospective error corrections learn separately. All calibration labels settle before
the signal date. The historical research numbers are pooled, exploratory scores.
"""

from __future__ import annotations

from io import BytesIO
import hashlib
import json

import joblib
import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.linear_model import Ridge, LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from threadpoolctl import threadpool_limits

TYPE = "peer_confirmed_ridge"
VERSION = "calm_middle_0175_0100_size6_sp500_v2"
SYMBOLS = ("AAPL", "MSFT", "NVDA", "JPM", "XOM", "JNJ")
NOTE = (
    "Exploratory six-stock historical research, selected on repeatedly reused dates. "
    "These pooled scores are not per-stock, live, or fresh holdout performance."
)


def validate_selection(ticker, target="open_to_close"):
    from .data import _normalize_ticker

    ticker = _normalize_ticker(ticker)
    import re

    if not re.fullmatch(r"[A-Z][A-Z0-9-]{0,14}", ticker):
        raise ValueError("Choose a valid stock ticker from the S&P 500 directory.")
    from .models import MODEL_TARGETS

    if target not in MODEL_TARGETS:
        raise ValueError("Choose a supported forecast period.")
    return ticker


def load_panel(ticker=None):
    from .features import _load_market_data
    from .pooled_catboost import _features

    market = _load_market_data()
    symbols = tuple(dict.fromkeys((*SYMBOLS, *([ticker] if ticker else []))))
    frames = []
    for symbol in symbols:
        frame = _features(symbol, market)
        as_of = frame.attrs.get("input_as_of", frame.index.max())
        frame = frame.loc[frame.index <= as_of].copy()
        ratio = frame.daily_range / frame.volatility_20d.clip(lower=0.002)
        frame = frame.assign(
            symbol=symbol,
            ratio=ratio,
            short=ratio * frame.return_5d,
            long=ratio * frame.return_60d,
        )
        if frame.empty or frame.index.has_duplicates:
            raise ValueError(f"Refresh complete daily history for peer {symbol}.")
        frames.append(frame)
    dates = sorted(set.intersection(*(set(frame.index) for frame in frames)))
    if len(dates) < 180:
        raise ValueError(
            "The selected stock and reference peers need at least 180 common completed sessions."
        )
    # Preserve research panel order within every session.

    return pd.concat([frame.loc[dates] for frame in frames]).sort_index(), dates


def _pipeline(estimator):
    return make_pipeline(SimpleImputer(strategy="median"), StandardScaler(), estimator)


@threadpool_limits.wrap(limits=2)
def fit_panel(rows, calibration_start, signal_date, target="open_to_close"):
    from .features import _available_features
    from .models import MODEL_TARGET_COLUMNS
    from .horizons import target_date_column

    label = MODEL_TARGET_COLUMNS[target]
    end = target_date_column(target)
    fit = rows[
        (rows.index < calibration_start) & (rows[end] < calibration_start)
    ].dropna(subset=[label, end])
    val = rows[
        (rows.index >= calibration_start)
        & (rows.index < signal_date)
        & (rows[end] < signal_date)
    ].dropna(subset=[label, end])
    if fit.index.nunique() < 100 or val.index.nunique() < 20:
        raise ValueError("Insufficient purged training or settled calibration history.")
    cols = _available_features(fit) + ["ratio", "short", "long"]
    symbols = tuple(dict.fromkeys((*SYMBOLS, *rows.symbol.unique())))
    regressors, classifiers, boundaries = {}, {}, {}
    v = np.empty(len(val))
    vs = val.symbol.to_numpy()
    for symbol in symbols:
        own = fit[fit.symbol == symbol]
        if len(own) < 100 or not (vs == symbol).any():
            raise ValueError(f"Insufficient fitting/calibration rows for {symbol}.")
        model = _pipeline(Ridge(alpha=100)).fit(own[cols], own[label])
        regressors[symbol] = model
        v[vs == symbol] = model.predict(val.loc[vs == symbol, cols])
        binary = own[own[label] != 0]
        if binary[label].gt(0).nunique() != 2:
            raise ValueError(f"Both historical directions are needed for {symbol}.")
        bounds = np.quantile(binary.volatility_5d.clip(lower=0.002), [1 / 3, 2 / 3])
        boundaries[symbol] = bounds
        groups = np.searchsorted(bounds, binary.volatility_5d.clip(lower=0.002))
        classifiers[symbol] = []
        for group, strength in enumerate([0.1, 0.4, 0.1]):
            weight = np.where(groups == group, 2.0, 1.0)
            clf = _pipeline(LogisticRegression(C=strength, max_iter=2000))
            clf.fit(
                binary[cols],
                binary[label] > 0,
                logisticregression__sample_weight=weight / weight.mean(),
            )
            if clf[-1].n_iter_.max() >= 2000:
                raise ValueError("Direction classifier did not converge.")
            classifiers[symbol].append(clf)
    vy = val[label].to_numpy()
    residual = pd.Series(vy - v, index=val.index)
    shared = float(residual.groupby(level=0).median().median())
    specific = residual.groupby(vs).median().to_dict()
    market_cutoff = float(fit.market_volatility_20d.groupby(level=0).first().median())
    hot = val.market_volatility_20d.to_numpy() > market_cutoff
    raw_base = 0.10 * (v + 0.75 * shared + 0.25 * val.symbol.map(specific).to_numpy())
    errors = 0.10 * vy - raw_base
    shifts = {}
    for flag in [False, True]:
        daily = (
            pd.Series(errors[hot == flag], index=val.index[hot == flag])
            .groupby(level=0)
            .median()
        )
        common = float(daily.median()) if len(daily) >= 5 else 0.0
        for symbol in symbols:
            own = errors[(vs == symbol) & (hot == flag)]
            shifts[(symbol, flag)] = (
                float(0.75 * common + 0.25 * np.median(own))
                if len(own) >= 10
                else common
            )
    return dict(
        symbols=symbols,
        features=cols,
        regressors=regressors,
        classifiers=classifiers,
        boundaries=boundaries,
        shared=shared,
        specific=specific,
        market_cutoff=market_cutoff,
        shifts=shifts,
        fit_through=fit.index.max().date().isoformat(),
        calibration_start=pd.Timestamp(calibration_start).date().isoformat(),
        trained_through=val[end].max().date().isoformat(),
        calibration_rows=len(val),
        training_rows=len(fit),
    )


def apply_rule(reference, probability_up, group, hot, own_z, peer_z):
    """Confirmation and size rule; arrays allow exact historical parity checks."""
    reference = np.asarray(reference, dtype=float)
    opposite = -np.sign(reference)
    cutoff = np.where(group == 1, np.where(opposite > 0, -0.15, 0.075), 0.0)
    cutoff = np.where((group != 1) & (~hot) & (opposite < 0), -0.25, cutoff)
    cutoff = np.where(
        (group == 1) & (~hot), np.where(opposite > 0, -0.175, 0.100), cutoff
    )
    support = np.where(reference < 0, probability_up, 1 - probability_up)
    confirmation = 0.5 * (own_z + peer_z) * opposite
    flip = (reference != 0) & (support >= 0.55) & (confirmation > cutoff)
    return (
        np.where(flip, -6 * reference, reference),
        flip,
        cutoff,
        support,
        confirmation,
    )


@threadpool_limits.wrap(limits=2)
def forecast_panel(model, latest):
    symbols = tuple(model.get("symbols", SYMBOLS))
    if (
        len(latest) != len(symbols)
        or set(latest.symbol) != set(symbols)
        or latest.index.nunique() != 1
    ):
        raise ValueError(
            "Prediction requires the selected stock and all reference peers at the same completed session."
        )
    latest = latest.set_index("symbol").loc[list(symbols)]
    cols = model["features"]
    if not set(cols).issubset(latest.columns):
        from .models import ModelRetrainingRequired

        raise ModelRetrainingRequired(
            "Retrain peer-confirmed Ridge for the current feature schema."
        )
    if (
        not np.isfinite(
            latest[
                [
                    "volatility_5d",
                    "volatility_20d",
                    "market_volatility_20d",
                    "intraday_return",
                ]
            ]
        )
        .all()
        .all()
    ):
        raise ValueError("Required peer confirmation inputs are missing.")
    refs, probs, groups, flags = [], [], [], []
    for symbol in symbols:
        row = latest.loc[[symbol]]
        raw = float(model["regressors"][symbol].predict(row[cols])[0])
        hot = bool(row.market_volatility_20d.iloc[0] > model["market_cutoff"])
        ref = (
            0.10 * (raw + 0.75 * model["shared"] + 0.25 * model["specific"][symbol])
            + model["shifts"][(symbol, hot)]
        )
        group = int(
            np.searchsorted(
                model["boundaries"][symbol],
                max(float(row.volatility_5d.iloc[0]), 0.002),
            )
        )
        prob = float(model["classifiers"][symbol][group].predict_proba(row[cols])[0, 1])
        refs.append(ref)
        probs.append(prob)
        groups.append(group)
        flags.append(hot)
    vol = latest.volatility_20d.clip(lower=0.002).to_numpy()
    z = np.clip(latest.intraday_return.to_numpy() / vol, -2, 2)
    peer = []
    for i, hot in enumerate(flags):
        mask = np.array(
            [symbol in SYMBOLS and symbol != symbols[i] for symbol in symbols]
        )
        values = z[mask]
        weights = (1 / vol[mask]) * np.exp(
            (0.30 if hot else 0.45) * np.abs(values - np.median(values))
        )
        peer.append(float(np.dot(weights, values) / weights.sum()))
    prediction, flip, cutoff, support, confirmation = apply_rule(
        np.array(refs),
        np.array(probs),
        np.array(groups),
        np.array(flags),
        z,
        np.array(peer),
    )
    if not np.isfinite(prediction).all():
        raise ValueError("Non-finite peer-confirmed forecast.")
    return {
        symbol: dict(
            predicted_return=float(prediction[i]),
            ridge_return=float(refs[i]),
            probability_up=float(probs[i]),
            reversed=bool(flip[i]),
            volatility_group=["low", "middle", "high"][groups[i]],
            market_regime="volatile" if flags[i] else "calm",
            confirmation=float(confirmation[i]),
            confirmation_cutoff=float(cutoff[i]),
            opposite_probability=float(support[i]),
            reversed_size=6,
        )
        for i, symbol in enumerate(symbols)
    }


def train(
    ticker, target="open_to_close", entry_threshold=0.0, transaction_cost_bps=10.0
):
    from .models import _artifact_prefix, MODEL_TARGETS
    from .paths import MODEL_DIR
    from .artifacts import publish_generation
    from .history import START_DATE

    ticker = validate_selection(ticker, target)
    rows, dates = load_panel(ticker)
    signal = dates[-1]
    from .models import MODEL_TARGET_COLUMNS
    from .horizons import target_date_column

    if target == "open_to_close":
        cutoff = dates[-61]
    else:
        settled = rows.dropna(
            subset=[MODEL_TARGET_COLUMNS[target], target_date_column(target)]
        )
        settled = settled[settled[target_date_column(target)] < signal]
        eligible = sorted(settled.index.unique())
        if len(eligible) < 160:
            raise ValueError(
                "Need at least 160 settled signal sessions for this forecast period."
            )
        cutoff = eligible[-60]
    model = fit_panel(rows, cutoff, signal, target)
    bundle = dict(
        model=model,
        features=model["features"],
        ticker=ticker,
        model_type=TYPE,
        target_key=target,
        target=MODEL_TARGETS[target],
        history_start=START_DATE,
        rule_version=VERSION,
        trained_at_utc=pd.Timestamp.now(tz="UTC").isoformat(),
        trained_through=model["trained_through"],
        training_rows=model["training_rows"],
        entry_threshold=entry_threshold,
        transaction_cost_bps_per_side=transaction_cost_bps,
    )
    metrics = dict(
        ticker=ticker,
        model_type=TYPE,
        target_key=target,
        target=MODEL_TARGETS[target],
        retained_rule_version=VERSION,
        evaluation_note=(
            "Horizon-specific adaptation of the retained peer rule. Accuracy and MAE are not established for this period."
            if target != "open_to_close"
            else (
                NOTE
                if ticker in SYMBOLS
                else "This stock uses an extension of the six-stock research rule. "
                "Accuracy and MAE have not been established for this stock. The original six-stock scores do not apply."
            )
        ),
        feedback_learning_version="retained_hybrid_feedback_v1",
        ridge_alpha=100,
        supported_universe="S&P 500",
        reference_peers=list(SYMBOLS),
        calibration_start=model["calibration_start"],
        research_benchmarks=(
            [
                dict(
                    period="Earlier",
                    start="2024-11-06",
                    end="2025-08-08",
                    correct=629,
                    forecasts=1116,
                    mae_pp=1.1344455829608409,
                ),
                dict(
                    period="Later",
                    start="2025-11-05",
                    end="2026-11-05",
                    correct=825,
                    forecasts=1512,
                    mae_pp=1.0902321313006489,
                ),
            ]
            if ticker in SYMBOLS and target == "open_to_close"
            else []
        ),
    )
    publish_generation(
        MODEL_DIR,
        _artifact_prefix(ticker, TYPE, target),
        bundle,
        metrics,
        {"available": False, "note": metrics["evaluation_note"]},
        pd.DataFrame(columns=["signal_date"]),
    )
    print(
        json.dumps(
            {
                "ticker": ticker,
                "model_type": TYPE,
                "rule_version": VERSION,
                "training_rows": model["training_rows"],
                "calibration_rows": model["calibration_rows"],
            }
        )
    )


def predict(ticker, target="open_to_close", *, model_path=None):
    from .models import _model_artifact_paths, MODEL_TARGETS, ModelRetrainingRequired
    from .history import START_DATE

    ticker = validate_selection(ticker, target)
    path = model_path or _model_artifact_paths(ticker, TYPE, target)[0]
    if not path.exists():
        raise ModelRetrainingRequired("Train Peer-confirmed Ridge before forecasting.")
    raw = path.read_bytes()
    bundle = joblib.load(BytesIO(raw))
    if (
        bundle.get("ticker"),
        bundle.get("model_type"),
        bundle.get("target_key"),
        bundle.get("history_start"),
        bundle.get("rule_version"),
    ) != (ticker, TYPE, target, START_DATE, VERSION):
        raise ModelRetrainingRequired(
            "Retrain the saved Peer-confirmed Ridge selection."
        )
    created = pd.Timestamp(bundle.get("trained_at_utc"))
    through = pd.Timestamp(bundle.get("trained_through"))
    if (
        pd.isna(created)
        or created.tzinfo is None
        or created > pd.Timestamp.now(tz="UTC")
        or pd.isna(through)
        or through.tzinfo is not None
    ):
        raise ModelRetrainingRequired(
            "Peer-confirmed Ridge training provenance is invalid."
        )
    rows, dates = load_panel(ticker)
    signal = dates[-1]
    if through > signal:
        raise ValueError(
            "Peer training extends beyond the available common signal date."
        )
    latest = rows.loc[rows.index == signal]
    details = forecast_panel(bundle["model"], latest)
    detail = details[ticker]
    from .cloud_feedback import apply_feedback

    frames = {
        symbol: rows.loc[rows.symbol == symbol]
        for symbol in bundle["model"].get("symbols", SYMBOLS)
    }
    feedback_bundle = {
        "tickers": list(frames),
        "target_key": target,
        "trained_at": bundle["trained_at_utc"],
        "settled_through": bundle["trained_through"],
    }
    predicted, learning = apply_feedback(
        ticker,
        feedback_bundle,
        hashlib.sha256(raw).hexdigest(),
        frames,
        {symbol: item["predicted_return"] for symbol, item in details.items()},
    )
    record = dict(
        ticker=ticker,
        as_of=signal.date().isoformat(),
        last_close=float(latest.loc[latest.symbol == ticker, "close"].iloc[0]),
        predicted_return=predicted,
        self_learning=learning,
        target_key=target,
        target=MODEL_TARGETS[target],
        model_trained_at_utc=bundle["trained_at_utc"],
        model_trained_through=bundle["trained_through"],
        peer_confirmation=detail,
    )
    return record, hashlib.sha256(raw).hexdigest(), path


def refresh_prices(ticker):
    from .search_prices import refresh_search_prices

    ticker = validate_selection(ticker)
    result = refresh_search_prices(ticker)
    peer_results = [result]
    for symbol in SYMBOLS:
        if symbol != ticker:
            peer_results.append(
                refresh_search_prices(symbol, include_market_inputs=False)
            )
    result["inputAsOf"] = min(r.get("inputAsOf", r["asOf"]) for r in peer_results)
    return result


def run_prepared_learning():
    from .paths import MODEL_DIR
    from .models import MODEL_TARGETS
    import logging

    reports = []
    refreshed = set()
    for target in MODEL_TARGETS:
        suffix = f"_peer_confirmed_ridge_{target}_manifest.json"
        for manifest in MODEL_DIR.glob("*" + suffix):
            if not manifest.name.endswith(suffix):
                continue
            ticker = manifest.name.removesuffix(suffix)
            try:
                if ticker not in refreshed:
                    refresh_prices(ticker)
                    refreshed.add(ticker)
                record, _, _ = predict(ticker, target)
                reports.append(
                    {"ticker": ticker, "target_key": target, **record["self_learning"]}
                )
            except Exception:
                logging.getLogger(__name__).exception(
                    "Peer Ridge learning failed for %s %s", ticker, target
                )
    return reports
