import unittest
from unittest.mock import patch
import pandas as pd
from sp500_ml.data_status import read_status


class StatusTests(unittest.TestCase):
    def check(self,pending=None,market_date="2026-11-20"):
        current=pd.Timestamp("2026-11-20T23:00:00Z")
        def listing(prefix):
            source=prefix.strip("/")
            suffix="json" if source=="news" else "csv"
            return [{"key":f"{source}/AAPL.{suffix}","ticker":"AAPL","size":100,"modifiedAt":current.timestamp()*1000}]
        with patch("sp500_ml.incident_updates.read",return_value={"events":[]}),patch("sp500_ml.incident_updates.current",return_value=True),patch("sp500_ml.data_status.list_datasets",side_effect=listing),patch("sp500_ml.data_status.read_csv",return_value=pd.DataFrame({"Date":pd.to_datetime([market_date])})),patch("sp500_ml.data_status.utc_now",return_value=current),patch("sp500_ml.data_status.latest_completed_session",return_value=pd.Timestamp("2026-11-20")),patch("sp500_ml.update_plan.plan",return_value={"steps":pending or []}):
            return read_status({"stocks":[{"ticker":"AAPL"}]},{})

    def test_all_sources_current_allows_green(self):
        result=self.check()
        self.assertTrue(result["allCurrent"])
        self.assertTrue(all(row["state"]=="current" for row in result["sources"]))

    def test_one_due_source_prevents_green(self):
        result=self.check([{"name":"news","ticker":"AAPL"}])
        self.assertFalse(result["allCurrent"])
        self.assertEqual(next(row for row in result["sources"] if row["name"]=="News and sentiment")["state"],"stale")

    def test_old_market_inputs_prevent_green(self):
        self.assertFalse(self.check(market_date="2026-11-19")["allCurrent"])


if __name__=="__main__":unittest.main()
