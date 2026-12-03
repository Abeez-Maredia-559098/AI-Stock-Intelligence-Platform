import io
import asyncio
import json
import os
from types import SimpleNamespace
import unittest
from unittest.mock import Mock, patch
import requests
import dashboard_server as server
from sp500_ml import cloud_data, prediction_store, notifications


class SecurityRegressionTests(unittest.TestCase):
    def test_internal_failures_do_not_expose_secrets_in_local_api(self):
        for path, function in [("/api/stocks", "_read_stock_directory"), ("/api/quote?ticker=AAPL", "_read_live_quote"), ("/api/state?ticker=AAPL", "_read_dashboard_state")]:
            with self.subTest(path=path):
                handler=server.DashboardHandler.__new__(server.DashboardHandler)
                handler.path=path;handler.auth_user=SimpleNamespace(user_id="alice",token="fixture")
                handler._require_user=Mock(return_value=True);handler._send_json=Mock()
                with patch.object(server,function,side_effect=RuntimeError("internal private-token-example")):
                    handler.do_GET()
                self.assertNotIn("private-token-example",json.dumps(handler._send_json.call_args.args))
                self.assertGreaterEqual(handler._send_json.call_args.args[0],500)

    def test_private_api_responses_disallow_caching_and_sniffing(self):
        handler=server.DashboardHandler.__new__(server.DashboardHandler)
        handler.send_response=Mock();handler.send_header=Mock();handler.end_headers=Mock();handler.wfile=io.BytesIO()
        handler._send_json(200,{"private":"fixture"})
        headers=dict(call.args for call in handler.send_header.call_args_list)
        self.assertEqual(headers.get("Cache-Control"),"no-store")
        self.assertEqual(headers.get("X-Content-Type-Options"),"nosniff")
        self.assertEqual(headers.get("Referrer-Policy"),"no-referrer")

    def test_cloud_store_rejects_cleartext_remote_service_before_sending_secret(self):
        with patch.object(prediction_store,"load_environment"),patch.object(prediction_store,"configured",return_value=True),patch.dict(os.environ,{"CONVEX_URL":"http://remote.example","PREDICTION_STORE_SECRET":"fixture"}),patch.object(cloud_data.http,"post",return_value=Mock(json=Mock(return_value={"status":"success","value":{}}))) as post:
            with self.assertRaises(ValueError):cloud_data.rpc("query","get",{})
            post.assert_not_called()

    def test_privileged_requests_never_follow_or_accept_redirects(self):
        response=requests.Response();response.status_code=307;response.headers["Location"]="https://untrusted.example"
        response._content=b'{"status":"success","value":{},"id":"email-x"}'
        cases=[(prediction_store, "call", ("query","get",{}), prediction_store.requests),
               (cloud_data,"rpc",("query","get",{}),cloud_data.http),
               (notifications,"rpc",("query","read"),notifications.requests)]
        for module,name,args,client in cases:
            with self.subTest(module=module.__name__),patch.object(prediction_store,"load_environment"),patch.object(notifications,"load_environment"),patch.object(prediction_store,"configured",return_value=True),patch.dict(os.environ,{"CONVEX_URL":"https://cloud.example","PREDICTION_STORE_SECRET":"fixture"}),patch.object(client,"post",return_value=response) as post:
                with self.assertRaises(requests.RequestException):getattr(module,name)(*args)
                self.assertIs(post.call_args.kwargs.get("allow_redirects"),False)

    def test_email_provider_does_not_redirect_credentials(self):
        response=requests.Response();response.status_code=307;response.headers["Location"]="https://untrusted.example";response._content=b'{"id":"fake"}'
        with patch.object(notifications,"providers",return_value={"email":True}),patch.dict(os.environ,{"RESEND_API_KEY":"fixture","NOTIFICATION_EMAIL_FROM":"alerts@example.com"}),patch.object(notifications.requests,"post",return_value=response) as post:
            with self.assertRaises(requests.RequestException):notifications.send_message("email","qa@example.com","Test","Fixture","stable-id")
            self.assertIs(post.call_args.kwargs.get("allow_redirects"),False)


