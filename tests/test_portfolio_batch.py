from copy import deepcopy
import unittest
from unittest.mock import Mock
from sp500_ml.portfolio import simulate

class PortfolioBatchTests(unittest.TestCase):
    def setUp(self):
        self.holdings = [{'symbol':'AAA','shares':10,'avgPrice':100}, {'symbol':'BBB','shares':20,'avgPrice':50}]
        self.directory = [{'ticker':'AAA','name':'Company A'}, {'ticker':'BBB','name':'Company B'}]

    def test_mixed_basket_uses_one_common_close_and_preserves_entered_holdings(self):
        original = deepcopy(self.holdings)
        loader = Mock(side_effect=lambda symbol: {'2026-10-28':150,'2026-10-29':160} if symbol == 'AAA' else {'2026-10-28':60})
        result = simulate({'holdings':self.holdings,'trades':[{'action':'SELL','symbol':'AAA','shares':2},{'action':'BUY','symbol':'BBB','shares':3}]},self.directory,loader)
        self.assertEqual(loader.call_count, 2)
        self.assertEqual(result['before']['priceDate'],'2026-10-28')
        self.assertTrue(all(row['priceDate']=='2026-10-28' for row in result['trades']))
        self.assertEqual(result['summary']['netCashFlow'],120)
        self.assertEqual(result['summary']['realizedProfitLoss'],100)
        self.assertEqual(result['after']['summary']['totalValue'],2580)
        self.assertEqual(result['after']['summary']['totalValue']+result['summary']['netCashFlow'],result['before']['summary']['totalValue'])
        self.assertEqual({r['symbol']:r['shares'] for r in result['after']['holdings']},{'AAA':8,'BBB':23})
        self.assertTrue(all('assessment' in row for row in result['trades']))
        self.assertEqual(self.holdings,original)

    def test_limits_for_both_actions_and_duplicate_stocks_are_checked_before_quotes(self):
        invalid = [[],[{'action':'BUY','symbol':'AAA','shares':1001}],[{'action':'SELL','symbol':'AAA','shares':11}],[{'action':'BUY','symbol':'CCC','shares':1}],[{'action':'BUY','symbol':'AAA','shares':1},{'action':'SELL','symbol':'aaa','shares':1}],[{'action':'BUY','symbol':'AAA','shares':0}]]
        for trades in invalid:
            with self.subTest(trades=trades):
                loader=Mock()
                with self.assertRaises(ValueError):
                    simulate({'holdings':self.holdings,'trades':trades},self.directory,loader)
                loader.assert_not_called()

    def test_selling_every_stock_produces_an_empty_stock_portfolio(self):
        result=simulate({'holdings':self.holdings,'trades':[{'action':'SELL','symbol':'AAA','shares':10},{'action':'SELL','symbol':'BBB','shares':20}]},self.directory,lambda symbol:{'2026-10-28':100})
        self.assertEqual(result['after']['holdings'],[])
        self.assertEqual(result['summary']['netCashFlow'],3000)

    def test_buy_limit_is_1000_independent_of_owned_shares(self):
        result=simulate({'holdings':self.holdings,'trades':[{'action':'BUY','symbol':'AAA','shares':1000}]},self.directory,lambda symbol:{'2026-10-28':100})
        self.assertEqual(next(r['shares'] for r in result['after']['holdings'] if r['symbol']=='AAA'),1010)

    def test_fractional_holdings_remain_supported(self):
        result=simulate({'holdings':[{'symbol':'AAA','shares':0.5,'avgPrice':50}],'trades':[{'action':'SELL','symbol':'AAA','shares':0.5}]},self.directory,lambda symbol:{'2026-10-28':100})
        self.assertEqual(result['summary']['netCashFlow'],50)
