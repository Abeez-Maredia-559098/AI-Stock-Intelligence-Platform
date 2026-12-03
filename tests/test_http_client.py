import threading
import unittest
from unittest.mock import Mock,patch
from sp500_ml import http_client


class HttpTests(unittest.TestCase):
    def test_same_thread_reuses_connections_without_replaying_writes(self):
        with patch.object(http_client,'_local',threading.local()),patch.object(http_client.requests,'Session') as factory:
            session=factory.return_value
            http_client.http.get('https://example.test',timeout=3)
            http_client.http.post('https://example.test',json={'value':1},timeout=3)
            factory.assert_called_once()
            session.get.assert_called_once_with('https://example.test',timeout=3)
            session.post.assert_called_once_with('https://example.test',json={'value':1},timeout=3)
            self.assertEqual(session.mount.call_args_list[0].args[1].max_retries.total,0)

    def test_threads_do_not_share_mutable_sessions(self):
        with patch.object(http_client,'_local',threading.local()),patch.object(http_client.requests,'Session',side_effect=lambda:Mock()) as factory:
            sessions=[]
            def run():sessions.append(http_client.session())
            a=threading.Thread(target=run);b=threading.Thread(target=run)
            a.start();b.start();a.join();b.join()
            self.assertEqual(factory.call_count,2)
            self.assertIsNot(sessions[0],sessions[1])


if __name__=='__main__':unittest.main()
