import json
import tempfile
import unittest
from types import SimpleNamespace
from pathlib import Path
from unittest.mock import patch
import numpy as np
import pandas as pd
from sp500_ml import hybrid_feedback as h
from sp500_ml.sessions import execution_window

class FakeReg:
    def predict(self,x):return np.full(len(x),-.01)
class FakeClassifier:
    def __init__(self,p):self.p=p
    def predict_proba(self,x):return np.tile([1-self.p,self.p],(len(x),1))

class FeedbackTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(dir=Path.cwd())
        self.path=Path(self.tmp.name)/'ledger.sqlite'
        self.db=h.connect(self.path,'abc')
        self.now=pd.Timestamp('2026-11-20T23:00:00Z')
    def tearDown(self):self.db.close();self.tmp.cleanup()
    def seed(self,offset,n,base=.001,actual=-.001,shadow=None,version=None):
        for i in range(offset,offset+n):
            day=pd.Timestamp('2025-01-01')+pd.Timedelta(days=i)
            self.db.execute('INSERT INTO forecasts VALUES(?,?,?,?,?,?,?,?,?,?,?)',
                (str(day.date()),'AAPL',str(day.date()),'2025-01-01T00:00:00Z',base,base,1,shadow,version,actual,'2025-01-01T00:00:00Z'))
        self.db.commit()
    def test_baseline_recipe_has_upward_only_spy_overlay_and_full_retained_size(self):
        bundle=dict(tickers=['AAPL'],features=['x'],reg=FakeReg(),cb=FakeClassifier(.48),lr=FakeClassifier(.48),
            global_bias=0.,ordinary={'AAPL':0.},recent={'AAPL':0.},
            volatility_bounds={'AAPL':[.01,.02]},market_cut=.02,volume_cuts={'AAPL':1.},magnitude_cap=.01)
        x=pd.DataFrame(dict(x=[0.],volatility_5d=[.03],market_volatility_20d=[.03],volume_ratio_20d=[0.],market_return_20d=[-.01]))
        self.assertAlmostEqual(h.base_forecast(bundle,'AAPL',x),.006)
        x['market_return_20d']=.01
        self.assertAlmostEqual(h.base_forecast(bundle,'AAPL',x),-.001)
    def test_waits_for_twenty_completed_sessions(self):
        self.seed(0,19)
        self.assertEqual(h.learn(self.db,['AAPL'],self.now)['event'],'collecting_completed_predictions')
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM versions').fetchone()[0],1)
    def test_candidate_is_frozen_then_promoted_only_on_later_shadow_predictions(self):
        self.seed(0,20)
        result=h.learn(self.db,['AAPL'],self.now)
        self.assertEqual(result['event'],'candidate_created')
        self.assertAlmostEqual(result['correction']['stocks']['AAPL'],-.002)
        self.seed(20,19,shadow=-.001,version=2)
        self.assertEqual(h.learn(self.db,['AAPL'],self.now)['event'],'shadow_testing')
        self.seed(39,1,shadow=-.001,version=2)
        result=h.learn(self.db,['AAPL'],self.now)
        self.assertEqual(result['event'],'promoted')
        self.assertEqual(result['candidate_scores']['correct'],20)
        self.assertEqual(self.db.execute("SELECT id FROM versions WHERE state='active'").fetchone()[0],2)
        self.assertEqual(h.learn(self.db,['AAPL'],self.now)['new_learning_sessions'],0)
    def test_rejects_lower_mae_without_direction_improvement(self):
        self.seed(0,20,actual=.003)
        h.learn(self.db,['AAPL'],self.now)
        self.seed(20,20,actual=.003,shadow=.003,version=2)
        result=h.learn(self.db,['AAPL'],self.now)
        self.assertEqual(result['event'],'rejected')
        self.assertEqual(self.db.execute("SELECT id FROM versions WHERE state='active'").fetchone()[0],1)
    def test_incomplete_panels_never_train(self):
        self.seed(0,20)
        self.assertEqual(h.learn(self.db,['AAPL','MSFT'],self.now)['completed_sessions'],0)
    def test_artifact_isolation_and_minimum_windows(self):
        with self.assertRaises(ValueError):h.connect(self.path,'different')
        with self.assertRaises(ValueError):h.connect(self.path,'abc',train_sessions=1)
    def test_record_is_prospective_immutable_and_deduplicated(self):
        day=pd.Timestamp('2026-11-19');close,opening,execution=execution_window(day)
        now=close+pd.Timedelta(minutes=5)
        self.db.execute("UPDATE versions SET created='2025-01-01T00:00:00Z'");self.db.commit()
        self.assertEqual(h.record(self.db,{'AAPL':.01},day,now,['AAPL']),1)
        self.assertEqual(h.record(self.db,{'AAPL':.99},day,now,['AAPL']),0)
        self.assertEqual(self.db.execute('SELECT base FROM forecasts').fetchone()[0],.01)
        with self.assertRaises(ValueError):h.record(self.db,{'AAPL':.01},day,opening,['AAPL'])
    def test_settlement_waits_for_close_and_matching_target(self):
        signal=pd.Timestamp('2026-11-19');close,opening,end=execution_window(signal)
        now=close+pd.Timedelta(minutes=1)
        self.db.execute("UPDATE versions SET created='2025-01-01T00:00:00Z'");self.db.commit()
        h.record(self.db,{'AAPL':.01},signal,now,['AAPL'])
        frame=pd.DataFrame({h.LABEL:[-.01],h.END:[end]},index=[signal])
        target_close=execution_window(end)[0]
        self.assertEqual(h.settle(self.db,{'AAPL':frame},target_close-pd.Timedelta(seconds=1)),0)
        self.assertEqual(h.settle(self.db,{'AAPL':frame},target_close+pd.Timedelta(seconds=1)),1)
        frame[h.LABEL]=.9
        self.assertEqual(h.settle(self.db,{'AAPL':frame},target_close+pd.Timedelta(seconds=2)),0)
        self.assertEqual(self.db.execute('SELECT actual FROM forecasts').fetchone()[0],-.01)
    def test_error_correction_is_capped(self):
        self.seed(0,20,actual=-.9)
        result=h.learn(self.db,['AAPL'],self.now)
        self.assertEqual(result['correction']['stocks']['AAPL'],-.0025)
    def test_training_purges_targets_and_separates_calibration(self):
        from sp500_ml.sessions import _calendar
        sessions=_calendar(2025).sessions_in_range('2024-01-02','2025-06-30')[:221]
        dates=sessions[:-1]
        y=np.where(np.arange(len(dates))%2,.005,-.005)
        frame=pd.DataFrame({'x':np.sin(np.arange(len(dates))),h.LABEL:y,h.END:sessions[1:],
            'volatility_5d':.02,'market_volatility_20d':.015,'volume_ratio_20d':.5},index=dates)
        class Reg(FakeReg):
            def fit(self,x,y):self.fit_end=x.index.max();return self
        class Classifier(FakeClassifier):
            def __init__(self,**kw):super().__init__(.6)
            def fit(self,x,y):return self
        fake=SimpleNamespace(CatBoostRegressor=lambda **kw:Reg(),CatBoostClassifier=Classifier)
        with patch.dict('sys.modules',{'catboost':fake}),patch('sp500_ml.features._available_features',return_value=['x']):
            bundle=h.fit_base([frame,frame],['AAPL','MSFT'],now=self.now)
        cutoff=pd.Timestamp(bundle['calibration_start'])
        self.assertLess(bundle['reg'].fit_end,cutoff)
        self.assertEqual(bundle['reg'].fit_end,dates[-62])
        self.assertEqual(bundle['tickers'],['AAPL','MSFT'])
        self.assertTrue(np.isfinite(bundle['magnitude_cap']))

    def test_process_lock(self):
        with h.ledger_lock(self.path):
            with self.assertRaises(ValueError):
                with h.ledger_lock(self.path):pass

if __name__=='__main__':unittest.main()
