"""Command-line entry point: `python -m sp500_ml <command> ...`."""

from __future__ import annotations

import argparse

from .backtest import (
    ablate_fundamental_features,
    compare_all_models,
    compare_models,
    reassess_saved_models,
)
from .data import list_tickers, update_data
from .fundamentals import update_fundamentals
from .models import MODEL_TYPES, MODEL_TARGETS
from .news import fetch_news
from .paper import paper_status, paper_trade
from .training import predict, train_model


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Download and model S&P 500 daily prices."
    )
    parser.add_argument(
        "command",
        choices=[
            "update",
            "fundamentals",
            "analyze",
            "news",
            "compare",
            "compare-all",
            "reassess",
            "feature-ablate",
            "list",
            "train",
            "train-pooled-catboost",
            "predict-pooled-catboost",
            "predict",
            "run",
            "paper-trade",
            "paper-status",
        ],
    )
    parser.add_argument(
        "--tickers", nargs="+", help="Explicit local stock tickers for compare-all."
    )
    parser.add_argument(
        "--ticker", help="S&P 500 ticker to train or predict, e.g. AAPL"
    )
    parser.add_argument(
        "--model",
        choices=MODEL_TYPES,
        default="hist_gradient_boosting",
        help="Estimator used for open-to-close return training, prediction, and paper trades.",
    )
    parser.add_argument(
        "--target",
        choices=list(MODEL_TARGETS.keys()),
        default="open_to_close",
        help="Prediction target: next open through the close after 1, 5, 15, 21, 63, 126, or 252 trading sessions.",
    )
    parser.add_argument(
        "--ridge-alpha",
        type=float,
        default=10.0,
        help="Ridge regularization strength (must be positive).",
    )
    parser.add_argument(
        "--entry-threshold",
        type=float,
        default=0.0,
        help="Minimum predicted return at signal close after costs; 0.005 means 0.5%%.",
    )
    parser.add_argument(
        "--transaction-cost-bps",
        type=float,
        default=10.0,
        help="Estimated one-way transaction cost in basis points (default: 10).",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=0,
        help="Optional ticker limit for compare-all; default compares every local ticker.",
    )
    parser.add_argument(
        "--reveal-holdout",
        action="store_true",
        help=(
            "Print the final holdout metrics after training (hidden by default "
            "so repeated tuning runs can't quietly overfit to it)."
        ),
    )
    parser.add_argument(
        "--evidence-only",
        action="store_true",
        help="Compatibility option; analyze always uses reproducible evidence rules.",
    )
    parser.add_argument(
        "--as-of",
        help="For analyze: evidence cutoff as an ISO timestamp (UTC if no timezone).",
    )
    args = parser.parse_args()
    if args.transaction_cost_bps < 0:
        parser.error("--transaction-cost-bps must be non-negative")
    if args.ridge_alpha <= 0:
        parser.error("--ridge-alpha must be greater than zero")
    if args.command in {"train-pooled-catboost", "predict-pooled-catboost"}:
        import json
        from .pooled_catboost import predict_pooled, train_pooled

        try:
            if args.command == "train-pooled-catboost":
                if not args.tickers:
                    parser.error("--tickers is required for pooled CatBoost training")
                result = train_pooled(args.tickers, args.target)
            else:
                if not args.ticker:
                    parser.error("--ticker is required for pooled CatBoost prediction")
                result = predict_pooled(args.ticker, args.target)
        except (ValueError, FileNotFoundError, ModuleNotFoundError) as error:
            parser.error(str(error))
        print(json.dumps(result, indent=2))
    elif args.command == "update":
        update_data()
    elif args.command == "list":
        list_tickers()
    elif args.command == "compare-all":
        compare_all_models(
            tickers=args.tickers,
            limit=args.limit or None,
            entry_threshold=args.entry_threshold,
            transaction_cost_bps=args.transaction_cost_bps,
        )
    elif args.command == "reassess":
        reassess_saved_models()
    elif args.command == "feature-ablate":
        ablate_fundamental_features()
    else:
        if not args.ticker:
            parser.error(f"--ticker is required for the {args.command} command")
        if args.command == "analyze":
            import json
            from .analysis_team import run_analysis

            print(
                json.dumps(
                    run_analysis(args.ticker, as_of=args.as_of),
                    indent=2,
                    allow_nan=False,
                )
            )
        elif args.command == "fundamentals":
            update_fundamentals(args.ticker)
        elif args.command == "news":
            fetch_news(args.ticker)
        elif args.command == "compare":
            compare_models(
                args.ticker,
                args.entry_threshold,
                args.transaction_cost_bps,
                target_key=args.target,
            )
        elif args.command == "paper-trade":
            if args.target != "open_to_close":
                parser.error(
                    "paper-trade currently supports only --target open_to_close"
                )
            paper_trade(
                args.ticker,
                args.entry_threshold,
                args.transaction_cost_bps,
                args.model,
            )
        elif args.command == "paper-status":
            paper_status(args.ticker, args.model)
        elif args.command == "run":
            update_data()
            train_model(
                args.ticker,
                args.entry_threshold,
                args.transaction_cost_bps,
                args.model,
                args.ridge_alpha,
                args.reveal_holdout,
                target_key=args.target,
            )
            predict(args.ticker, args.model, args.target)
        else:
            if args.command == "train":
                train_model(
                    args.ticker,
                    args.entry_threshold,
                    args.transaction_cost_bps,
                    args.model,
                    args.ridge_alpha,
                    args.reveal_holdout,
                    target_key=args.target,
                )
            elif args.command == "predict":
                predict(args.ticker, args.model, args.target)
