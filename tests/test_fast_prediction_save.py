import os
import unittest
from unittest.mock import patch

from sp500_ml import prediction_store as store


class FastPredictionSaveTests(unittest.TestCase):
    def setUp(self):
        self.env = patch.dict(os.environ, {"CONVEX_URL": "https://isolated.convex.cloud", "PREDICTION_STORE_SECRET": "isolated-secret", "CLERK_JWT_ISSUER_DOMAIN": "https://clerk.example"})
        self.env.start()
        self.addCleanup(self.env.stop)
        self.reload = patch.object(store, "load_environment")
        self.reload.start()
        self.addCleanup(self.reload.stop)
        self.record = {"ticker": "AAPL", "target_key": "open_to_close", "as_of": "2026-07-02", "predicted_return": .02,
                       "model_trained_through": "2026-07-01", "model_trained_at_utc": "2026-07-02T18:00:00Z"}

    def test_signed_reference_is_bound_to_owner_selection_deployment_and_expiry(self):
        with patch.object(store.time, "time", return_value=1000):
            signed = store.prepare_save(self.record, "hash", "alice", "ridge")
        with patch.object(store.time, "time", return_value=1100):
            self.assertEqual(store._prepared_save(signed, "alice", "AAPL", "ridge", "open_to_close"), (self.record, "hash"))
            for args in [("bob", "AAPL", "ridge", "open_to_close"), ("alice", "MSFT", "ridge", "open_to_close"),
                         ("alice", "AAPL", "hybrid", "open_to_close"), ("alice", "AAPL", "ridge", "open_to_close_5d")]:
                with self.assertRaises(ValueError): store._prepared_save(signed, *args)
            with patch.dict(os.environ, {"CONVEX_URL": "https://other.convex.cloud"}), self.assertRaises(ValueError):
                store._prepared_save(signed, "alice", "AAPL", "ridge", "open_to_close")
            with self.assertRaises(ValueError): store._prepared_save(signed[:-1] + ("0" if signed[-1] != "0" else "1"), "alice", "AAPL", "ridge", "open_to_close")
        with patch.object(store.time, "time", return_value=1300), self.assertRaises(ValueError):
            store._prepared_save(signed, "alice", "AAPL", "ridge", "open_to_close")

    def test_all_models_reuse_verified_forecast_and_confirm_in_one_mutation(self):
        for model in ("ridge", "hist_gradient_boosting", "hybrid", "peer_confirmed_ridge", "pooled_catboost", "self_learning_catboost"):
            row = {"_id": "id", "key": "key", "ticker": "AAPL", "modelType": model, "targetKey": "open_to_close",
                   "modelHash": "hash", "signalDate": "2026-07-02", "predictedReturn": .02}
            record = dict(self.record)
            if model == "hybrid":
                record["hybrid"] = {"ridgeReturn": .01, "boostingReturn": .03, "ridgeWeight": .5, "feedbackSamples": 0}
                row["hybrid"] = record["hybrid"]
            signed = store.prepare_save(record, "hash", "alice", model)
            with self.subTest(model=model), patch("sp500_ml.training._load_latest_prediction", side_effect=AssertionError("Forecast must not be rebuilt")), patch.object(store, "apply_hybrid_feedback", return_value=record) as feedback, patch.object(store, "build_prediction", return_value={"key": "key"}) as build, patch.object(store, "call", return_value={"id": "id", "created": True, "prediction": row}) as call:
                result = store.track("AAPL", model, "open_to_close", token="verified", user_id="alice", save_forecast=signed)
                self.assertTrue(result["saved"])
                self.assertEqual(result["rows"], [row])
                self.assertEqual(call.call_count, 1)
                self.assertEqual(call.call_args.args[:2], ("mutation", "record"))
                self.assertEqual(call.call_args.kwargs["token"], "verified")
                self.assertEqual(build.call_count, 1)
                self.assertEqual(feedback.call_count, 0)  # Signed Hybrid forecast already includes this owner's feedback.

    def test_signed_forecast_still_rechecks_closed_recording_window(self):
        signed = store.prepare_save(self.record, "hash", "alice", "ridge")
        with patch.object(store, "build_prediction", side_effect=ValueError("Window closed")), patch.object(store, "call", return_value=[]) as call:
            result = store.track("AAPL", "ridge", "open_to_close", token="token", user_id="alice", save_forecast=signed)
        self.assertFalse(result["saved"])
        self.assertEqual(call.call_args.args[:2], ("query", "history"))

    def test_mismatched_transaction_receipt_is_not_a_save_confirmation(self):
        signed = store.prepare_save(self.record, "hash", "alice", "ridge")
        row = {"_id": "id", "key": "key", "ticker": "WRONG", "modelType": "ridge", "targetKey": "open_to_close", "modelHash": "hash", "signalDate": self.record["as_of"]}
        with patch.object(store, "build_prediction", return_value={"key": "key"}), patch.object(store, "call", return_value={"id": "id", "created": True, "prediction": row}), self.assertRaisesRegex(RuntimeError, "identity"):
            store.track("AAPL", "ridge", "open_to_close", token="token", user_id="alice", save_forecast=signed)


if __name__ == "__main__":
    unittest.main()
