from pathlib import Path
r=Path('C:/S-P500_AI-main')
p=r/'sp500_ml/hybrid_feedback.py';s=p.read_text(encoding='utf-8')
s=s.replace('def run_cycle(bundle, db, frames, now=None):','def run_cycle(bundle, db, frames, now=None, forecasts=None):')
s=s.replace('        forecasts={s:base_forecast(bundle,s,frames[s].loc[[signal]]) for s in tickers}','        if forecasts is None:forecasts={s:base_forecast(bundle,s,frames[s].loc[[signal]]) for s in tickers}')
p.write_text(s,encoding='utf-8')
p=r/'sp500_ml/learning_dashboard.py';s=p.read_text(encoding='utf-8');start=s.index('    # Persist the SQLite image');end=s.index('    return dict(ticker=ticker',start)
s=s[:start]+'''    from .cloud_feedback import apply_feedback
    predicted,state=apply_feedback(ticker,bundle,fingerprint,frames)
'''+s[end:];s=s.replace('import sqlite3\n','').replace('    from .cloud_data import exclusive_cloud_operation\n','');p.write_text(s,encoding='utf-8')
p=r/'sp500_ml/peer_confirmed_ridge.py';s=p.read_text(encoding='utf-8')
s=s.replace('The rule is frozen, not an online learner. All calibration labels settle before','The base rule is frozen; prospective error corrections learn separately. All calibration labels settle before')
s=s.replace('    detail = forecast_panel(bundle["model"], latest)[ticker]','''    details = forecast_panel(bundle["model"], latest)
    detail = details[ticker]
    from .cloud_feedback import apply_feedback
    frames={symbol:rows.loc[rows.symbol==symbol] for symbol in bundle["model"].get("symbols",SYMBOLS)}
    feedback_bundle={"tickers":list(frames),"target_key":target,"trained_at":bundle["trained_at_utc"],"settled_through":bundle["trained_through"]}
    predicted,learning=apply_feedback(ticker,feedback_bundle,hashlib.sha256(raw).hexdigest(),frames,
                                      {symbol:item["predicted_return"] for symbol,item in details.items()})''')
s=s.replace('predicted_return=detail["predicted_return"], target_key=target,','predicted_return=predicted, self_learning=learning, target_key=target,')
s=s.replace('                   ridge_alpha=100, supported_universe="S&P 500",','                   feedback_learning_version="retained_hybrid_feedback_v1",\n                   ridge_alpha=100, supported_universe="S&P 500",')
s+='''

def run_prepared_learning():
    from .paths import MODEL_DIR
    from .models import MODEL_TARGETS
    import logging
    reports=[];refreshed=set()
    for target in MODEL_TARGETS:
        suffix=f"_peer_confirmed_ridge_{target}_manifest.json"
        for manifest in MODEL_DIR.glob("*"+suffix):
            if not manifest.name.endswith(suffix):continue
            ticker=manifest.name.removesuffix(suffix)
            try:
                if ticker not in refreshed:refresh_prices(ticker);refreshed.add(ticker)
                record,_,_=predict(ticker,target)
                reports.append({"ticker":ticker,"target_key":target,**record["self_learning"]})
            except Exception:
                logging.getLogger(__name__).exception("Peer Ridge learning failed for %s %s",ticker,target)
    return reports
''';p.write_text(s,encoding='utf-8')
p=r/'sp500_ml/auto_learning.py';s=p.read_text(encoding='utf-8');s=s.replace('            run_prepared()','            run_prepared()\n            from .peer_confirmed_ridge import run_prepared_learning\n            run_prepared_learning()');p.write_text(s,encoding='utf-8')
p=r/'frontend/src/App.tsx';s=p.read_text(encoding='utf-8').replace('{result.modelType === "self_learning_catboost" && result.forecast?.self_learning &&','{(result.modelType === "self_learning_catboost" || result.modelType === "peer_confirmed_ridge") && result.forecast?.self_learning &&');p.write_text(s,encoding='utf-8')
print('Shared cloud learning enabled for both models and every forecast period')
