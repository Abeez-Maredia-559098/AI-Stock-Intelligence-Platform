import base64
import copy
from io import BytesIO
import math
from pathlib import Path
import unittest

from sp500_ml.portfolio import analyze, normalize_holdings, parse_upload, simulate


class PortfolioTest(unittest.TestCase):
    directory = [{"ticker": "AAA", "name": "Alpha"}, {"ticker": "BBB", "name": "Beta"}]

    @staticmethod
    def prices(symbol):
        return {"2026-10-27": 120, "2026-10-28": 130} if symbol == "AAA" else {"2026-10-27": 50}

    def test_common_date_valuation_and_duplicate_cost(self):
        result = analyze({"holdings": [{"symbol": "AAA", "shares": 2, "avgPrice": 100}, {"symbol": "AAA", "shares": 1, "avgPrice": 70}, {"symbol": "BBB", "shares": 1, "avgPrice": 40}]}, self.directory, self.prices)
        self.assertEqual(result["priceDate"], "2026-10-27")
        self.assertEqual(result["summary"]["totalValue"], 410)
        self.assertEqual(result["summary"]["totalCost"], 310)
        self.assertEqual(result["summary"]["profitLoss"], 100)
        self.assertEqual(result["holdings"][0]["avgPrice"], 90)
        self.assertAlmostEqual(sum(row["weightPct"] for row in result["holdings"]), 100)

    def test_buy_sell_and_sell_all_do_not_mutate_the_input(self):
        holdings = [{"symbol": "AAA", "shares": 2, "avgPrice": 100}]
        original = copy.deepcopy(holdings)
        buy = simulate({"holdings": holdings, "trade": {"action": "BUY", "symbol": "BBB", "shares": 1}}, self.directory, self.prices)
        self.assertEqual(buy["before"]["priceDate"], "2026-10-27")
        self.assertEqual(buy["trade"]["cashFlow"], -50)
        self.assertEqual(buy["after"]["summary"]["totalValue"], 290)
        sell = simulate({"holdings": holdings, "trade": {"action": "SELL", "symbol": "AAA", "shares": 2}}, self.directory, self.prices)
        self.assertEqual(sell["after"]["holdings"], [])
        self.assertEqual(sell["after"]["summary"]["totalValue"], 0)
        self.assertEqual(sell["trade"]["realizedProfitLoss"], 60)
        self.assertEqual(holdings, original)
        with self.assertRaisesRegex(ValueError, "more shares"):
            simulate({"holdings": holdings, "trade": {"action": "SELL", "symbol": "AAA", "shares": 3}}, self.directory, self.prices)

    def test_invalid_and_missing_inputs_are_rejected(self):
        for value in [0, -1, math.inf, math.nan, True, ""]:
            with self.subTest(value=value), self.assertRaises(ValueError):
                normalize_holdings([{"symbol": "AAA", "shares": value, "avgPrice": 1}])
        with self.assertRaisesRegex(ValueError, "Unavailable"):
            analyze({"holdings": [{"symbol": "ZZZ", "shares": 1, "avgPrice": 1}]}, self.directory, self.prices)
        with self.assertRaisesRegex(ValueError, "common stored price date"):
            analyze({"holdings": [{"symbol": "AAA", "shares": 1, "avgPrice": 1}]}, self.directory, lambda symbol: {})

    def test_csv_aliases_rejections_and_row_limit(self):
        result = parse_upload({"fileName": "holdings.csv", "content": base64.b64encode(b"Ticker,Quantity,Average Price\nAAA,2,100\nBBB,bad,50\n").decode()})
        self.assertEqual(result["holdings"][0]["symbol"], "AAA")
        self.assertEqual(result["rejected"][0]["row"], 3)
        data = "Symbol,Shares,AvgPrice\n" + "AAA,1,100\n" * 101
        with self.assertRaisesRegex(ValueError, "100"):
            parse_upload({"fileName": "holdings.csv", "content": base64.b64encode(data.encode()).decode()})

    def test_excel_formats(self):
        import pandas as pd
        file = BytesIO()
        pd.DataFrame([{"Symbol": "AAA", "Shares": 2, "AvgPrice": 100}]).to_excel(file, index=False, engine="openpyxl")
        result = parse_upload({"fileName": "holdings.xlsx", "content": base64.b64encode(file.getvalue()).decode()})
        self.assertEqual(result["holdings"][0]["shares"], 2)
        content = Path(__file__).with_name("fixtures").joinpath("portfolio.xls").read_bytes()
        result = parse_upload({"fileName": "holdings.xls", "content": base64.b64encode(content).decode()})
        self.assertEqual(result["holdings"][0]["symbol"], "AAA")


if __name__ == "__main__":
    unittest.main()
