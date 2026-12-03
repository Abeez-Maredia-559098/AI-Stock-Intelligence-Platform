import json
from dashboard_server import _read_dashboard_state
results=[]
for model in ['peer_confirmed_ridge','self_learning_catboost']:
 r=_read_dashboard_state('AAPL',model,'open_to_close_5d',include_paper=False,include_details=False)
 results.append({'model':model,'ready':r.get('modelReady'),'error':r.get('forecastError'),
                 'target':(r.get('forecast') or {}).get('target_key'),
                 'learning':(r.get('forecast') or {}).get('self_learning'),
                 'research_benchmarks':(r.get('metrics') or {}).get('research_benchmarks')})
print(json.dumps(results,indent=2))
assert all(r['ready'] and not r['error'] and r['target']=='open_to_close_5d' and r['learning'] and not r['research_benchmarks'] for r in results)
