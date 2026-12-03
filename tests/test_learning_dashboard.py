import hashlib
from contextlib import nullcontext
from io import BytesIO
from pathlib import Path
from unittest.mock import patch
import unittest
import joblib
import pandas as pd
from sp500_ml import learning_dashboard as d
from sp500_ml import hybrid_feedback as h
from sp500_ml.history import START_DATE
from sp500_ml import models, training
from tests.test_hybrid_feedback import FakeReg, FakeClassifier

class CloudPath:
    data={}
    def __init__(self,key):self.key=key
    def __truediv__(self,name):return CloudPath(self.key+'/'+name)
    def exists(self):return self.key in self.data
    def read_bytes(self):return self.data[self.key]
    def write_bytes(self,value):self.data[self.key]=value

class LearningDashboardTests(unittest.TestCase):
    def bundle(self):
        return dict(version=h.VERSION,ticker='AAPL',model_type=d.TYPE,target_key=h.TARGET,history_start=START_DATE,
            trained_at='2025-01-01T00:00:00Z',settled_through='2025-01-01',
            tickers=['AAPL','MSFT'],features=['x'],reg=FakeReg(),cb=FakeClassifier(.48),lr=FakeClassifier(.48),
            global_bias=0.,ordinary={'AAPL':0.,'MSFT':0.},recent={'AAPL':0.,'MSFT':0.},
            volatility_bounds={'AAPL':[.01,.02],'MSFT':[.01,.02]},market_cut=.02,
            volume_cuts={'AAPL':1.,'MSFT':1.},magnitude_cap=.01)
    def frame(self,day):
        index=pd.DatetimeIndex(['2026-11-19','2026-11-20'])
        f=pd.DataFrame(dict(x=[0.,0.],close=[100.,101.],volatility_5d=[.03,.03],market_volatility_20d=[.03,.03],
            volume_ratio_20d=[0.,0.],market_return_20d=[-.01,-.01],
            **{h.LABEL:[-.01,float('nan')],h.END:[pd.Timestamp('2026-11-20'),pd.NaT]}),index=index)
        return f.loc[:day]
    def test_cloud_state_persists_records_and_settlement_across_requests(self):
        CloudPath.data={}
        path=CloudPath('artifact');buf=BytesIO();joblib.dump(self.bundle(),buf);path.write_bytes(buf.getvalue())
        now=pd.Timestamp('2026-11-19T22:00:00Z')
        with (patch.object(d,'validate_selection',return_value='AAPL'),
              patch('sp500_ml.paths.MODEL_DIR',CloudPath('models')),
              patch('sp500_ml.cloud_data.exclusive_cloud_operation',side_effect=lambda key:nullcontext()),
              patch('sp500_ml.regime_forward._load',return_value=[self.frame('2026-11-19')]*2),
              patch.object(h,'utc_now',return_value=now)):
            record,digest,_=d.predict('AAPL',model_path=path)
            self.assertTrue(record['self_learning']['recorded'])
            self.assertEqual(record['self_learning']['active_version'],1)
            ledger=CloudPath('models/feedback_'+digest+'.sqlite')
            self.assertTrue(ledger.exists())
            first=ledger.read_bytes()
            d.predict('AAPL',model_path=path)
            import sqlite3
            db=sqlite3.connect(':memory:');db.deserialize(ledger.read_bytes())
            self.assertEqual(db.execute('SELECT count(*) FROM forecasts').fetchone()[0],2);db.close()
        with (patch.object(d,'validate_selection',return_value='AAPL'),
              patch('sp500_ml.paths.MODEL_DIR',CloudPath('models')),
              patch('sp500_ml.cloud_data.exclusive_cloud_operation',side_effect=lambda key:nullcontext()),
              patch('sp500_ml.regime_forward._load',return_value=[self.frame('2026-11-20')]*2),
              patch.object(h,'utc_now',return_value=pd.Timestamp('2026-11-20T22:00:00Z'))):
            record,_,_=d.predict('AAPL',model_path=path)
            self.assertEqual(record['self_learning']['completed_sessions'],1)
            db=sqlite3.connect(':memory:');db.deserialize(ledger.read_bytes())
            self.assertEqual(db.execute('SELECT count(*) FROM forecasts WHERE actual IS NOT NULL').fetchone()[0],2)
            self.assertEqual(db.execute('SELECT count(*) FROM forecasts').fetchone()[0],4);db.close()
    def test_registered_and_dispatches_training_and_prediction(self):
        self.assertIn(d.TYPE,models.MODEL_TYPES)
        with patch.object(d,'train',return_value='trained') as train:
            self.assertEqual(training.train_model('AAPL',model_type=d.TYPE),'trained')
            train.assert_called_once()
        with patch.object(d,'predict',return_value=({'predicted_return':.01},'hash',Path('model'))) as predict:
            self.assertEqual(training._forecast_latest_close('AAPL',d.TYPE)[1],'hash')
            predict.assert_called_once()
    def test_worker_updates_only_prepared_selections(self):
        with (patch('sp500_ml.paths.MODEL_DIR') as folder,
              patch('sp500_ml.peer_confirmed_ridge.refresh_prices') as refresh,
              patch.object(d,'predict',return_value=({'self_learning':{'event':'shadow_testing'}},'hash',None)) as predict):
            folder.glob.return_value=[Path('AAPL_self_learning_catboost_open_to_close_manifest.json')]
            result=d.run_prepared()
            refresh.assert_called_once_with('AAPL')
            predict.assert_called_once_with('AAPL','open_to_close')
            self.assertEqual(result[0]['event'],'shadow_testing')

    def test_unknown_period_rejected(self):
        with self.assertRaises(ValueError):d.validate_selection('AAPL','unsupported')

if __name__=='__main__':unittest.main()
