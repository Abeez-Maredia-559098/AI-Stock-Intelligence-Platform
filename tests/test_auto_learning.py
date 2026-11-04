import hashlib
from io import BytesIO
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import joblib
import numpy as np
import pandas as pd
from sklearn.dummy import DummyRegressor

from sp500_ml import auto_learning as learning
from sp500_ml.artifacts import activate_generation, publish_generation, resolve_generation


def feature_fixture():
    dates = pd.bdate_range("2022-01-03", periods=900)
    features = pd.DataFrame({"x": np.arange(len(dates)), "next_open_to_close_return": .01,
                             "next_5d_open_to_close_return": .02, "next_open": 100.,
                             "next_close": 101., "next_5d_close": 102.}, index=dates)
    features["next_date"] = pd.Series(dates, index=dates).shift(-1)
    features["next_5d_date"] = pd.Series(dates, index=dates).shift(-5)
    for target, days in learning.MODEL_TARGET_COLUMNS.items():
        if target in {"open_to_close", "open_to_close_5d"}:
            continue
        sessions = learning.horizon(target)
        features[days] = .02
        features[learning.target_date_column(target)] = pd.Series(dates, index=dates).shift(-sessions)
        features[learning.target_close_column(target)] = 102.
    features.attrs["input_as_of"] = dates[-1]
    return features


class PromotionGateTests(unittest.TestCase):
    def test_both_error_and_direction_improve(self):
        actual = np.tile([.01, -.02], 30)
        gate = learning.promotion_gate(actual, -actual, actual * .9)
        self.assertTrue(gate["passed"])
        self.assertGreater(gate["paired_block_improvement_lower_95"], 0)

    def test_smaller_error_with_worse_direction_is_rejected(self):
        actual = np.full(60, .01)
        self.assertFalse(learning.promotion_gate(actual, actual * 5, actual * -.1)["passed"])

    def test_no_improvement_or_baseline_skill_is_rejected(self):
        actual = np.full(60, .01)
        for old, new in [(actual, actual), (actual * 5, actual * 3)]:
            self.assertFalse(learning.promotion_gate(actual, old, new)["passed"])

    def test_insufficient_invalid_or_misaligned_outcomes_rejected(self):
        for actual, old, new in [(np.ones(59), np.zeros(59), np.ones(59)),
                                  (np.ones(60), np.zeros(60), np.full(60, np.nan)),
                                  (np.ones(60), np.zeros(60), np.ones(61))]:
            with self.assertRaises(ValueError):
                learning.promotion_gate(actual, old, new)


