"""Thread-local HTTP connection reuse, without replaying failed writes."""

import threading
import requests
from requests.adapters import HTTPAdapter

_local = threading.local()


def session():
    value = getattr(_local, "session", None)
    if value is None:
        value = requests.Session()
        adapter = HTTPAdapter(pool_connections=8, pool_maxsize=4, max_retries=0)
        value.mount("https://", adapter)
        value.mount("http://", adapter)
        _local.session = value
    return value


class HttpClient:
    def get(self, *args, **kwargs):
        return session().get(*args, **kwargs)

    def post(self, *args, **kwargs):
        return session().post(*args, **kwargs)


http = HttpClient()
