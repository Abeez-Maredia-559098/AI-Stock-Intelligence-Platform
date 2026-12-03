from pathlib import Path
r=Path('C:/S-P500_AI-main')
p=r/'sp500_ml/learning_dashboard.py';s=p.read_text().replace('"active_version":stored["active_version"] if stored else version["id"],','"active_version":version["id"],\n                   "forecast_version":stored["active_version"] if stored else version["id"],')
s=s.replace('status["learning"].get("training_sessions",0)','status["learning"].get("training_sessions",20 if status["learning"]["event"] in {"shadow_testing","promoted","rejected"} else 0)')
p.write_text(s)
p=r/'tests/test_learning_dashboard.py';s=p.read_text();marker='    def test_only_next_session_supported(self):'
s=s.replace(marker,'''    def test_worker_updates_only_prepared_selections(self):
        with (patch('sp500_ml.paths.MODEL_DIR') as folder,
              patch('sp500_ml.peer_confirmed_ridge.refresh_prices') as refresh,
              patch.object(d,'predict',return_value=({'self_learning':{'event':'shadow_testing'}},'hash',None)) as predict):
            folder.glob.return_value=[Path('AAPL_self_learning_catboost_open_to_close_manifest.json')]
            result=d.run_prepared()
            refresh.assert_called_once_with('AAPL')
            predict.assert_called_once_with('AAPL')
            self.assertEqual(result[0]['event'],'shadow_testing')

'''+marker);p.write_text(s)
p=r/'HYBRID_FEEDBACK.md';s=p.read_text();s+='''

## Dashboard integration

Select **Self-learning CatBoost hybrid** in the main model selector (next-session forecasts). Preparing a stock trains the original six-stock pool plus that selected stock if necessary, and publishes a verified Convex generation. The original six-stock historical scores do not validate other selections. AAPL's first dashboard generation is prepared during integration.

Dashboard feedback is persisted as an integrity-checked `models/feedback_<artifact SHA256>.sqlite` Convex dataset. Cloud operation leases serialize read/learn/write cycles across API workers. Each artifact has its own ledger; this does not reuse or overwrite the standalone CLI's local ledger. Forecasts remain immutable, and changes in training weights begin a new feedback lineage.

The results panel shows completed sessions, the learning/shadow progress, active correction version and any reason a forecast could not be recorded. Saved history has a separate model filter. When this model is requested with refreshed saved prices, outcomes settle and feedback is processed automatically. The existing local dashboard's hourly learning worker also refreshes inputs and cycles already prepared hybrid selections. Restart the backend to load this new worker code. Serverless hosting needs that persistent worker running separately for unattended checks; ordinary requests also process feedback. The browser alone is not a continuously running worker.
''';p.write_text(s)
p=r/'README.md';s=p.read_text()+'''\nThe dashboard now includes **Self-learning CatBoost hybrid**. Its Convex-backed feedback survives API restarts; the results panel shows learning progress and version. It runs on refreshed prediction requests and through the existing persistent learning worker. See [HYBRID_FEEDBACK.md](HYBRID_FEEDBACK.md#dashboard-integration).\n''';p.write_text(s)
