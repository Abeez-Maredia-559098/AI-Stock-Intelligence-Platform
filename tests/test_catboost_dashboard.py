from io import BytesIO
from types import SimpleNamespace
from unittest.mock import patch
import unittest
import tempfile
from pathlib import Path
import joblib
import numpy as np
import pandas as pd
from sp500_ml import catboost_dashboard as dashboard
from sp500_ml import pooled_catboost as pooled
from sp500_ml.history import START_DATE
from sp500_ml.models import MODEL_TARGETS,MODEL_TARGET_COLUMNS
from sp500_ml.horizons import target_date_column


class ConstantModel:
    def predict(self, rows): return np.full(len(rows),.002)
    def fit(self, X,y): self.fit_end=X.index.max();return self


class CatBoostDashboardTests(unittest.TestCase):
    def test_pool_fitting_is_purged_and_returns_provenance_without_writing(self):
        dates=pd.bdate_range("2025-01-01",periods=220)
        label=MODEL_TARGET_COLUMNS["open_to_close"];end=target_date_column("open_to_close")
        frame=pd.DataFrame({"intraday_return":.01,label:.005,end:list(dates[1:])+[dates[-1]+pd.Timedelta(days=1)]},index=dates)
        fake=SimpleNamespace(CatBoostRegressor=lambda **kwargs:ConstantModel())
        with patch.dict("sys.modules",{"catboost":fake}),patch.object(pooled,"_load_market_data",return_value=None),patch.object(pooled,"_features",return_value=frame),patch.object(pooled,"_available_features",return_value=["intraday_return"]),patch.object(pooled,"_artifact",side_effect=AssertionError("Fitting must not overwrite the original artifact")):
            bundle=pooled.fit_pooled(["AMD","AAPL"],"open_to_close")
        self.assertLess(bundle["model"].fit_end,dates[-60])
        self.assertAlmostEqual(bundle["bias"],.003)
        self.assertEqual(bundle["calibration_dates"],60)
        self.assertIsNotNone(pd.Timestamp(bundle["trained_at_utc"]).tzinfo)

    def test_saved_dashboard_forecast_uses_raw_plus_bias(self):
        bundle=dict(ticker="AMD",model_type=dashboard.TYPE,target_key="open_to_close",history_start=START_DATE,
                    rule_version=dashboard.VERSION,trained_at_utc="2026-01-01T00:00:00+00:00",
                    trained_through="2026-01-02",model=ConstantModel(),features=["intraday_return"],bias=-.001)
        buffer=BytesIO();joblib.dump(bundle,buffer);raw=buffer.getvalue()
        path=SimpleNamespace(exists=lambda:True,read_bytes=lambda:raw)
        frame=pd.DataFrame({"intraday_return":[.01],"close":[100.]},index=[pd.Timestamp("2026-01-05")])
        with patch.object(pooled,"_features",return_value=frame),patch("sp500_ml.features._load_market_data",return_value=None):
            record,fingerprint,_=dashboard.predict("AMD",model_path=path)
        self.assertAlmostEqual(record["predicted_return"],.001)
        self.assertEqual(record["catboost"],{"raw_return":.002,"return_bias":-.001})
        self.assertEqual(len(fingerprint),64)

    def test_unsupported_horizons_rejected(self):
        self.assertEqual(dashboard.validate_selection("AMD"),"AMD")
        with self.assertRaises(ValueError):dashboard.validate_selection("AMD","open_to_close_5d")

    def test_original_training_command_still_returns_bias_and_writes_its_requested_artifact(self):
        bundle={"model":ConstantModel(),"features":["intraday_return"],"bias":.003,
                "training_rows":300,"calibration_dates":60}
        with tempfile.TemporaryDirectory(dir=Path.cwd()) as folder:
            path=Path(folder)/"model.joblib"
            with patch.object(pooled,"fit_pooled",return_value=bundle),patch.object(pooled,"_artifact",return_value=path):
                result=pooled.train_pooled(["AAPL","AMD"],"open_to_close")
            self.assertEqual(result["return_bias"],.003)
            self.assertEqual(joblib.load(path)["bias"],.003)


if __name__=="__main__":unittest.main()
