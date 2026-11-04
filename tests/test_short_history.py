import unittest
from unittest.mock import Mock, patch
import numpy as np
import pandas as pd
from sp500_ml import backtest
from sp500_ml.horizons import target_date_column, target_close_column
from sp500_ml.models import MODEL_TARGET_COLUMNS

class ShortHistoryTests(unittest.TestCase):
    def test_small_inner_fold_reports_insufficient_history(self):
        with self.assertRaisesRegex(backtest.DataSufficiencyError, '135.*294.*252-session'):
            backtest._fit_tuned_model('ridge', pd.DataFrame({'x': range(135)}), pd.Series(np.zeros(135)), purge_gap=252)

    def test_outer_folds_allow_inner_tuning_without_shortening_gap(self):
        target='open_to_close_252d'
        dates=pd.bdate_range('2015-01-01', periods=580)
        frame=pd.DataFrame({'x': np.arange(580), 'next_open':100., 'next_close':101., 'next_date':dates+pd.offsets.BDay(), target_close_column(target):120., target_date_column(target):dates+pd.offsets.BDay(252), MODEL_TARGET_COLUMNS[target]:.2},index=dates)
        sizes=[]
        def fit(kind,x,y,alpha,gap):
            self.assertEqual(gap,252)
            self.assertGreaterEqual(len(x),294)
            sizes.append(len(x))
            estimator=Mock()
            def predict(validation):
                self.assertLess(frame.loc[x.index,target_date_column(target)].max(), validation.index.min())
                return np.full(len(validation),.1)
            estimator.predict.side_effect=predict
            return estimator,{}
        with patch.object(backtest,'_fit_tuned_model',side_effect=fit), patch.object(backtest,'_available_features',return_value=['x']):
            backtest._walk_forward_metrics(frame,target_key=target)
        self.assertEqual(len(sizes),5)
        with self.assertRaisesRegex(backtest.DataSufficiencyError,'shorter forecast'):
            backtest._walk_forward_metrics(frame.iloc[:500],target_key=target)
