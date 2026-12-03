from pathlib import Path
p=Path('C:/S-P500_AI-main/sp500_ml/learning_dashboard.py');s=p.read_text().replace('            base=feedback.base_forecast(bundle,ticker,latest)','            base=float(stored["base"]) if stored else feedback.base_forecast(bundle,ticker,latest)');p.write_text(s)
