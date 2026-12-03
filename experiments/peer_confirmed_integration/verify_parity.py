from pathlib import Path
import numpy as np
import pandas as pd
from sp500_ml import peer_confirmed_ridge as peer
from sp500_ml.horizons import target_date_column
from sp500_ml.models import MODEL_TARGET_COLUMNS
from threadpoolctl import threadpool_limits
rows, dates=peer.load_panel()
model=peer.fit_panel(rows,pd.Timestamp("2025-08-12"),pd.Timestamp("2025-11-05"))
end=target_date_column("open_to_close")
label=MODEL_TARGET_COLUMNS["open_to_close"]
test=rows[(rows.index>=pd.Timestamp("2025-11-05"))&(rows.index<=pd.Timestamp("2026-11-05"))]
output=[]
with threadpool_limits(limits=2):
    for day in test.index.unique():
        latest=test.loc[test.index==day]
        forecasts=peer.forecast_panel(model,latest)
        output.extend(forecasts[s]["predicted_return"] for s in latest.symbol)
prediction=np.array(output)
actual=test[label].to_numpy()
score=(float(100*np.abs(prediction-actual).mean()),int((np.sign(prediction)==np.sign(actual)).sum()),len(actual))
assert tuple([round(score[0],6),score[1],score[2]])==(1.090232,825,1512),score
print({"production_rule_historical_parity":score},flush=True)
