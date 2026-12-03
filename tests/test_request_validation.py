import io
import json
import unittest
from types import SimpleNamespace
from unittest.mock import Mock

import dashboard_server


class RequestValidationTests(unittest.TestCase):
    def handler(self, path, content, length=None):
        handler = dashboard_server.DashboardHandler.__new__(dashboard_server.DashboardHandler)
        handler.path = path
        handler.auth_user = SimpleNamespace(user_id="qa-user", token="fixture")
        handler._require_user = Mock(return_value=True)
        handler.headers = {"Content-Length": str(len(content) if length is None else length)}
        handler.rfile = io.BytesIO(content)
        handler._send_json = Mock()
        return handler

    def test_non_object_json_is_a_client_error(self):
        routes = ["/api/data-update", "/api/notifications", "/api/portfolio/analyze",
                  "/api/portfolio/import", "/api/portfolio/simulate", "/api/prices/refresh", "/api/predictions"]
        for route in routes:
            for payload in ([], None, "AAPL", 10):
                with self.subTest(route=route, payload=payload):
                    handler = self.handler(route, json.dumps(payload).encode())
                    handler.do_POST()
                    self.assertEqual(handler._send_json.call_args.args[0], 400)

    def test_negative_price_length_is_rejected_without_reading_stream(self):
        handler = self.handler("/api/prices/refresh", b"", length=-1)
        handler.rfile = Mock()
        handler.rfile.read.side_effect = AssertionError("Negative lengths must not read the stream")
        handler.do_POST()
        self.assertEqual(handler._send_json.call_args.args[0], 400)
        handler.rfile.read.assert_not_called()

    def test_malformed_json_is_a_client_error(self):
        for path in ("/api/prices/refresh", "/api/predictions", "/api/data-update"):
            with self.subTest(path=path):
                handler = self.handler(path, b"{bad json")
                handler.do_POST()
                self.assertEqual(handler._send_json.call_args.args[0], 400)
