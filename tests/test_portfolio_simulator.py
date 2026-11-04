import unittest
from sp500_ml.portfolio import simulate

class SimulatorTest(unittest.TestCase):
    def test_oversell_is_rejected_before_any_price_reads(self):
        def no_price_reads(symbol):
            self.fail("An invalid sale should not fetch market data")
        with self.assertRaisesRegex(ValueError, "Available: 10 AAPL; requested: 300"):
            simulate({"holdings": [{"symbol":"AAPL","shares":10,"avgPrice":200}], "trade":{"action":"SELL","symbol":"AAPL","shares":300}}, [{"ticker":"AAPL"}], no_price_reads)

    def test_sell_300_is_valid_when_the_portfolio_actually_holds_300(self):
        result = simulate({"holdings": [{"symbol":"AAPL","shares":300,"avgPrice":200}], "trade":{"action":"SELL","symbol":"AAPL","shares":300}}, [{"ticker":"AAPL"}], lambda symbol:{"2026-10-28":250})
        self.assertEqual(result["after"]["summary"]["holdingsCount"],0)
        self.assertEqual(result["trade"]["cashFlow"],75000)
        self.assertEqual(result["trade"]["realizedProfitLoss"],15000)

if __name__ == "__main__":
    unittest.main()
