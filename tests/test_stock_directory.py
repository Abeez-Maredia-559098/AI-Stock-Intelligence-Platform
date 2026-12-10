import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import dashboard_server as server


class StockDirectoryTests(unittest.TestCase):
    def test_constituent_metadata_avoids_price_dataset_listing(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd()) as folder:
            root=Path(folder); fundamental=root/"fundamentals"; fundamental.mkdir()
            (root/"companies.json").write_text(json.dumps({"AMD":"Advanced Micro Devices","BRK.B":"Berkshire Hathaway"}),encoding="utf-8")
            (fundamental/"sector_map.json").write_text(json.dumps({"AMD":{"sector":"Information Technology"}}),encoding="utf-8")
            with patch.object(server.sp500_ml,"DATA_DIR",root/"prices"),patch.object(server.sp500_ml,"FUNDAMENTAL_DIR",fundamental),patch.object(server.sp500_ml,"_price_files",side_effect=AssertionError("No dataset listing needed")):
                result=server._load_stock_directory()
            self.assertEqual([s["ticker"] for s in result["stocks"]],["AMD","BRK-B"])
            self.assertEqual(result["stocks"][0]["sector"],"Information Technology")

    def test_ticker_placeholder_uses_sec_company_name(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            fundamentals = root / "fundamentals"
            fundamentals.mkdir()
            (root / "companies.json").write_text(json.dumps({"IBM": "IBM", "AMD": "Advanced Micro Devices"}), encoding="utf-8")
            (fundamentals / "company_tickers.json").write_text(
                json.dumps({"0": {"ticker": "IBM", "title": "International Business Machines Corporation"}}),
                encoding="utf-8",
            )
            with (
                patch.object(server.sp500_ml, "DATA_DIR", root / "prices"),
                patch.object(server.sp500_ml, "FUNDAMENTAL_DIR", fundamentals),
                patch.object(server.sp500_ml, "_price_files", side_effect=AssertionError("No inventory lookup needed")),
            ):
                stocks = server._load_stock_directory()["stocks"]
            self.assertEqual(stocks[1]["name"], "International Business Machines Corporation")

    def test_missing_constituent_snapshot_keeps_inventory_fallback(self):
        with tempfile.TemporaryDirectory(dir=Path.cwd()) as folder:
            root=Path(folder);fundamental=root/"fundamentals";fundamental.mkdir()
            (fundamental/"company_tickers.json").write_text(json.dumps({"0":{"ticker":"AMD","title":"Advanced Micro Devices"}}),encoding="utf-8")
            with patch.object(server.sp500_ml,"DATA_DIR",root/"prices"),patch.object(server.sp500_ml,"FUNDAMENTAL_DIR",fundamental),patch.object(server.sp500_ml,"_price_files",return_value=[Path("AMD.csv")]):
                result=server._load_stock_directory()
            self.assertEqual(result["stocks"],[{"ticker":"AMD","name":"Advanced Micro Devices","sector":None}])


if __name__=="__main__": unittest.main()
