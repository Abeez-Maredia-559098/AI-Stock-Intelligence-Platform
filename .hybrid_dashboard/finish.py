from pathlib import Path
r=Path('C:/S-P500_AI-main')
p=r/'frontend/src/App.tsx';s=p.read_text().replace(' || result.modelType === "self_learning_catboost" || modelType === "self_learning_catboost"',' || result.modelType === "self_learning_catboost"');p.write_text(s)
p=r/'tests/test_fast_prediction_save.py';s=p.read_text().replace('"peer_confirmed_ridge", "pooled_catboost"):','"peer_confirmed_ridge", "pooled_catboost", "self_learning_catboost"):');p.write_text(s)
p=r/'frontend/src/predictionFilters.test.mjs';s=p.read_text()+'''

test("self-learning CatBoost has an isolated saved-history filter",async()=>{
 const selected={...win,ticker:"AAPL",modelType:"self_learning_catboost",targetKey:"open_to_close"};
 const page=await filteredPredictionPage(async()=>({rows:[selected,{...selected,modelType:"pooled_catboost"}],hasMore:false,cursor:null}),"all",null,"all","self_learning_catboost");
 assert.deepEqual(page.rows,[selected]);
});
''';p.write_text(s)
p=r/'sp500_ml/learning_dashboard.py';s=p.read_text()+'''

def run_prepared():
    """Hourly dashboard worker: update only already prepared hybrid selections."""
    from .paths import MODEL_DIR
    from .peer_confirmed_ridge import refresh_prices
    import logging
    suffix="_self_learning_catboost_open_to_close_manifest.json"
    reports=[]
    for manifest in MODEL_DIR.glob("*"+suffix):
        ticker=manifest.name.removesuffix(suffix)
        try:
            refresh_prices(ticker)
            record,_,_=predict(ticker)
            reports.append({"ticker":ticker,**record["self_learning"]})
        except Exception:
            logging.getLogger(__name__).exception("Could not update retained hybrid feedback for %s",ticker)
    return reports
''';p.write_text(s)
p=r/'sp500_ml/auto_learning.py';s=p.read_text().replace('        time.sleep(3600)','''        try:
            from .learning_dashboard import run_prepared
            run_prepared()
        except Exception:
            log.exception("Retained hybrid feedback cycle failed; retrying in an hour")
        time.sleep(3600)''');p.write_text(s)
print('Background feedback refresh and separate history filter connected')
