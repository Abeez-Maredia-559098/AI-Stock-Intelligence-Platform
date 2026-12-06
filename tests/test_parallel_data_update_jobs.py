import threading
import time
import unittest
from types import SimpleNamespace
from sp500_ml.data_update_jobs import ParallelDataUpdateJobs


class ParallelTests(unittest.TestCase):
    def make(self,runner,saved=None):
        records={} if saved is None else saved
        jobs=ParallelDataUpdateJobs(runner=runner,load=lambda owner:records.get(owner,{}),save=lambda owner,value:records.__setitem__(owner,value))
        self.addCleanup(jobs.pool.shutdown,wait=True)
        return jobs,records

    def test_saved_running_job_with_all_steps_done_is_completed(self):
        saved = {
            "status": "running", "ticker": "AAPL", "source": "news",
            "total": 1, "completed": 1,
            "steps": [{"ticker": "AAPL", "name": "news", "status": "completed",
                       "checkedAt": "2026-12-05T12:00:00+00:00"}],
        }
        jobs = ParallelDataUpdateJobs(load=lambda owner: saved)
        self.addCleanup(jobs.pool.shutdown)
        result = jobs.snapshot("alice")
        self.assertEqual(result["status"], "completed")
        self.assertEqual(result["lastSuccess"]["at"], saved["steps"][0]["checkedAt"])
        self.assertIsNone(result["etaSeconds"])

    def test_controls_signal_workers_while_progress_save_is_blocked(self):
        for action in ("pause", "stop"):
            with self.subTest(action=action):
                saving = threading.Event()
                release = threading.Event()
                jobs, records = self.make(lambda *args, **kwargs: SimpleNamespace(returncode=0))
                def save(owner, snapshot):
                    if snapshot["completed"] == 1 and not saving.is_set():
                        saving.set()
                        release.wait(3)
                    records[owner] = snapshot

                jobs.save = save
                jobs.submit("alice", "AAPL", "all", "python", ".")
                self.assertTrue(saving.wait(2))
                control = threading.Thread(target=jobs.control, args=("alice", action))
                control.start()
                try:
                    ready, stopped = jobs.signals["alice"]
                    deadline = time.monotonic() + 1
                    while time.monotonic() < deadline and not (stopped.is_set() if action == "stop" else not ready.is_set()):
                        time.sleep(0.01)
                    self.assertTrue(stopped.is_set() if action == "stop" else not ready.is_set())
                finally:
                    release.set()
                    control.join(3)
                    if action == "pause":
                        jobs.control("alice", "stop")
                    jobs.pool.shutdown(wait=True)
                self.assertEqual(jobs.snapshot("alice")["status"], "stopped")

    def test_empty_incremental_plan_does_not_launch_imports(self):
        calls=[]
        jobs,records=self.make(lambda command,**kwargs:(calls.append(command) or SimpleNamespace(returncode=0)))
        jobs.plan_steps=lambda symbols,sources,previous:{"steps":[],"skippedFresh":len(symbols)*len(sources),"freshness":{}}
        result=jobs.submit('alice','ALL','all','python','.',tickers=['AAPL','MSFT'])
        self.assertEqual(result['status'],'completed')
        self.assertEqual(result['total'],0)
        self.assertEqual(result['skippedFresh'],6)
        self.assertEqual(calls,[])
        self.assertEqual(records['alice']['steps'],[])

    def test_three_concurrent_lanes_keep_source_order_and_saved_progress(self):
        lock=threading.Lock();active=0;peak=0;calls={}
        def runner(command,**kwargs):
            nonlocal active,peak
            with lock:
                active+=1;peak=max(peak,active);calls.setdefault(command[-1],[]).append('prices' if command[1]=='-c' else command[3])
            time.sleep(.05)
            with lock: active-=1
            return SimpleNamespace(returncode=0)
        jobs,records=self.make(runner)
        jobs.submit('alice','ALL','all','python','.',tickers=['AAPL','MSFT','NVDA'])
        jobs.pool.shutdown(wait=True)
        self.assertEqual(peak,3)
        self.assertEqual(jobs.snapshot('alice')['completed'],9)
        for phases in calls.values():self.assertEqual(phases,['prices','fundamentals','news'])
        self.assertEqual(records['alice']['status'],'completed')

    def test_pause_finishes_active_steps_without_starting_new_steps(self):
        entered=threading.Barrier(4);release=threading.Event();calls=[];lock=threading.Lock()
        def runner(command,**kwargs):
            with lock: calls.append(command)
            if command[1]=='-c':entered.wait(timeout=3);release.wait(3)
            return SimpleNamespace(returncode=0)
        jobs,_=self.make(runner)
        jobs.submit('alice','ALL','all','python','.',tickers=['AAPL','MSFT','NVDA'])
        try:
            entered.wait(timeout=3)
            jobs.control('alice','pause');release.set()
            deadline=time.monotonic()+3
            while jobs.snapshot('alice')['status']!='paused' and time.monotonic()<deadline:time.sleep(.01)
            self.assertEqual(jobs.snapshot('alice')['status'],'paused')
            self.assertEqual(len(calls),3)
            jobs.resume('alice','python','.')
            jobs.pool.shutdown(wait=True)
            self.assertEqual(jobs.snapshot('alice')['completed'],9)
        finally:
            release.set()
            try:jobs.control('alice','stop')
            except ValueError:pass

    def test_parallel_recovery_skips_completed_steps(self):
        saved={'alice':{'id':'checkpoint','ticker':'ALL','source':'all','status':'stopped','completed':1,'total':2,'steps':[{'ticker':'AAPL','name':'news','status':'completed'},{'ticker':'MSFT','name':'news','status':'running'}]}}
        calls=[]
        jobs,_=self.make(lambda command,**kwargs:(calls.append(command) or SimpleNamespace(returncode=0)),saved)
        jobs.auto_start('alice',['AAPL','MSFT'],'python','.')
        jobs.pool.shutdown(wait=True)
        self.assertEqual([command[-1] for command in calls],['MSFT'])
        self.assertEqual(jobs.snapshot('alice')['completed'],2)

    def test_stop_keeps_completed_data_and_does_not_start_remaining_steps(self):
        started=threading.Event();release=threading.Event()
        def runner(command,**kwargs):
            started.set();release.wait(3);return SimpleNamespace(returncode=0)
        jobs,_=self.make(runner)
        jobs.submit('alice','ALL','all','python','.',tickers=['AAPL','MSFT','NVDA'])
        try:
            self.assertTrue(started.wait(2));jobs.control('alice','stop');release.set();jobs.pool.shutdown(wait=True)
            result=jobs.snapshot('alice')
            self.assertEqual(result['status'],'stopped')
            self.assertEqual(result['completed'],0)
        finally:release.set()


    def test_isolated_failure_does_not_stop_other_stocks_or_sources(self):
        def runner(command,**kwargs):return SimpleNamespace(returncode=1 if command[-1]=='AAPL' and command[1]=='-c' else 0)
        jobs,records=self.make(runner)
        jobs.submit('alice','ALL','all','python','.',tickers=['AAPL','MSFT','NVDA'])
        jobs.pool.shutdown(wait=True)
        result=jobs.snapshot('alice')
        self.assertEqual(result['completed'],8)
        self.assertEqual(result['status'],'completed_with_errors')
        self.assertEqual(result['failedCount'],1)
        self.assertEqual(records['alice']['completed'],8)

    def test_retry_after_partial_completion_only_runs_failed_steps(self):
        def runner(command,**kwargs):return SimpleNamespace(returncode=1 if command[-1]=='AAPL' else 0)
        jobs,records=self.make(runner)
        jobs.submit('alice','ALL','news','python','.',tickers=['AAPL','MSFT'])
        jobs.pool.shutdown(wait=True)
        calls=[]
        resumed,_=self.make(lambda command,**kwargs:(calls.append(command) or SimpleNamespace(returncode=0)),records)
        resumed.auto_start('alice',['AAPL','MSFT'],'python','.')
        resumed.pool.shutdown(wait=True)
        self.assertEqual([command[-1] for command in calls],['AAPL'])
        self.assertEqual(resumed.snapshot('alice')['status'],'completed')

    def test_temporary_failure_is_retried_without_repeating_completed_steps(self):
        calls=[]
        def runner(command,**kwargs):
            calls.append(command)
            return SimpleNamespace(returncode=1 if len(calls)<3 else 0,retryable=True,error_kind='connection',stderr='Temporary connection failure')
        jobs,_=self.make(runner);jobs.retry_delays=(0,0)
        jobs.submit('alice','AAPL','news','python','.')
        jobs.pool.shutdown(wait=True)
        self.assertEqual(jobs.snapshot('alice')['status'],'completed')
        self.assertEqual(len(calls),3)
        self.assertEqual(jobs.snapshot('alice')['steps'][0]['attempts'],3)

if __name__=='__main__':unittest.main()
