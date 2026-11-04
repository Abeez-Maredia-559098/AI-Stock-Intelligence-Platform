import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import dashboard_server as server

class StockDirectoryTests(unittest.TestCase):
    def test_names_and_sectors_use_normalized_tickers(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            facts = root / 'fundamentals'
            facts.mkdir()
            (root / 'companies.json').write_text(json.dumps({'BRK-B': 'Berkshire Hathaway'}))
            (facts / 'sector_map.json').write_text(json.dumps({'BRK.B': {'sector': 'Financials'}}))
            with patch.object(server.sp500_ml, 'FUNDAMENTAL_DIR', facts), patch.object(server.sp500_ml, 'DATA_DIR', root / 'prices'), patch.object(server.sp500_ml, '_price_files', return_value=[root / 'BRK-B.csv']):
                result = server._read_stock_directory()['stocks']
            self.assertEqual(result, [{'ticker':'BRK-B','name':'Berkshire Hathaway','sector':'Financials'}])

    def test_invalid_sector_metadata_does_not_break_symbol_search(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'sector_map.json').write_text('not valid json')
            with patch.object(server.sp500_ml, 'FUNDAMENTAL_DIR', root), patch.object(server.sp500_ml, 'DATA_DIR', root / 'prices'), patch.object(server.sp500_ml, '_price_files', return_value=[root / 'AAA.csv']):
                result = server._read_stock_directory()['stocks']
            self.assertEqual(result[0], {'ticker':'AAA','name':'AAA','sector':None})