class ChronologyTests(unittest.TestCase):
    def test_real_tuning_runs_for_both_estimators(self):
        features = feature_fixture().iloc[:600].copy()
        features["next_open_to_close_return"] = np.sin(np.arange(600) / 11) * .01
        for model in learning.MODELS:
            with self.subTest(model=model), patch.object(learning, "_available_features", return_value=["x"]), learning.threadpool_limits(limits=1):
                candidate, columns, _, params = learning._candidate(features, "open_to_close", model)
                self.assertTrue(np.isfinite(candidate.predict(features.tail(5)[columns])).all())
                self.assertIn("ridge__alpha" if model == "ridge" else "learning_rate", params)

    def bundle(self):
        return {"trained_at_utc": "2024-01-02T22:00:00Z", "trained_through": "2023-12-29"}

    def test_only_future_completed_nonoverlapping_five_day_outcomes(self):
        features = feature_fixture()
        evaluation = learning.unseen_outcomes(features, self.bundle(), "open_to_close_5d")
        self.assertEqual(len(evaluation), 60)
        self.assertGreater(evaluation.index.min(), pd.Timestamp("2024-01-02"))
        self.assertTrue((evaluation["next_date"].iloc[1:].to_numpy() > evaluation["next_5d_date"].iloc[:-1].to_numpy()).all())
        self.assertTrue((evaluation["next_5d_date"] <= features.attrs["input_as_of"]).all())

    def test_consumed_evidence_and_incomplete_labels_are_excluded(self):
        features = feature_fixture()
        evaluation = learning.unseen_outcomes(features, self.bundle(), "open_to_close", "2025-04-01")
        self.assertGreater(evaluation.index.min(), pd.Timestamp("2025-04-01"))
        self.assertTrue(evaluation["next_date"].notna().all())
        features.attrs["input_as_of"] = pd.Timestamp("2024-01-02")
        self.assertTrue(learning.unseen_outcomes(features, self.bundle(), "open_to_close").empty)

    def test_unverified_or_future_provenance_is_rejected(self):
        for stamp in [None, "2024-01-01", "2099-01-01T00:00:00Z"]:
            with self.assertRaises(ValueError):
                learning.unseen_outcomes(feature_fixture(), {**self.bundle(), "trained_at_utc": stamp}, "open_to_close")

    def test_candidate_tuning_never_sees_promotion_data(self):
        features = feature_fixture()
        training = features.iloc[:600]
        calls = []
        class FakeSearch:
            def __init__(self, *args, **kwargs):
                self.best_estimator_ = DummyRegressor(strategy="constant", constant=.01)
                self.best_params_ = {"ridge__alpha": 1.}
            def fit(self, x, y):
                calls.append(x.index)
                self.best_estimator_.fit(x, y)
            def predict(self, x):
                return self.best_estimator_.predict(x)
        with patch.object(learning, "GridSearchCV", FakeSearch), patch.object(learning, "_available_features", return_value=["x"]):
            model, columns, _, _ = learning._candidate(training, "open_to_close_5d", "ridge")
        validation_start = training.tail(63).index.min()
        for dates in calls:
            self.assertLess(features.loc[dates, "next_5d_date"].max(), validation_start)
        self.assertEqual(columns, ["x"])
        self.assertEqual(len(model.predict(features.iloc[600:][columns])), 300)


