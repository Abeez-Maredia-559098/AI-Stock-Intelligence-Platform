import unittest
from io import BytesIO
from unittest.mock import patch
import joblib
import numpy as np
import pandas as pd

from sp500_ml import peer_confirmed_ridge as peer
from sp500_ml.models import _artifact_prefix
from sp500_ml.horizons import target_date_column
from sp500_ml.models import MODEL_TARGET_COLUMNS


class ConstantEstimator:
    def __init__(self, value): self.value = value
    def predict(self, frame): return np.full(len(frame), self.value)
    def predict_proba(self, frame):
        return np.tile([1-self.value, self.value], (len(frame), 1))


class PeerRuleTests(unittest.TestCase):
    def test_support_scope_and_distinct_artifacts(self):
        for ticker in (*peer.SYMBOLS, "AMD", "TSLA", "COST", "BRK-B"):
            self.assertEqual(peer.validate_selection(ticker), ticker)
            self.assertNotEqual(_artifact_prefix(ticker, peer.TYPE), _artifact_prefix(ticker, "ridge"))
        for ticker, target in [("^VIX", "open_to_close"), ("AAPL", "unsupported")]:
            with self.assertRaises(ValueError): peer.validate_selection(ticker, target)

    def test_strict_confirmation_boundary_and_inclusive_confidence(self):
        ref = np.array([.001, -.001, .001, -.001])
        probability = np.array([.44, .56, .44, .56])
        group = np.ones(4, int)
        hot = np.array([False, False, True, True])
        # Aligned confirmation must strictly exceed each group's cutoff.
        aligned = np.array([.100, -.175, .075, -.15])
        z = aligned * -np.sign(ref)
        output, flipped, cutoffs, _, _ = peer.apply_rule(ref, probability, group, hot, z, z)
        np.testing.assert_array_equal(flipped, False)
        output, flipped, _, _, _ = peer.apply_rule(ref, probability, group, hot,
                                                  (aligned+1e-8)*-np.sign(ref),
                                                  (aligned+1e-8)*-np.sign(ref))
        np.testing.assert_array_equal(flipped, True)
        np.testing.assert_allclose(output, -6*ref)
        output, flipped, _, support, _ = peer.apply_rule(
            np.array([-.001]), np.array([.55]), np.array([0]), np.array([False]),
            np.array([1.]), np.array([1.]))
        self.assertTrue(flipped[0])
        self.assertEqual(support[0], .55)

    def test_mixed_peer_dates_and_missing_peers_rejected(self):
        with self.assertRaises(ValueError): peer.forecast_panel({}, pd.DataFrame({"symbol":["AAPL"]}))
        frame=pd.DataFrame({"symbol":peer.SYMBOLS}, index=pd.date_range("2026-01-01", periods=6))
        with self.assertRaises(ValueError): peer.forecast_panel({},frame)

    def test_forecast_and_serialized_artifact_keep_peer_rule(self):
        frame=pd.DataFrame({"symbol":peer.SYMBOLS, "intraday_return":.01,
                            "volatility_20d":.01,"volatility_5d":.02,
                            "market_volatility_20d":.01},
                           index=[pd.Timestamp("2026-11-05")]*6)
        model=dict(features=["intraday_return"], regressors={s:ConstantEstimator(-.01) for s in peer.SYMBOLS},
                   classifiers={s:[ConstantEstimator(.8)]*3 for s in peer.SYMBOLS},
                   boundaries={s:np.array([.015,.025]) for s in peer.SYMBOLS},
                   market_cutoff=.02,shared=0.,specific={s:0. for s in peer.SYMBOLS},
                   shifts={(s,flag):0. for s in peer.SYMBOLS for flag in [False,True]})
        output=peer.forecast_panel(model,frame)
        self.assertTrue(all(row["reversed"] for row in output.values()))
        self.assertTrue(all(abs(row["predicted_return"]-.006)<1e-12 for row in output.values()))
        self.assertTrue(all(row["confirmation_cutoff"]==-.175 for row in output.values()))
        memory=BytesIO();joblib.dump(model,memory);memory.seek(0)
        self.assertEqual(output,peer.forecast_panel(joblib.load(memory),frame))

    def test_fitting_purges_outcomes_and_ignores_signal_labels(self):
        rng=np.random.default_rng(12)
        dates=pd.bdate_range("2024-01-01",periods=240)
        label=MODEL_TARGET_COLUMNS["open_to_close"]
        end=target_date_column("open_to_close")
        frames=[]
        for symbol in (*peer.SYMBOLS, "AMD"):
            f=pd.DataFrame({"symbol":symbol,"intraday_return":rng.normal(0,.01,240),
                            "volatility_20d":rng.uniform(.01,.03,240),
                            "volatility_5d":rng.uniform(.01,.03,240),
                            "market_volatility_20d":rng.uniform(.01,.03,240),
                            "ratio":rng.uniform(0,2,240),"short":rng.normal(0,.1,240),
                            "long":rng.normal(0,.1,240),label:rng.normal(0,.02,240),
                            end:list(dates[1:])+[dates[-1]+pd.Timedelta(days=1)]},index=dates)
            frames.append(f)
        rows=pd.concat(frames).sort_index()
        with patch("sp500_ml.features._available_features",return_value=["intraday_return"]):
            first=peer.fit_panel(rows,dates[-61],dates[-1])
            poisoned=rows.copy()
            poisoned.loc[poisoned[end]>=dates[-1],label]=10000.
            second=peer.fit_panel(poisoned,dates[-61],dates[-1])
        self.assertLess(pd.Timestamp(first["fit_through"]), dates[-61])
        self.assertLess(pd.Timestamp(first["trained_through"]), dates[-1])
        self.assertEqual(first["shared"],second["shared"])
        self.assertEqual(first["shifts"],second["shifts"])
        for s in peer.SYMBOLS:
            np.testing.assert_equal(first["boundaries"][s],second["boundaries"][s])

    def test_external_stock_uses_reference_peers_without_contaminating_anchor_forecasts(self):
        symbols=(*peer.SYMBOLS, "AMD")
        frame=pd.DataFrame({"symbol":symbols,"intraday_return":[.01]*6+[-.02],
                            "volatility_20d":.01,"volatility_5d":.02,
                            "market_volatility_20d":.01},
                           index=[pd.Timestamp("2026-11-05")]*7)
        model=dict(symbols=symbols,features=["intraday_return"],
                   regressors={s:ConstantEstimator(-.01) for s in symbols},
                   classifiers={s:[ConstantEstimator(.8)]*3 for s in symbols},
                   boundaries={s:np.array([.015,.025]) for s in symbols},
                   market_cutoff=.02,shared=0.,specific={s:0. for s in symbols},
                   shifts={(s,flag):0. for s in symbols for flag in [False,True]})
        output=peer.forecast_panel(model,frame)
        self.assertEqual(set(output),set(symbols))
        self.assertAlmostEqual(output["AMD"]["confirmation"],-.5)
        self.assertFalse(output["AMD"]["reversed"])
        self.assertTrue(all(output[s]["reversed"] for s in peer.SYMBOLS))
        frame.loc[frame.symbol=="AMD","intraday_return"]=.01
        output=peer.forecast_panel(model,frame)
        self.assertTrue(output["AMD"]["reversed"])
        self.assertAlmostEqual(output["AMD"]["predicted_return"],.006)
        with self.assertRaises(ValueError):
            peer.forecast_panel(model,frame[frame.symbol!="AMD"])

    def test_target_panel_loads_and_aligns_reference_peers(self):
        dates=pd.bdate_range("2025-01-01",periods=240)
        def frame(symbol, market):
            own_dates=dates[20:] if symbol=="AMD" else dates
            f=pd.DataFrame({"daily_range":.02,"volatility_20d":.01,
                            "return_5d":.01,"return_60d":.02},index=own_dates)
            f.attrs["input_as_of"]=dates[-2] if symbol=="AMD" else dates[-1]
            return f
        with patch("sp500_ml.features._load_market_data",return_value=None), patch("sp500_ml.pooled_catboost._features",side_effect=frame) as loader:
            rows,common=peer.load_panel("AMD")
        self.assertEqual(set(rows.symbol),set((*peer.SYMBOLS,"AMD")))
        self.assertEqual(loader.call_count,7)
        self.assertEqual(common[-1],dates[-2])
        self.assertTrue(rows.groupby(level=0).size().eq(7).all())

    def test_expanded_training_does_not_attribute_original_benchmarks_to_new_stock(self):
        dates=pd.bdate_range("2025-01-01",periods=200)
        model=dict(features=[],trained_through=dates[-2].date().isoformat(),
                   training_rows=700,calibration_rows=350,
                   calibration_start=dates[-61].date().isoformat())
        for symbol in ["AMD","AAPL"]:
            with patch.object(peer,"load_panel",return_value=(None,list(dates))), patch.object(peer,"fit_panel",return_value=model), patch("sp500_ml.artifacts.publish_generation") as publish:
                peer.train(symbol)
            metrics=publish.call_args.args[3]
            self.assertEqual(metrics["supported_universe"],"S&P 500")
            self.assertEqual(bool(metrics["research_benchmarks"]),symbol=="AAPL")
            self.assertEqual(publish.call_args.args[2]["rule_version"],peer.VERSION)


if __name__=="__main__":unittest.main()
