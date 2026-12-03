import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch
import numpy as np
import pandas as pd
from sp500_ml import hybrid_feedback as feedback,peer_confirmed_ridge as peer,learning_dashboard as dashboard
from sp500_ml.horizons import TARGET_HORIZONS,target_date_column
from sp500_ml.models import MODEL_TARGET_COLUMNS,_artifact_prefix
from sp500_ml.sessions import _calendar,execution_window

class Regressor:
    def fit(self,x,y):self.x=x.copy();self.y=np.array(y);return self
    def predict(self,x):return np.full(len(x),.001)
class Classifier:
    def fit(self,x,y):return self
    def predict_proba(self,x):return np.tile([.4,.6],(len(x),1))

class MultiPeriodTests(unittest.TestCase):
    def test_all_periods_are_valid_and_have_distinct_artifacts(self):
        for model,validate in [('peer_confirmed_ridge',peer.validate_selection),('self_learning_catboost',dashboard.validate_selection)]:
            keys=[]
            for target in TARGET_HORIZONS:
                self.assertEqual(validate('AAPL',target),'AAPL');keys.append(_artifact_prefix('AAPL',model,target))
            self.assertEqual(len(set(keys)),7)
    def test_long_feedback_targets_cannot_settle_as_next_day_results(self):
        for target,days in TARGET_HORIZONS.items():
            with self.subTest(target=target),tempfile.TemporaryDirectory(dir=Path.cwd()) as folder:
                db=feedback.connect(Path(folder)/'ledger.sqlite',target)
                try:
                    db.execute("UPDATE versions SET created='2024-01-01T00:00:00Z'");db.commit()
                    signal=pd.Timestamp('2025-01-02');close,opening,entry=execution_window(signal)
                    exit=_calendar(entry.year).session_offset(entry,days-1)
                    feedback.record(db,{'AAPL':.001},signal,close+pd.Timedelta(minutes=1),['AAPL'],target)
                    self.assertEqual(db.execute('SELECT execution FROM forecasts').fetchone()[0],str(exit.date()))
                    frame=pd.DataFrame({MODEL_TARGET_COLUMNS[target]:[.03],target_date_column(target):[exit]},index=[signal])
                    exitclose=execution_window(exit)[0]
                    self.assertEqual(feedback.settle(db,{'AAPL':frame},exitclose-pd.Timedelta(seconds=1),target),0)
                    self.assertEqual(feedback.settle(db,{'AAPL':frame},exitclose+pd.Timedelta(seconds=1),target),1)
                    self.assertEqual(db.execute('SELECT actual FROM forecasts').fetchone()[0],.03)
                finally:db.close()
    def test_hybrid_weekly_and_yearly_training_use_the_correct_labels_and_purge(self):
        dates=_calendar(2024).sessions_in_range('2023-01-03','2025-12-31')
        fake=SimpleNamespace(CatBoostRegressor=lambda **kw:Regressor(),CatBoostClassifier=lambda **kw:Classifier())
        for target in ['open_to_close_5d','open_to_close_252d']:
            days=TARGET_HORIZONS[target];idx=dates[:450];n=len(idx)
            frame=pd.DataFrame({'x':np.sin(np.arange(n)), 'volatility_5d':.02,'market_volatility_20d':.015,'volume_ratio_20d':.3,
                               MODEL_TARGET_COLUMNS[target]:np.where(np.arange(n)%2,.02,-.02),
                               target_date_column(target):dates[days:days+n]},index=idx)
            frame[MODEL_TARGET_COLUMNS['open_to_close']]=999.
            with patch.dict('sys.modules',{'catboost':fake}),patch('sp500_ml.features._available_features',return_value=['x']):
                bundle=feedback.fit_base([frame,frame],['AAPL','MSFT'],now=pd.Timestamp('2026-11-21T00:00:00Z'),target=target)
            self.assertEqual(bundle['target_key'],target)
            self.assertTrue(np.all(np.abs(bundle['reg'].y)==.02))
            cutoff=pd.Timestamp(bundle['calibration_start'])
            ends=frame.loc[bundle['reg'].x.index.unique(),target_date_column(target)]
            self.assertTrue((ends<cutoff).all())
    def test_peer_weekly_calibration_never_reads_unsettled_target_labels(self):
        rng=np.random.default_rng(42);dates=pd.bdate_range('2023-01-02',periods=400);target='open_to_close_5d';label=MODEL_TARGET_COLUMNS[target];end=target_date_column(target)
        frame=pd.DataFrame({'intraday_return':rng.normal(0,.01,400),'volatility_5d':rng.uniform(.01,.03,400),
            'volatility_20d':rng.uniform(.01,.03,400),'market_volatility_20d':rng.uniform(.01,.03,400),
            'ratio':rng.uniform(0,2,400),'short':rng.normal(0,.1,400),'long':rng.normal(0,.1,400),
            label:rng.normal(0,.03,400),end:list(dates[5:])+[pd.NaT]*5,
            MODEL_TARGET_COLUMNS['open_to_close']:999.},index=dates)
        rows=pd.concat([frame.assign(symbol=s) for s in peer.SYMBOLS]).sort_index()
        with patch('sp500_ml.features._available_features',return_value=['intraday_return']):
            model=peer.fit_panel(rows,dates[-100],dates[-1],target)
            poisoned=rows.copy();poisoned.loc[poisoned[end]>=dates[-1],label]=10000.
            other=peer.fit_panel(poisoned,dates[-100],dates[-1],target)
        self.assertEqual(model['shared'],other['shared'])
        self.assertEqual(model['shifts'],other['shifts'])
        self.assertLess(pd.Timestamp(model['fit_through']),dates[-104])
    def test_peer_forecast_applies_shared_learning_and_keeps_base_detail(self):
        from io import BytesIO
        from sp500_ml.history import START_DATE
        b={'ticker':'AAPL','model_type':peer.TYPE,'target_key':'open_to_close_5d','history_start':START_DATE,
           'rule_version':peer.VERSION,'trained_at_utc':'2025-01-01T00:00:00Z','trained_through':'2025-01-01','model':{'symbols':['AAPL']}}
        stream=BytesIO();import joblib;joblib.dump(b,stream);payload=stream.getvalue()
        path=SimpleNamespace(exists=lambda:True,read_bytes=lambda:payload)
        frame=pd.DataFrame({'symbol':['AAPL'],'close':[100.]},index=[pd.Timestamp('2026-11-20')])
        with patch.object(peer,'load_panel',return_value=(frame,list(frame.index))),patch.object(peer,'forecast_panel',return_value={'AAPL':{'predicted_return':.01}}),patch('sp500_ml.cloud_feedback.apply_feedback',return_value=(.012,{'active_version':2})) as learned:
            record,_,_=peer.predict('AAPL','open_to_close_5d',model_path=path)
            self.assertEqual(record['predicted_return'],.012)
            self.assertEqual(record['peer_confirmation']['predicted_return'],.01)
            self.assertEqual(record['self_learning']['active_version'],2)
            self.assertEqual(learned.call_args.args[1]['target_key'],'open_to_close_5d')

if __name__=='__main__':unittest.main()
