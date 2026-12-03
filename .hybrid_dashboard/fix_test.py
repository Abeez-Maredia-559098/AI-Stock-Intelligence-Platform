from pathlib import Path
p=Path('C:/stock-intelligence-yahoo-sqlite/.hybrid_dashboard/test_learning_dashboard.py');s=p.read_text()
start=s.index("        with patch.object(d,'validate_selection',return_value='AAPL')")
end=s.index('    def test_registered',start)
s=s[:start]+'''        with (patch.object(d,'validate_selection',return_value='AAPL'),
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
'''+s[end:]
p.write_text(s);compile(s,'test_learning_dashboard.py','exec')
