import json
from http.client import HTTPConnection
from pathlib import Path
import subprocess
import threading
from types import SimpleNamespace
import unittest
from unittest.mock import patch
from sp500_ml.auth import AuthenticatedUser
from sp500_ml.training_jobs import TrainingJobs, TrainingQueueFull


class TrainingJobTests(unittest.TestCase):
    def submit(self, queue, ticker="A", owner="alice"):
        return queue.submit(ticker, "ridge", "open_to_close", 10, owner, "python", Path.cwd())

    def test_request_returns_while_training_runs_and_reuses_the_active_job(self):
        started, release = threading.Event(), threading.Event()
        calls = []
        def runner(*args, **kwargs):
            calls.append(args)
            started.set()
            release.wait(5)
            return SimpleNamespace(returncode=0, stderr="")
        queue = TrainingJobs(runner, capacity=1)
        try:
            job = self.submit(queue)
            self.assertTrue(started.wait(2))
            self.assertEqual(queue.status(job['jobId'], 'alice')['status'], 'running')
            self.assertEqual(self.submit(queue)['jobId'], job['jobId'])
            with self.assertRaises(KeyError):
                queue.status(job['jobId'], 'bob')
            with self.assertRaises(TrainingQueueFull):
                self.submit(queue, 'MSFT')
        finally:
            release.set()
            queue.pool.shutdown(wait=True)
        self.assertEqual(len(calls), 1)
        self.assertEqual(queue.status(job['jobId'], 'alice')['status'], 'completed')

    def test_three_independent_jobs_run_and_fourth_waits(self):
        started = threading.Barrier(4)
        release = threading.Event()

        def runner(command, **kwargs):
            if command[command.index("--ticker") + 1] != "MSFT":
                started.wait(5)
                release.wait(5)
            return SimpleNamespace(returncode=0, stderr="")

        queue = TrainingJobs(runner)
        try:
            models = ("ridge", "hist_gradient_boosting", "hybrid")
            jobs = [
                queue.submit("AAPL", model, "open_to_close", 10, "alice", "python", Path.cwd())
                for model in models
            ]
            started.wait(5)
            for job in jobs:
                self.assertEqual(queue.status(job["jobId"], "alice")["status"], "running")
            with self.assertRaises(TrainingQueueFull):
                queue.submit("AAPL", "ridge", "open_to_close", 20, "alice", "python", Path.cwd())
            waiting = self.submit(queue, "MSFT")
            self.assertEqual(waiting["status"], "queued")
        finally:
            release.set()
            queue.pool.shutdown(wait=True)
        self.assertEqual(queue.status(waiting["jobId"], "alice")["status"], "completed")

    def test_failures_and_timeout_are_explicit_and_invalid_inputs_are_rejected(self):
        for runner, expected in [(lambda *a, **k: SimpleNamespace(returncode=2, stderr='DataSufficiencyError: Insufficient history'), 'Insufficient history'),
                                 (lambda *a, **k: (_ for _ in ()).throw(subprocess.TimeoutExpired('train', 900)), '15-minute')]:
            queue = TrainingJobs(runner)
            job = self.submit(queue)
            queue.pool.shutdown(wait=True)
            result = queue.status(job['jobId'], 'alice')
            self.assertEqual(result['status'], 'failed')
            self.assertIn(expected, result['message'])
        queue = TrainingJobs()
        try:
            for value in [float('nan'), float('inf'), -1]:
                with self.assertRaises(ValueError):
                    queue.submit('A','ridge','open_to_close',value,'alice','python',Path.cwd())
            self.assertEqual(queue.jobs,{})
        finally:
            queue.pool.shutdown(wait=True)

    def test_local_api_returns_202_and_protects_status_requests(self):
        import dashboard_server as server_module
        release = threading.Event()
        def runner(*args, **kwargs):
            release.wait(5)
            return SimpleNamespace(returncode=0, stderr='')
        queue = TrainingJobs(runner)
        server = server_module.DashboardServer(('127.0.0.1',0),server_module.DashboardHandler)
        thread = threading.Thread(target=server.serve_forever,daemon=True)
        thread.start()
        def request(method, url, body=None):
            client = HTTPConnection('127.0.0.1',server.server_port,timeout=2)
            client.request(method,url,body=json.dumps(body) if body else None,headers={'Content-Type':'application/json'})
            response=client.getresponse()
            result=(response.status,json.loads(response.read()))
            client.close()
            return result
        try:
            with patch('sp500_ml.training_jobs.training_jobs',queue):
                with patch.object(server_module,'authenticate',return_value=AuthenticatedUser('alice','test-token')):
                    code, job=request('POST','/api/action/train',{'ticker':'A','model_type':'ridge','target_key':'open_to_close'})
                    self.assertEqual(code,202)
                    code, status=request('GET','/api/training-jobs/'+job['jobId'])
                    self.assertEqual(code,200)
                    self.assertIn(status['status'],{'queued','running'})
                self.assertEqual(request('GET','/api/training-jobs/'+job['jobId'])[0],401)
                with patch.object(server_module,'authenticate',return_value=AuthenticatedUser('bob','test-token')):
                    self.assertEqual(request('GET','/api/training-jobs/'+job['jobId'])[0],404)
        finally:
            release.set()
            queue.pool.shutdown(wait=True)
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)