class LearningIntegrationTests(unittest.TestCase):
    def setup_incumbent(self, root, model="ridge", target="open_to_close"):
        prefix = learning._artifact_prefix("AAA", model, target)
        estimator = DummyRegressor(strategy="constant", constant=-.01).fit([[0]], [-.01])
        bundle = {"ticker": "AAA", "model_type": model, "target_key": target, "model": estimator,
                  "features": ["x"], "history_start": "2015-01-01", "trained_at_utc": "2024-01-02T22:00:00Z", "trained_through": "2023-12-29"}
        paths = publish_generation(root, prefix, bundle, {}, {}, pd.DataFrame({"return": [.01]}))
        return prefix, paths

    def evaluation_context(self, root, prefix, candidate=.01):
        from contextlib import ExitStack
        stack = ExitStack()
        stack.enter_context(patch.object(learning, "MODEL_DIR", root))
        stack.enter_context(patch.object(learning, "_model_artifact_paths", side_effect=lambda *args: resolve_generation(root, prefix)))
        stack.enter_context(patch.object(learning, "refresh_search_prices"))
        stack.enter_context(patch.object(learning, "read_csv", side_effect=lambda path, **kwargs: pd.DataFrame() if "prices" in str(path) else pd.read_csv(path, **kwargs)))
        stack.enter_context(patch.object(learning, "_drop_incomplete_session", return_value=pd.DataFrame(index=feature_fixture().index)))
        stack.enter_context(patch.object(learning, "_load_training_fundamentals", return_value=(None, "unavailable")))
        stack.enter_context(patch.object(learning, "_load_market_data", return_value=pd.DataFrame()))
        stack.enter_context(patch.object(learning, "build_features", return_value=feature_fixture()))
        model = DummyRegressor(strategy="constant", constant=candidate).fit(pd.DataFrame({"x": [0]}), [candidate])
        stack.enter_context(patch.object(learning, "_candidate", return_value=(model, ["x"], None, {"ridge__alpha": 1.})))
        return stack

    def test_promotes_and_rolls_back_both_models_and_periods(self):
        for model in learning.MODELS:
            for target in learning.MODEL_TARGETS:
                with self.subTest(model=model, target=target), tempfile.TemporaryDirectory() as directory:
                    root = Path(directory)
                    prefix, old_paths = self.setup_incumbent(root, model, target)
                    with self.evaluation_context(root, prefix, .01 if target == "open_to_close" else .02):
                        report = learning.evaluate_model("AAA", model, target)
                        if learning.horizon(target) >= 15:
                            self.assertEqual(report["status"], "waiting")
                            self.assertEqual(resolve_generation(root, prefix)[0], old_paths[0])
                            continue
                        self.assertEqual(report["status"], "promoted")
                        current = resolve_generation(root, prefix)
                        self.assertNotEqual(current[0], old_paths[0])
                        self.assertTrue(old_paths[0].exists())
                        bundle = joblib.load(current[0])
                        self.assertEqual(bundle["target_key"], target)
                        self.assertEqual(learning.evaluate_model("AAA", model, target)["due"], False)
                        rolled_back = learning.rollback_model("AAA", model, target)
                        self.assertEqual(rolled_back["status"], "rolled_back")
                        restored = joblib.load(resolve_generation(root, prefix)[0])
                        self.assertEqual(restored["model"].constant, -.01)
                        self.assertGreaterEqual(len(list((root / ".learning" / prefix).glob("*.json"))), 2)

    def test_rejected_candidate_keeps_current_and_consumes_evaluation_window(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prefix, paths = self.setup_incumbent(root)
            with self.evaluation_context(root, prefix, -.01):
                report = learning.evaluate_model("AAA", "ridge", "open_to_close")
                self.assertEqual(report["status"], "retained")
                self.assertEqual(resolve_generation(root, prefix)[0], paths[0])
                self.assertIsNotNone(report["consumed_through"])

    def test_insufficient_data_does_not_train_or_replace(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prefix, paths = self.setup_incumbent(root)
            with self.evaluation_context(root, prefix), patch.object(learning, "unseen_outcomes", return_value=feature_fixture().iloc[:20]), patch.object(learning, "_candidate") as fit:
                self.assertEqual(learning.evaluate_model("AAA", "ridge", "open_to_close")["status"], "waiting")
                fit.assert_not_called()
                self.assertEqual(resolve_generation(root, prefix)[0], paths[0])

    def test_errors_do_not_replace_model_or_consume_new_outcomes(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prefix, paths = self.setup_incumbent(root)
            with self.evaluation_context(root, prefix), patch.object(learning, "_candidate", side_effect=RuntimeError("provider unavailable")), self.assertLogs(learning.log, level="ERROR"):
                report = learning.evaluate_model("AAA", "ridge", "open_to_close")
                self.assertEqual(report["status"], "error")
                self.assertIsNone(report["consumed_through"])
                self.assertEqual(resolve_generation(root, prefix)[0], paths[0])

    def test_discovery_excludes_hybrid_archived_and_unrelated_artifacts(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for name in ["AAA_ridge_open_to_close_manifest.json", "BBB_open_to_close_5d_next_close.joblib",
                         "CCC_hybrid_open_to_close_manifest.json", "random_metrics.json"]:
                (root / name).write_text("{}")
            with patch.object(learning, "MODEL_DIR", root):
                self.assertEqual(learning.discover_models(), [("AAA", "ridge", "open_to_close"), ("BBB", "hist_gradient_boosting", "open_to_close_5d")])

    def test_archive_does_not_activate_and_stale_promotion_is_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prefix, old = self.setup_incumbent(root)
            digest = hashlib.sha256(old[0].read_bytes()).hexdigest()
            archived = publish_generation(root, prefix, {"model": "candidate"}, {}, {}, pd.DataFrame({"x": [1]}), activate=False)
            self.assertEqual(resolve_generation(root, prefix)[0], old[0])
            with self.assertRaisesRegex(RuntimeError, "changed"):
                activate_generation(root, prefix, archived[0].parent.name, expected_model_sha256="stale")
            activate_generation(root, prefix, archived[0].parent.name, expected_model_sha256=digest)
            with self.assertRaisesRegex(RuntimeError, "changed"):
                publish_generation(root, prefix, {}, {}, {}, pd.DataFrame(), expected_model_sha256=digest)


if __name__ == "__main__":
    unittest.main()
