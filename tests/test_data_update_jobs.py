import subprocess
import unittest
import threading
import time
from types import SimpleNamespace
from sp500_ml.data_update_jobs import DataUpdateJobs


class JobsTests(unittest.TestCase):
    def make(self, runner, saved=None):
        records = {} if saved is None else saved
        jobs = DataUpdateJobs(runner=runner, load=lambda owner: records.get(owner, {}), save=lambda owner, value: records.__setitem__(owner, value))
        self.addCleanup(jobs.pool.shutdown, wait=True)
        return jobs, records

    def test_success_counts_real_steps_and_persists(self):
        calls = []
        jobs, records = self.make(lambda command, **kwargs: (calls.append(command) or SimpleNamespace(returncode=0)))
        jobs.submit('alice', 'AAPL', 'all', 'python', '.')
        jobs.pool.shutdown(wait=True)
        result = jobs.snapshot('alice')
        self.assertEqual(result['status'], 'completed')
        self.assertEqual(result['completed'], 3)
        self.assertEqual(len(calls), 3)
        self.assertEqual(records['alice']['lastSuccess']['ticker'], 'AAPL')
        self.assertEqual(jobs.snapshot('bob')['status'], 'idle')

    def test_failed_step_preserves_last_success_and_skips_later_steps(self):
        previous = {'lastSuccess': {'at': '2026-01-01', 'ticker': 'MSFT', 'source': 'prices'}}
        calls = []
        jobs, records = self.make(lambda command, **kwargs: (calls.append(command) or SimpleNamespace(returncode=1 if len(calls)==2 else 0)), {'alice': previous})
        jobs.submit('alice', 'AAPL', 'all', 'python', '.')
        jobs.pool.shutdown(wait=True)
        result = jobs.snapshot('alice')
        self.assertEqual(result['status'], 'failed')
        self.assertEqual(result['completed'], 1)
        self.assertEqual(result['failedSource'], 'fundamentals')
        self.assertEqual(result['steps'][2]['status'], 'not_run')
        self.assertEqual(result['lastSuccess'], previous['lastSuccess'])
        self.assertIn('SEC_USER_AGENT', result['message'])

    def test_timeout_reports_actionable_failure(self):
        def runner(command, **kwargs):
            raise subprocess.TimeoutExpired(command, 600)
        jobs, _ = self.make(runner)
        jobs.submit('alice', 'AAPL', 'prices', 'python', '.')
        jobs.pool.shutdown(wait=True)
        self.assertIn('10-minute', jobs.snapshot('alice')['message'])

    def test_duplicate_click_reuses_active_job(self):
        started, release = threading.Event(), threading.Event()
        def runner(command, **kwargs):
            started.set()
            release.wait(3)
            return SimpleNamespace(returncode=0)
        jobs, _ = self.make(runner)
        first = jobs.submit('alice', 'AAPL', 'prices', 'python', '.')
        try:
            self.assertTrue(started.wait(2))
            second = jobs.submit('alice', 'AAPL', 'prices', 'python', '.')
            self.assertEqual(first['id'], second['id'])
        finally:
            release.set()

    def test_saved_history_is_available_in_new_worker(self):
        saved = {'alice': {'status': 'completed', 'lastSuccess': {'at': '2026-01-01', 'ticker': 'AAPL', 'source': 'news'}}}
        jobs, _ = self.make(lambda *args, **kwargs: None, saved)
        self.assertEqual(jobs.snapshot('alice'), saved['alice'])

    def test_all_stocks_and_sources_track_each_step(self):
        calls = []
        jobs, _ = self.make(lambda command, **kwargs: (calls.append(command) or SimpleNamespace(returncode=0)))
        jobs.submit('alice', 'ALL', 'all', 'python', '.', tickers=['AAPL', 'MSFT'])
        jobs.pool.shutdown(wait=True)
        result = jobs.snapshot('alice')
        self.assertEqual(result['status'], 'completed')
        self.assertEqual(result['completed'], 6)
        self.assertEqual(result['total'], 6)
        self.assertEqual([command[-1] for command in calls], ['AAPL']*3+['MSFT']*3)

    def test_pause_resume_stop_and_eta(self):
        first_started, finish_first, second_started, finish_second = [threading.Event() for _ in range(4)]
        calls=[]
        def runner(command, **kwargs):
            calls.append(command)
            if len(calls)==1:
                first_started.set();finish_first.wait(3)
            else:
                second_started.set();finish_second.wait(3)
            return SimpleNamespace(returncode=0)
        jobs,_=self.make(runner)
        jobs.submit('alice','AAPL','all','python','.')
        try:
            self.assertTrue(first_started.wait(2))
            self.assertEqual(jobs.control('alice','pause')['status'],'pausing')
            finish_first.set()
            deadline=time.monotonic()+2
            while jobs.snapshot('alice')['status']!='paused' and time.monotonic()<deadline: time.sleep(.01)
            self.assertEqual(jobs.snapshot('alice')['status'],'paused')
            self.assertEqual(len(calls),1)
            jobs.control('alice','resume')
            self.assertTrue(second_started.wait(2))
            self.assertIsNotNone(jobs.snapshot('alice')['etaSeconds'])
            jobs.control('alice','stop');finish_second.set()
            jobs.pool.shutdown(wait=True)
            self.assertEqual(jobs.snapshot('alice')['status'],'stopped')
            self.assertEqual(len(calls),2)
            with self.assertRaises(ValueError): jobs.control('bob','stop')
        finally:
            finish_first.set();finish_second.set()
            try: jobs.control('alice','stop')
            except ValueError: pass

    def test_auto_start_does_not_restart_a_stopped_job(self):
        started,release=threading.Event(),threading.Event()
        def runner(command,**kwargs):
            started.set();release.wait(3);return SimpleNamespace(returncode=0)
        jobs,_=self.make(runner)
        first=jobs.auto_start('alice',['AAPL'],'python','.')
        try:
            self.assertTrue(started.wait(2))
            jobs.control('alice','stop');release.set();jobs.pool.shutdown(wait=True)
            second=jobs.auto_start('alice',['AAPL'],'python','.')
            self.assertEqual(first['id'],second['id'])
            self.assertEqual(second['status'],'stopped')
        finally: release.set()

    def checkpoint_record(self, state='running'):
        return {'id':'saved-job','status':state,'ticker':'AAPL','source':'all',
                'completed':1,'total':3,'lastSuccess':None,
                'steps':[{'ticker':'AAPL','name':'prices','status':'completed'},
                         {'ticker':'AAPL','name':'fundamentals','status':'running'},
                         {'ticker':'AAPL','name':'news','status':'queued'}]}

    def test_restart_skips_completed_steps_and_replays_interrupted_step(self):
        for state in ['running','stopped','failed']:
            with self.subTest(state=state):
                saved={'alice':self.checkpoint_record(state)}
                calls=[]
                jobs,_=self.make(lambda command,**kwargs:(calls.append(command) or SimpleNamespace(returncode=0)),saved)
                jobs.auto_start('alice',['AAPL'],'python','.')
                jobs.pool.shutdown(wait=True)
                self.assertEqual([command[3] for command in calls],['fundamentals','news'])
                self.assertEqual(jobs.snapshot('alice')['completed'],3)
                self.assertEqual(jobs.snapshot('alice')['id'],'saved-job')

    def test_controls_apply_to_saved_job_without_a_live_worker(self):
        for action, status in [("pause", "paused"), ("stop", "stopped")]:
            with self.subTest(action=action):
                calls = []
                jobs, records = self.make(lambda *args, **kwargs: calls.append(args),
                                          {"alice": self.checkpoint_record()})
                result = jobs.control("alice", action)
                self.assertEqual(result["status"], status)
                self.assertEqual(records["alice"]["status"], status)
                self.assertEqual(result["completed"], 1)
                self.assertEqual(calls, [])

    def test_paused_checkpoint_stays_paused_after_restart(self):
        calls=[]
        saved={'alice':self.checkpoint_record('paused')}
        jobs,_=self.make(lambda command,**kwargs:(calls.append(command) or SimpleNamespace(returncode=0)),saved)
        jobs.auto_start('alice',['AAPL'],'python','.')
        try:
            self.assertEqual(jobs.snapshot('alice')['status'],'paused')
            self.assertEqual(calls,[])
            jobs.resume('alice','python','.')
            jobs.pool.shutdown(wait=True)
            self.assertEqual(len(calls),2)
        finally:
            try: jobs.control('alice','stop')
            except ValueError: pass

    def test_each_completed_step_is_saved_before_next_step_finishes(self):
        entered,release=threading.Event(),threading.Event()
        calls=[]
        def runner(command,**kwargs):
            calls.append(command)
            if len(calls)==2: entered.set();release.wait(3)
            return SimpleNamespace(returncode=0)
        jobs,records=self.make(runner)
        jobs.submit('alice','AAPL','all','python','.')
        try:
            self.assertTrue(entered.wait(2))
            self.assertEqual(records['alice']['steps'][0]['status'],'completed')
            self.assertEqual(records['alice']['completed'],1)
        finally: release.set()

    def test_unavailable_checkpoint_storage_prevents_untracked_start(self):
        jobs,_=self.make(lambda *args,**kwargs:SimpleNamespace(returncode=0))
        def fail(owner,value): raise RuntimeError('offline')
        jobs.save=fail
        with self.assertRaises(RuntimeError): jobs.submit('alice','AAPL','all','python','.')
        self.assertNotIn('alice',jobs.jobs)

    def test_unsupported_source_is_rejected(self):
        jobs, _ = self.make(lambda *args, **kwargs: None)
        with self.assertRaises(ValueError):
            jobs.submit('alice', 'AAPL', 'shell', 'python', '.')


if __name__ == '__main__':
    unittest.main()
