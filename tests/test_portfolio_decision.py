from datetime import date
import unittest
from sp500_ml.portfolio import simulate
from sp500_ml.portfolio_decision import assess_trade


class TradeDecisionTest(unittest.TestCase):
    def simulate(self, holdings, action, symbol, shares, *, today=date(2026, 10, 29)):
        directory = [{"ticker": ticker, "name": ticker} for ticker in ["AAA", "BBB", "CCC", "DDD", "EEE"]]
        result = simulate({"holdings": holdings, "trade": {"action": action, "symbol": symbol, "shares": shares}}, directory, lambda ticker: {"2026-10-28": 100})
        return result, assess_trade(result["before"], result["after"], result["trade"], today=today)

    @staticmethod
    def holdings(quantities, cost=100):
        return [{"symbol": symbol, "shares": shares, "avgPrice": cost} for symbol, shares in quantities.items()]

    def test_balanced_purchase_has_factual_qualified_positive_assessment(self):
        result, decision = self.simulate(self.holdings({"AAA": 1, "BBB": 1, "CCC": 1, "DDD": 1}), "BUY", "EEE", 1)
        self.assertEqual(decision["verdict"], "favorable")
        self.assertAlmostEqual(decision["metrics"]["largestWeightAfter"], 20)
        self.assertTrue(any("new company" in text for text in decision["positives"]))
        self.assertTrue(any("affordability is not confirmed" in text for text in decision["cautions"]))
        self.assertIn("assessment", result)

    def test_adding_to_the_only_holding_is_not_labelled_diversification(self):
        _, decision = self.simulate(self.holdings({"AAA": 10}), "BUY", "AAA", 1)
        self.assertEqual(decision["verdict"], "caution")
        self.assertEqual(decision["metrics"]["targetWeightAfter"], 100)

    def test_reducing_concentration_can_help_even_when_the_sale_realizes_a_loss(self):
        result, decision = self.simulate(self.holdings({"AAA": 7, "BBB": 1, "CCC": 1, "DDD": 1}, cost=200), "SELL", "AAA", 6)
        self.assertLess(result["trade"]["realizedProfitLoss"], 0)
        self.assertEqual(decision["verdict"], "favorable")
        self.assertAlmostEqual(decision["metrics"]["targetWeightAfter"], 25)

    def test_selling_a_small_position_can_worsen_remaining_stock_concentration(self):
        _, decision = self.simulate(self.holdings({"AAA": 4, "BBB": 4, "CCC": 1, "DDD": 1}), "SELL", "DDD", 1)
        self.assertEqual(decision["verdict"], "caution")
        self.assertTrue(any("Cash is excluded" in text for text in decision["evidence"]))

    def test_full_exit_is_not_mislabeled_as_perfect_diversification(self):
        _, decision = self.simulate(self.holdings({"AAA": 1}), "SELL", "AAA", 1)
        self.assertEqual(decision["verdict"], "mixed")
        self.assertIn("full exit", decision["headline"])
        self.assertTrue(any("not a diversification improvement" in text for text in decision["evidence"]))

    def test_stale_and_future_prices_block_a_confident_verdict(self):
        for today in [date(2026, 11, 15), date(2026, 10, 27)]:
            with self.subTest(today=today):
                _, decision = self.simulate(self.holdings({"AAA": 1}), "BUY", "AAA", 1, today=today)
                self.assertEqual(decision["verdict"], "insufficient")

    def test_purchase_price_and_past_profit_do_not_determine_portfolio_fit(self):
        _, one = self.simulate(self.holdings({"AAA": 4, "BBB": 4, "CCC": 1, "DDD": 1}, cost=20), "SELL", "DDD", 1)
        _, two = self.simulate(self.holdings({"AAA": 4, "BBB": 4, "CCC": 1, "DDD": 1}, cost=200), "SELL", "DDD", 1)
        self.assertEqual(one["verdict"], two["verdict"])


if __name__ == "__main__":
    unittest.main()
