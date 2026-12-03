import json
import unittest
from unittest.mock import Mock,patch
from sp500_ml.data_update_jobs import DataUpdateJobs,read_mode,write_mode,settings_path


class ModeTests(unittest.TestCase):
    def test_manual_mode_blocks_automatic_imports(self):
        jobs=DataUpdateJobs(load=lambda owner:{},save=lambda owner,value:None)
        self.addCleanup(jobs.pool.shutdown,wait=True)
        with patch("sp500_ml.data_update_jobs.read_mode",return_value="manual"),patch.object(jobs,"submit") as submit:
            self.assertEqual(jobs.auto_start("alice",["AAPL"],"python",".")["status"],"idle")
            submit.assert_not_called()

    def test_mode_round_trip_and_account_scoping(self):
        path=Mock()
        path.write_text.side_effect=lambda value:setattr(path.read_text,"return_value",value)
        with patch("sp500_ml.data_update_jobs.settings_path",return_value=path):
            self.assertEqual(write_mode("alice","manual"),{"mode":"manual"})
            self.assertEqual(read_mode("alice"),"manual")
            self.assertEqual(json.loads(path.write_text.call_args.args[0])["mode"],"manual")
        self.assertNotEqual(settings_path("alice").key,settings_path("bob").key)

    def test_invalid_mode_cannot_be_saved(self):
        with self.assertRaises(ValueError):write_mode("alice","invalid")


if __name__=="__main__":unittest.main()
