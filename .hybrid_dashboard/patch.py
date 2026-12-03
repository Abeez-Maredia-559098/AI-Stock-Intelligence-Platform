from pathlib import Path
R=Path('C:/S-P500_AI-main')
def edit(name,fn):
 p=R/name;s=p.read_text(encoding='utf-8');p.write_text(fn(s),encoding='utf-8')
edit('sp500_ml/models.py',lambda s:s.replace('"peer_confirmed_ridge", "pooled_catboost")','"peer_confirmed_ridge", "pooled_catboost", "self_learning_catboost")').replace('    if model_type == "pooled_catboost":','    if model_type == "self_learning_catboost":\n        from .learning_dashboard import validate_selection\n        validate_selection(ticker, target_key)\n    if model_type == "pooled_catboost":',1))
edit('sp500_ml/training.py',lambda s:s.replace('    if model_type == "pooled_catboost":\n        from .catboost_dashboard import train','    if model_type == "self_learning_catboost":\n        from .learning_dashboard import train\n        return train(ticker, target_key, entry_threshold, transaction_cost_bps)\n    if model_type == "pooled_catboost":\n        from .catboost_dashboard import train',1).replace('    if model_type == "pooled_catboost":\n        from .catboost_dashboard import predict','    if model_type == "self_learning_catboost":\n        from .learning_dashboard import predict as predict_learning\n        return predict_learning(ticker, target_key, model_path=model_path)\n    if model_type == "pooled_catboost":\n        from .catboost_dashboard import predict',1))
edit('sp500_ml/training_jobs.py',lambda s:s.replace('        if model == "pooled_catboost":','        if model == "self_learning_catboost":\n            from .learning_dashboard import validate_selection\n            validate_selection(ticker, target)\n        if model == "pooled_catboost":',1))
for name in ['dashboard_server.py','vercel_app.py']:
 edit(name,lambda s:s.replace('{"peer_confirmed_ridge", "pooled_catboost"}','{"peer_confirmed_ridge", "pooled_catboost", "self_learning_catboost"}'))
edit('dashboard_server.py',lambda s:s.replace('                if model_type == "pooled_catboost":','                if model_type == "self_learning_catboost":\n                    model_inspection = {"modelType":model_type,"modelLabel":"Self-learning CatBoost hybrid",\n                                        "predictedReturn":forecast["predicted_return"],"selfLearning":forecast.get("self_learning")}\n                elif model_type == "pooled_catboost":',1))
edit('frontend/src/predictionFilters.ts',lambda s:s.replace(' | "pooled_catboost";',' | "pooled_catboost" | "self_learning_catboost";'))
edit('frontend/src/MyPredictions.tsx',lambda s:s.replace('row.modelType === "pooled_catboost" ? "Pooled CatBoost" :','row.modelType === "self_learning_catboost" ? "Self-learning CatBoost hybrid" : row.modelType === "pooled_catboost" ? "Pooled CatBoost" :').replace('<option value="pooled_catboost">Pooled CatBoost</option>','<option value="pooled_catboost">Pooled CatBoost</option><option value="self_learning_catboost">Self-learning CatBoost hybrid</option>'))
def app(s):
 s=s.replace(' | "pooled_catboost";',' | "pooled_catboost" | "self_learning_catboost";')
 s=s.replace('  pooled_catboost: "Pooled CatBoost",','  pooled_catboost: "Pooled CatBoost",\n  self_learning_catboost: "Self-learning CatBoost hybrid",')
 for v in ['saved','modelType','selectedModel','next','result.modelType']:
  s=s.replace(f'{v} === "pooled_catboost"',f'{v} === "pooled_catboost" || {v} === "self_learning_catboost"') if v!='selectedModel' else s
 # selectedModel occurs in ternary expressions; insert explicit independent arm first.
 s=s.replace('selectedModel === "pooled_catboost" ? payload.metrics?.pooled_catboost_version :','selectedModel === "self_learning_catboost" ? payload.metrics?.self_learning_version : selectedModel === "pooled_catboost" ? payload.metrics?.pooled_catboost_version :')
 s=s.replace('(selectedModel === "peer_confirmed_ridge" || selectedModel === "pooled_catboost")','(selectedModel === "peer_confirmed_ridge" || selectedModel === "pooled_catboost" || selectedModel === "self_learning_catboost")')
 s=s.replace('result.modelType !== "pooled_catboost" &&','result.modelType !== "pooled_catboost" && result.modelType !== "self_learning_catboost" &&')
 s=s.replace('    pooled_catboost_version?: string;','    pooled_catboost_version?: string;\n    self_learning_version?: string;')
 s=s.replace('hybrid?: {ridgeWeight: number; feedbackSamples: number}', 'hybrid?: {ridgeWeight: number; feedbackSamples: number}; self_learning?: {active_version: number; event: string; completed_sessions: number; learning_sessions: number; shadow_sessions: number; recorded: boolean; recording_note?: string | null; correction: number}')
 s=s.replace('<option value="pooled_catboost">Pooled CatBoost</option>','<option value="pooled_catboost">Pooled CatBoost</option>\n              <option value="self_learning_catboost">Self-learning CatBoost hybrid</option>')
 marker='            <div className="result-metrics"'
 status='''            {result.modelType === "self_learning_catboost" && result.forecast?.self_learning && <div className="result-metrics" aria-live="polite">
              <div><span>Learning status</span><strong>{({collecting_completed_predictions: "Collecting completed forecasts", candidate_created: "Correction ready for testing", shadow_testing: "Testing correction", promoted: "Correction accepted", rejected: "Previous correction retained"} as Record<string,string>)[result.forecast.self_learning.event] ?? "Collecting completed forecasts"}</strong></div>
              <div><span>Active correction</span><strong>Version {result.forecast.self_learning.active_version}</strong></div>
              <div><span>Completed sessions</span><strong>{result.forecast.self_learning.completed_sessions}</strong></div>
              <div><span>Learning / testing progress</span><strong>{result.forecast.self_learning.learning_sessions}/20 · {result.forecast.self_learning.shadow_sessions}/20</strong></div>
              <p className="risk-caption">Corrections are accepted only when both directional accuracy and MAE improve on later forecasts. Updates run when this model is checked with refreshed saved prices.</p>
              {result.forecast.self_learning.recording_note && <p className="risk-caption">{result.forecast.self_learning.recording_note}</p>}
            </div>}
'''
 s=s.replace(marker,status+marker,1)
 return s
edit('frontend/src/App.tsx',app)
print('Backend routes, selection validation, frontend selector and learning status connected')
