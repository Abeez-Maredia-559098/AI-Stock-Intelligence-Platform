from pathlib import Path
p=Path('C:/stock-intelligence-yahoo-sqlite/.catboost_five_next/report.py')
s=p.read_text().replace('catboost_five_next_2026_11_20','catboost_spy_next_2026_11_20').replace('Refinements of the 5x reversal and three confidence shifts','Refinements of SPY momentum-conditioned reversal confidence')
s=s.replace('Direction cell order is stock volatility low/middle/high, SPY calm/volatile, reversal down/up (12 cells).','Direction cell order is stock volatility low/middle/high, SPY calm/volatile, reversal down/up (12 cells). Six-cell group/regime indices omit direction; cell 5 there means high stock volatility and volatile SPY.')
Path('C:/stock-intelligence-yahoo-sqlite/.catboost_spy_next/report.py').write_text(s)
print('Report audit prepared')