class HostedResponseSecurityTests(unittest.TestCase):
    def test_hosted_auth_errors_also_have_private_security_headers(self):
        from vercel_app import app
        messages=[]
        async def check():
            async def receive():return {"type":"http.request","body":b"","more_body":False}
            async def send(message):messages.append(message)
            await app({"type":"http","asgi":{"version":"3.0"},"http_version":"1.1","method":"GET","scheme":"http","path":"/api/auth/me","raw_path":b"/api/auth/me","root_path":"","query_string":b"","headers":[],"client":("127.0.0.1",1),"server":("test",80)},receive,send)
        asyncio.run(check())
        start=next(message for message in messages if message['type']=='http.response.start')
        self.assertEqual(start['status'],401)
        headers=dict(start['headers'])
        self.assertEqual(headers.get(b'cache-control'),b'no-store')
        self.assertEqual(headers.get(b'x-content-type-options'),b'nosniff')
        self.assertEqual(headers.get(b'referrer-policy'),b'no-referrer')


class TrainingDiagnosticSecurityTests(unittest.TestCase):
    def test_failed_training_redacts_all_configured_provider_secrets(self):
        from pathlib import Path
        from sp500_ml.training_jobs import TrainingJobs
        secrets={"RESEND_API_KEY":"re_fixture_private", "API_NINJAS_API_KEY":"ninjas_fixture_private", "PREDICTION_STORE_SECRET":"store_fixture_private"}
        runner=lambda *a,**kw:SimpleNamespace(returncode=1,stderr="Provider failed: "+" ".join(secrets.values()))
        with patch.dict(os.environ,secrets):
            jobs=TrainingJobs(runner)
            try:job=jobs.submit("AAPL","ridge","open_to_close",10,"alice","python",Path.cwd())
            finally:jobs.pool.shutdown(wait=True)
            message=jobs.status(job['jobId'],'alice')['message']
            for secret in secrets.values():self.assertNotIn(secret,message)
            self.assertIn("Provider failed",message)


class ReviewRegressionTests(unittest.TestCase):
    def test_market_scan_rejects_non_origin_service_urls(self):
        from sp500_ml import market_watch
        for url in ("https://user:password@cloud.example", "https://cloud.example?key=wrong", "https://cloud.example/other"):
            with self.subTest(url=url),patch.object(market_watch,"load_environment"),patch.dict(os.environ,{"CONVEX_URL":url,"PREDICTION_STORE_SECRET":"fixture"}),patch.object(market_watch.requests,"post",return_value=Mock(json=Mock(return_value={"status":"success","value":{}}))) as post:
                with self.assertRaises(ValueError):market_watch._rpc("query","read")
                post.assert_not_called()

    def test_hosted_unhandled_errors_have_safe_private_responses(self):
        from vercel_app import app
        from sp500_ml.auth import AuthenticatedUser
        messages=[]
        async def check():
            async def receive():return {"type":"http.request","body":b"","more_body":False}
            async def send(message):messages.append(message)
            try:
                await app({"type":"http","asgi":{"version":"3.0"},"http_version":"1.1","method":"GET","scheme":"http","path":"/api/stocks","raw_path":b"/api/stocks","root_path":"","query_string":b"","headers":[],"client":("127.0.0.1",1),"server":("test",80)},receive,send)
            except RuntimeError:
                pass  # Starlette re-raises after sending its server-error response.
        with patch("vercel_app.authenticate",return_value=AuthenticatedUser("alice","fixture")),patch.object(server,"_read_stock_directory",side_effect=RuntimeError("private-token-example")):
            asyncio.run(check())
        start=next(m for m in messages if m['type']=='http.response.start')
        self.assertEqual(start['status'],500)
        self.assertEqual(dict(start['headers']).get(b'cache-control'),b'no-store')
        self.assertEqual(dict(start['headers']).get(b'x-content-type-options'),b'nosniff')
        self.assertNotIn(b'private-token-example',b''.join(m.get('body',b'') for m in messages))

    def test_hosted_price_refresh_does_not_return_provider_exception(self):
        from fastapi import HTTPException
        import vercel_app
        with patch("sp500_ml.search_prices.refresh_search_prices",side_effect=RuntimeError("private-token-example")):
            with self.assertRaises(HTTPException) as result:vercel_app.refresh_prices(vercel_app.ActionRequest(ticker="AAPL",model_type="ridge"))
        self.assertNotIn("private-token-example",result.exception.detail)
