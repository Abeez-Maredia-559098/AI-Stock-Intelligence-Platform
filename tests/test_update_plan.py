import unittest
from unittest.mock import patch
import pandas as pd
from sp500_ml.update_plan import plan


class PlanTests(unittest.TestCase):
    def setUp(self):
        self.current=pd.Timestamp("2026-11-20T23:00:00Z")
        self.expected=pd.Timestamp("2026-11-20")
        self.inventory={f"{source}/AAPL.{suffix}":{"size":100,"modifiedAt":self.current.timestamp()*1000} for source,suffix in [("prices","csv"),("fundamentals","csv"),("news","json")]}
        self.previous={"freshness":{"AAPL:prices":{"at":self.current.isoformat(),"session":"2026-11-20"}}}

    def check(self,previous=None,inventory=None,current=None,expected=None):
        return plan(["AAPL"],["prices","fundamentals","news"],self.previous if previous is None else previous,inventory=self.inventory if inventory is None else inventory,current=current or self.current,expected=expected or self.expected)

    def test_global_incidents_are_queued_once_not_once_per_stock(self):
        with patch("sp500_ml.incident_updates.read",return_value={}),patch("sp500_ml.incident_updates.current",return_value=False):
            result=plan(["AAPL","MSFT"],["incidents"],{},inventory={},current=self.current,expected=self.expected)
            self.assertEqual(result["steps"],[{"name":"incidents","ticker":"GLOBAL","status":"queued"}])

    def test_no_work_is_queued_when_all_sources_are_current(self):
        result=self.check()
        self.assertEqual(result["steps"],[])
        self.assertEqual(result["skippedFresh"],3)

    def test_only_stale_news_is_queued(self):
        self.inventory["news/AAPL.json"]["modifiedAt"]-=7200*1000
        result=self.check()
        self.assertEqual([step["name"] for step in result["steps"]],["news"])
        self.assertEqual(result["skippedFresh"],2)

    def test_missing_dataset_is_queued_despite_a_previous_success(self):
        del self.inventory["prices/AAPL.csv"]
        self.assertEqual([step["name"] for step in self.check()["steps"]],["prices"])

    def test_new_session_requires_price_update(self):
        result=self.check(current=pd.Timestamp("2026-11-23T23:00:00Z"),expected=pd.Timestamp("2026-11-23"))
        self.assertIn("prices",[step["name"] for step in result["steps"]])

    def test_old_completed_checkpoint_migrates_to_freshness_history(self):
        result=self.check(previous={"finishedAt":self.current.isoformat(),"steps":[{"ticker":"AAPL","name":"prices","status":"completed"}]})
        self.assertEqual(result["steps"],[])
        self.assertIn("AAPL:prices",result["freshness"])

    def test_failed_step_is_not_treated_as_verified(self):
        result=self.check(previous={"finishedAt":self.current.isoformat(),"steps":[{"ticker":"AAPL","name":"prices","status":"failed"}]})
        self.assertEqual([step["name"] for step in result["steps"]],["prices"])


if __name__=="__main__":unittest.main()
