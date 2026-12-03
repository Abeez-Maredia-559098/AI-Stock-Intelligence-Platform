from pathlib import Path
p=Path('C:/stock-intelligence-yahoo-sqlite/.hybrid_learning/test_hybrid_feedback.py')
s=p.read_text().replace('import unittest','import unittest\nfrom types import SimpleNamespace')
method='''    def test_training_purges_targets_and_separates_calibration(self):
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

'''
s=s.replace('    def test_process_lock(self):',method+'    def test_process_lock(self):');p.write_text(s)
