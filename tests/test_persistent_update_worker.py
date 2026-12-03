import io
import json
import subprocess
import sys
import threading
import time
import unittest
from unittest.mock import patch
import pandas as pd
from contextlib import redirect_stderr
from sp500_ml.persistent_update_worker import PersistentUpdateWorker
from sp500_ml.data_update_worker import serve


class WorkerTests(unittest.TestCase):
    def test_market_inputs_are_shared_only_within_verified_session(self):
        import sp500_ml.data_update_worker as module
        with patch.object(module,'recently_saved',return_value=False), patch.object(module,'_market_session',None), patch('sp500_ml.search_prices.latest_completed_session',return_value=pd.Timestamp('2026-11-20')) as session, patch('sp500_ml.search_prices.refresh_search_prices',return_value={'inputAsOf':'2026-11-20'}) as refresh:
            module.update('prices','AAPL');module.update('prices','MSFT')
            self.assertTrue(refresh.call_args_list[0].kwargs['include_market_inputs'])
            self.assertFalse(refresh.call_args_list[1].kwargs['include_market_inputs'])
            session.return_value=pd.Timestamp('2026-11-23')
            module.update('prices','AAPL')
            self.assertTrue(refresh.call_args_list[2].kwargs['include_market_inputs'])

    def test_fresh_imports_are_reused_with_source_specific_limits(self):
        import sp500_ml.data_update_worker as module
        with patch('sp500_ml.cloud_data.metadata',return_value={'size':100,'modifiedAt':time.time()*1000}):
            self.assertTrue(module.recently_saved('fundamentals','AAPL'))
            self.assertTrue(module.recently_saved('news','AAPL'))
            with patch('sp500_ml.data._full_refresh_due',return_value=True):
                self.assertFalse(module.recently_saved('prices','AAPL'))
        with patch('sp500_ml.cloud_data.metadata',return_value={'size':100,'modifiedAt':(time.time()-7200)*1000}):
            self.assertTrue(module.recently_saved('fundamentals','AAPL'))
            self.assertFalse(module.recently_saved('news','AAPL'))
        with patch('sp500_ml.cloud_data.metadata',return_value=None):
            self.assertFalse(module.recently_saved('news','AAPL'))

    def test_parallel_context_lookups_keep_all_relationships_and_order(self):
        from sp500_ml.news import _enrich_news_relationships
        relationships=[{'counterparty_candidate':'Example'}]
        with patch('sp500_ml.news._extract_headline_relationships',side_effect=lambda title,ticker:[dict(item) for item in relationships]), patch('sp500_ml.news._search_entity_context',return_value=[{'title':'Context'}]) as lookup:
            result=_enrich_news_relationships([{'title':'First'},{'title':'Second'}],'AAPL')
            self.assertEqual([row['title'] for row in result],['First','Second'])
            self.assertEqual(result[0]['relationships'][0]['counterparty_context'],[{'title':'Context'}])
            lookup.assert_called_once_with('Example')

    def test_failure_categories_do_not_expose_provider_secrets(self):
        import requests
        from sp500_ml.data_update_worker import failure
        response=requests.Response();response.status_code=429
        result=failure(requests.HTTPError('private-token',response=response))
        self.assertTrue(result['retryable'])
        self.assertEqual(result['kind'],'rate_limit')
        self.assertNotIn('private-token',str(result))
        self.assertTrue(failure(requests.Timeout('private-token'))['retryable'])

    def test_strict_news_does_not_save_an_empty_cache_on_connection_failure(self):
        import requests
        from sp500_ml.news import fetch_news
        with patch('sp500_ml.news.http.get',side_effect=requests.ConnectionError('offline')),patch('sp500_ml.news._save_news_cache') as save:
            with self.assertRaises(requests.ConnectionError):fetch_news('AAPL',strict=True)
            save.assert_not_called()

    def test_verified_current_prices_skip_provider_download(self):
        import sp500_ml.data_update_worker as module
        frame=pd.DataFrame({'Open':[100.0],'High':[101.0],'Low':[99.0],'Close':[100.0],'Adj Close':[100.0],'Volume':[10]},index=pd.to_datetime(['2026-11-20']))
        with patch('sp500_ml.cloud_data.metadata',return_value={'size':100}) as lookup,patch('sp500_ml.data._full_refresh_due',return_value=False),patch('sp500_ml.cloud_data.read_csv',return_value=frame),patch('sp500_ml.search_prices.latest_completed_session',return_value=pd.Timestamp('2026-11-20')):
            self.assertTrue(module.recently_saved('prices','AAPL'))
            lookup.assert_called_with('prices/AAPL.csv')
            frame.loc[pd.Timestamp('2026-11-20'),'Close']=float('nan')
            self.assertFalse(module.recently_saved('prices','AAPL'))

    def test_protocol_separates_import_logs_from_progress(self):
        incoming=io.StringIO('{"source":"prices","ticker":"AAPL"}\n{"source":"news","ticker":"MSFT"}\n')
        outgoing=io.StringIO()
        def handler(source,ticker): print('provider log')
        with redirect_stderr(io.StringIO()): serve(handler,incoming,outgoing)
        self.assertEqual([json.loads(line) for line in outgoing.getvalue().splitlines()],[{'ok':True}]*2)

    def test_same_process_handles_multiple_steps_and_failures(self):
        code="import sys,json\nfor line in sys.stdin:\n r=json.loads(line);print(json.dumps({'ok':r['source']!='bad'}),flush=True)"
        worker=PersistentUpdateWorker(sys.executable,'.',threading.Event(),[sys.executable,'-u','-c',code])
        self.addCleanup(worker.close)
        pid=worker.process.pid
        self.assertEqual(worker.request('prices','AAPL').returncode,0)
        self.assertEqual(worker.request('bad','MSFT').returncode,1)
        self.assertEqual(worker.request('news','AAPL').returncode,0)
        self.assertEqual(worker.process.pid,pid)

    def test_stop_terminates_busy_worker(self):
        stopped=threading.Event()
        worker=PersistentUpdateWorker(sys.executable,'.',stopped,[sys.executable,'-u','-c',"import sys,time;sys.stdin.readline();time.sleep(30)"])
        self.addCleanup(worker.close)
        results=[]
        def run():
            try: worker.request('prices','AAPL')
            except InterruptedError: results.append('stopped')
        thread=threading.Thread(target=run)
        thread.start();time.sleep(.2);stopped.set();thread.join(4)
        self.assertFalse(thread.is_alive())
        self.assertEqual(results,['stopped'])
        self.assertIsNotNone(worker.process.poll())

    def test_worker_exit_is_reported(self):
        worker=PersistentUpdateWorker(sys.executable,'.',threading.Event(),[sys.executable,'-u','-c',"import sys;sys.stdin.readline()"])
        self.addCleanup(worker.close)
        with self.assertRaises(RuntimeError): worker.request('prices','AAPL')


if __name__=='__main__': unittest.main()
