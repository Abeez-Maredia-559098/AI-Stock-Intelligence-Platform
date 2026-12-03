"""Fit fixed benchmark SVR; return a portable RBF representation on stdout."""
import json,sys
import numpy as np
import sklearn
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVR

def fit(data):
    x=np.asarray(data['features'],dtype=float);y=np.asarray(data['targets'],dtype=float)
    if x.ndim!=2 or x.shape[1]!=7 or len(x)<1000 or len(x)>1260 or not np.isfinite(x).all() or not np.isfinite(y).all():
        raise ValueError('SVR requires 1,000–1,260 finite seven-feature training rows.')
    scaler=StandardScaler();scaled=scaler.fit_transform(x)
    model=SVR(C=.5,epsilon=.1,kernel='rbf',gamma='scale');model.fit(scaled,y)
    return {'mean':scaler.mean_.tolist(),'scale':scaler.scale_.tolist(),'support':model.support_vectors_.tolist(),'dual':model.dual_coef_[0].tolist(),'intercept':float(model.intercept_[0]),'gamma':float(model._gamma),'sklearnVersion':sklearn.__version__,'parameters':{'C':.5,'epsilon':.1,'kernel':'rbf','gamma':'scale'},'trainCount':len(y)}
if __name__=='__main__':
    print(json.dumps(fit(json.load(sys.stdin)),allow_nan=False))
