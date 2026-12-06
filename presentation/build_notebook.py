from pathlib import Path
import ast, base64, json, hashlib, textwrap
ROOT=Path.cwd()
OUT=ROOT/'presentation'
OUT.mkdir(exist_ok=True)
cells=[]
def md(s):
    cells.append(dict(cell_type='markdown',metadata={},source=textwrap.dedent(s).strip().splitlines(True)))
def code(s):
    cells.append(dict(cell_type='code',metadata={},source=textwrap.dedent(s).strip().splitlines(True),execution_count=None,outputs=[]))
def source(path,name):
    text=(ROOT/path).read_text(encoding='utf-8-sig')
    node=next(n for n in ast.parse(text).body if isinstance(n,(ast.FunctionDef,ast.ClassDef)) and n.name==name)
    return '\n'.join(text.splitlines()[node.lineno-1:node.end_lineno])
def shot(name,caption):
    encoded=base64.b64encode((OUT/'screenshots'/f'{name}.png').read_bytes()).decode()
    md('**Project screenshot — isolated test data.** '+caption+'. Values are interface fixtures, not live market results.')
    code('#@title Project screenshot: '+caption+'\nimport base64\nimage_bytes=base64.b64decode('+repr(encoded)+')\ntry:\n    from IPython.display import Image, display\n    display(Image(data=image_bytes))\nexcept ImportError:\n    print("Screenshot embedded; display it in Colab.")')
    cells[-1]['metadata']={'cellView':'form'}
    cells[-1]['outputs']=[dict(output_type='display_data',data={'image/png':encoded,'text/plain':[caption]},metadata={})]

md(r'''
# AI Stock Intelligence Platform — professor walkthrough
**Prepared December 2, 2026 for Friday, December 4, 2026.**

This notebook explains the current application with beginner-friendly Markdown, formulas, worked examples, actual source snapshots, screenshots and live-test instructions.

**Keep four kinds of evidence separate:**
1. Educational calculations below use made-up numbers/generated data. They teach a method, not real stock performance.
2. Actual source snapshots are labelled with their project file and function.
3. Screenshots come from the real React interface in an isolated browser with test fixtures. Authentication and email delivery are mocked only in that test build.
4. Live-provider demonstrations require your actual signed-in local app. The screenshots do not prove current Clerk/Convex/SEC/email availability.

No cell requests credentials, sends email, changes cloud records or places orders. CPU Colab is sufficient. Open https://colab.research.google.com → File → Upload notebook, then Runtime → Run all. Setup installs missing packages if needed. Local PowerShell instructions are not Colab commands.
''')
md('''
## 1. Explain the project in one minute
A signed-in user searches for an S&P 500 stock, selects a model and period, and sees a percentage-return forecast alongside historical evidence. Users can explore prices/incidents, compare research specialists, review risk, save predictions, analyze portfolios and simulate trades without placing real orders.

**Usability:** search by name/code; explicit model/period labels; chart hover values; separate information buttons for metrics; clear pending/missing states; responsive layouts and theme choices. These features help understanding, but real novice-user testing is still needed.

```text
User → React/TypeScript → authenticated HTTP API → Python services
     → saved Convex inputs / data or training job
     → features → model → forecast + dates/version → interface
Background workers → due updates / outcome settlement / learning checks
Clerk identifies users; Convex stores shared inputs and owner-scoped records.
```

| Layer | Code | Job |
|---|---|---|
| Interface | `frontend/src/App.tsx` and components | Search, choices, charts, research, navigation |
| Local API | `dashboard_server.py` | Verify identity, validate request, call service |
| Hosted API | `vercel_app.py` | FastAPI entry point |
| Analysis | `sp500_ml/` | Data, forecasting, risk, portfolio, specialists |
| Persistence | `convex/`, `sp500_ml/cloud_data.py` | Indexed cloud records and file storage |
| Identity | `AuthGate.tsx`, `sp500_ml/auth.py` | Sign-in and server token verification |
| Tests | `tests/`, frontend `*.test.mjs` | Backend, frontend logic and isolated UI checks |

Current application storage is Convex; old SQLite/research names do not mean every old script is an active frontend feature. This is an educational decision-support system, not a brokerage or a promise of profitable prediction.
''')
md(r'''
## 2. Presentation route and preparation
Prepare AAPL with one model/period beforehand. Initial training or an all-stock refresh can take time. Use manual/paused updates during the presentation if needed. Never project `.env.local`, tokens or personal contacts.

| Minutes | Demonstrate | Explain |
|---|---|---|
| 0–2 | Architecture + search | User request → verified data → service → display |
| 2–5 | Model/period and history filters | Return target, dates, chart interaction |
| 5–8 | Three specialists + disagreement | Opposing evidence can block a directional verdict |
| 8–11 | Performance and saved outcomes | Historical testing differs from later real outcomes |
| 11–14 | Portfolio, simulation, PDFs | A simulation changes a copy, not real holdings |
| 14–16 | Risk and data status | Unknown data is not safe data; updates are incremental |
| 16–19 | Formulas and live checks | Known inputs → expected outputs; test failure cases too |
| 19–20 | Limits/questions | Coverage and accuracy are different claims |

In VS Code, open two PowerShell terminals at `C:\Stock Intelligence Project`:
```powershell
# Terminal 1
& ".\.venv\Scripts\python.exe" dashboard_server.py
```
```powershell
# Terminal 2
node frontend/node_modules/vite/bin/vite.js frontend --host 127.0.0.1 --port 5173
```
Open `http://127.0.0.1:5173` and sign in. Dependencies and Clerk/Convex settings must already be configured: `README.md`, `CLERK_SETUP.md`, `CONVEX_SETUP.md`. Colab does not automatically start or connect to your Windows application.
''')
md('''
## 3. Every current main feature: purpose, code and demo
Frontend filenames below are under `frontend/src/`; Python modules are under `sp500_ml/`.

| Feature / usefulness | Code path | Demonstration / expected behavior |
|---|---|---|
| Name/code search reduces memorization | `App.tsx`, `stockSearch.ts`, `StockIdentity.tsx` → directory/data services | Apple → intended listing; unknown text gets guidance |
| Five model choices allow comparison | `App.tsx` → `training.py`, `models.py`, adapters | Model label, output and saved forecast update together |
| Seven forecast periods fit different horizons | `forecastPeriods.ts` → `horizons.py`, `features.py` | 1/5/15/21/63/126/252 trading sessions; not calendar days |
| History filters, custom dates and hover | `ForecastHistory.tsx`, `forecastHistoryRange.ts` → saved history | Price/date correct; positive change green, negative red |
| Historical incidents and source links | `HistoricalEvents.tsx`, `historicalEventLabelLayout.ts` → `incident_updates.py`, `world_incidents.py` | Toggle line/span, stable labels; source arrows; hover highlight |
| Historical performance explains past behavior | `App.tsx` → `backtest.py` | Separate info controls explain MAE/direction/trades |
| Learning progress explains correction status | `App.tsx` → `cloud_feedback.py`, `hybrid_feedback.py`, `auto_learning.py` | Pending future outcomes do not count |
| Saved predictions permit later comparison | `MyPredictions.tsx` → `prediction_store.py`, Convex | Future targets Pending; expanding one card leaves neighbour unchanged |
| Three specialists expose evidence | `AnalysisTeamPanel.tsx` → `analysis_team.py`, specialist modules | Evidence sources/dates and missing coverage visible |
| Disagreement explainer clarifies mixed evidence | `AnalysisTeamPanel.tsx` → `_explain_disagreement` | Compare original findings; explain Neutral without altering scores |
| Historical declines describe past losses | `RiskPanel.tsx` → `risk.py` | Peak, trough, recovery and SPY context |
| Rise investigation describes unusual moves | `SpikePanel.tsx`, `SpikeExplanation.tsx` → `spikes.py`, `spike_anomalies.py` | Measured price/volume signals; later outcome labelled historical |
| Investment-risk rankings support comparison | `InvestmentRiskWatch.tsx` → `investment_risk.py`, `financial_risk.py` | 1/3/5-year windows; missing data Unknown/unranked |
| Holdings entry/import reduces manual work | `PortfolioPage.tsx` → `portfolio.py` | Valid rows accepted; invalid quantity/file/stock rejected |
| Linked portfolio charts help identify positions | `PortfolioCharts.tsx`, `PositionCharts.tsx`, `PortfolioPriceHistory.tsx` → `portfolio.py` | Donuts, sector, bars, bubbles, price lines; linked hover |
| Stock-specific line inspection | `PortfolioPriceHistory.tsx` | Click start date/end label, move over prices; exit clears selection |
| What-if simulation previews trade effects | `PortfolioPage.tsx` → `portfolio.py`, `portfolio_decision.py` | Ordered buy/sell rows; original holdings preserved; oversell rejected |
| Two PDF downloads make reports shareable | `portfolioPdf.ts` | Analysis and simulation separate; complete labels; chart pagination |
| Notifications inform users of confirmed outcomes | `NotificationsPage.tsx` → `notifications.py`, settlement | In-app plus optional verified email; bell hidden on its own page |
| Data status explains freshness and sources | `DataStatus.tsx`, `DataSourceInfo.tsx` → status/update modules | Source freshness, due work, progress, ETA, pause/resume/stop, restart checkpoints |
| Theme/navigation improve access | `App.tsx`, `pageNavigation.ts`, `ResearchSidebar.tsx` | Desktop/mobile/keyboard navigation |

Removed Watchlist, simulator cash/fees and break-even panels are not demonstrated. SMS is not part of the active notification workflow; do not promise free SMS.
''')
shot('01-forecast-test-data','Forecast controls and history chart')
md(r'''
## 4. Forecast target, units and a worked example
Decimal `0.01` means **1%**. A percentage-point error compares percentage returns.
$$y_{t,h}=Close_{t+h}/Open_{t+1}-1.$$
The signal is at session $t$; entry reference is the next session open; exit is the $h$th exchange-session close. One session means next open → next close. Five sessions does not mean five calendar days or a sum of percentages.

Example: next open $100 and target close $103 give +3%. Predicted +2% has absolute error 1 percentage point. The future opening price is used later to settle/evaluate the outcome, not as a feature known at the prior signal close.
''')
code('''
next_open, target_close = 100.0, 103.0
actual_return = target_close / next_open - 1
predicted_return = .02
print(f"Actual: {actual_return:.2%}; error: {abs(predicted_return-actual_return)*100:.2f} pp")
assert abs(actual_return-.03)<1e-12
''')
md(r'''
## 5. Feature engineering: make inputs from known information
`features.py` creates **features** (inputs) and future **labels** (outcomes).

| Input | Formula | Meaning |
|---|---|---|
| Log momentum | $log(C_t/C_{t-k})$ | 100 → 105 gives 0.04879, not exactly 5% |
| Intraday return | $C_t/O_t-1$ | Open 100, close 102 → +2% |
| Overnight gap | $O_t/C_{t-1}-1$ | Prior close 100, open 101 → +1% |
| Daily range | $(H_t-L_t)/C_t$ | High/low range relative to close |
| Model volume ratio | $V_t/mean(V_{t-19:t})-1$ | Rolling mean includes current bar; subtract one |
| Model volatility | rolling sample standard deviation of log returns | Recent variability |
| Market context | SPY return/volatility features | Broader market conditions |
| SEC features | point-in-time financial transformations | Only publicly available facts at the cutoff |

Technical research-agent volume is different: current volume / **previous** 20 observed bars' mean, without subtracting one. Missing values are not automatically zero. Fit imputation/scaling only on training data.
''')
code('''
import importlib.util, subprocess, sys
for package,module in [("numpy","numpy"),("pandas","pandas"),("scikit-learn","sklearn"),("matplotlib","matplotlib"),("catboost>=1.2,<2","catboost")]:
    if importlib.util.find_spec(module) is None:
        subprocess.check_call([sys.executable,"-m","pip","install","-q",package])
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
print("Libraries ready; CPU mode")
print("Log return:",np.log(105/100),"Intraday:",102/100-1,"Range:",(104-99)/102)
''')
md(r'''
## 6. Train → calibrate → test → forward test
Train on older completed labels. Calibrate/tune on a later development segment. Compare frozen choices on later untouched test dates. A forward test timestamps the forecast before its outcome exists.

A random row split can put tomorrow in training and yesterday in testing. Keep all stocks of a date together for pooled comparisons. Purge rows whose target ends on/after validation starts. `horizons.py` requires at least `max(5, horizon)` purge sessions; `backtest.py` implements the folds.

Repeatedly choosing rules on the same test dates turns them into development evidence. Earlier/later blocks can describe time stability but are not fresh after repeated inspection. Current S&P membership introduces survivorship bias.

The next dataset is a generated six-stock teaching panel with a deliberately learnable pattern. **Not Yahoo data; its results are not the app's real performance.** All example models use the same date splits.
''')
code('''
rng=np.random.default_rng(42)
symbols=["AAPL","MSFT","NVDA","JPM","XOM","JNJ"]
dates=pd.bdate_range("2023-01-02",periods=360)  # teaching dates, not full exchange calendar
rows=[]
for date in dates:
    market=rng.normal()
    for symbol in symbols:
        momentum,intraday=rng.normal(size=2)
        volatility=rng.uniform(.5,2)
        future_return=.003*momentum-.002*intraday+.001*market+rng.normal(0,.008)
        rows.append([date,symbol,momentum,intraday,volatility,market,future_return])
panel=pd.DataFrame(rows,columns=["date","symbol","momentum","intraday","volatility","market","actual"])
features=["momentum","intraday","volatility","market"]
train=panel[panel.date<dates[200]].copy()
calibration=panel[(panel.date>=dates[200])&(panel.date<dates[260])].copy()
test=panel[panel.date>=dates[260]].copy()
X_train,y_train=train[features],train.actual
X_cal,y_cal=calibration[features],calibration.actual
X_test,y_test=test[features],test.actual
assert train.date.max()<calibration.date.min()<test.date.min()
print("Train/calibration/test rows:",len(train),len(calibration),len(test))
''')
md(r'''
## 7. Ridge regression
**Frontend:** Ridge regression. **Production:** `models.py::_new_model`, `training.py`, `backtest.py`.
$$\hat y=b+\sum_jw_jx_j;\quad objective=\sum_i(y_i-\hat y_i)^2+\alpha\sum_jw_j^2.$$
The model learns a linear contribution per feature. The L2 penalty discourages large coefficients. Actual pipeline: median imputation → standardization → Ridge. Fit preprocessing on training rows only. The intercept is separate in scikit-learn.

Example: intercept .001 + coefficient .002 × input 2 = .005 = +0.5%. Alpha controls regularization, not a return. Simple models can generalize well; this does not guarantee correct direction or lower MAE.
''')
code('''
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import Ridge,LogisticRegression
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error
ridge=make_pipeline(SimpleImputer(strategy="median"),StandardScaler(),Ridge(alpha=10.0))
ridge.fit(X_train,y_train)
ridge_cal=ridge.predict(X_cal)
ridge_test=ridge.predict(X_test)
print("First teaching forecast:",f"{ridge_test[0]:+.3%}")
print("Hand calculation:",f"{.001+.002*2:+.2%}")
''')
md(r'''
## 8. Histogram Gradient Boosting
**Frontend label:** Gradient Boosting. **Production:** `models.py::_new_model`.
$$F_m(x)=F_{m-1}(x)+\eta h_m(x).$$
Successive small trees improve the loss. Production uses absolute-error loss, 150 iterations, up to 15 leaves, L2 regularization 1 and seed 42. Absolute-error gradients/leaf optimization are not simply least-squares residual fitting.

Example: old +0.2%, new tree −0.1%, learning rate .1 → +0.19%. Captures nonlinear patterns; more flexibility can also overfit.
''')
code('''
boosting=HistGradientBoostingRegressor(loss="absolute_error",max_iter=150,max_leaf_nodes=15,l2_regularization=1.,random_state=42)
boosting.fit(X_train,y_train)
boost_cal=boosting.predict(X_cal)
boost_test=boosting.predict(X_test)
print("Hand update:",f"{.002+.1*(-.001):+.2%}")
''')
md(r'''
## 9. Hybrid (experimental): Ridge + boosting
This is **not** the CatBoost hybrid. `hybrid.py::HybridRegressor` checks weights 0, .1, …, 1 on an internal chronological calibration segment, chooses minimum calibration MAE (ties prefer .5), then refits components on supplied fitting rows. Internal calibration does not use the outer final test.
$$\hat y=w\hat y_{Ridge}+(1-w)\hat y_{Boosting}.$$
40% of +1% + 60% of −0.5% = +0.1%. The cell teaches weight selection on our middle segment; production also enforces chronological rows, minimum history and purge separation. A blend is not automatically better.
''')
code('''
weights=np.linspace(0,1,11)
errors=[mean_absolute_error(y_cal,w*ridge_cal+(1-w)*boost_cal) for w in weights]
best=min(range(len(weights)),key=lambda i:(errors[i],abs(weights[i]-.5)))
best_weight=float(weights[best])
plain_hybrid_test=best_weight*ridge_test+(1-best_weight)*boost_test
print("Chosen teaching Ridge weight:",best_weight)
print("Hand blend:",f"{.4*.01+.6*(-.005):+.2%}")
''')
md(r'''
## 10. Pooled CatBoost regression + bias correction
**Backend/research model, not a separate frontend dropdown option.** `pooled_catboost.py::fit_pooled` trains one regressor across stocks using available numeric features; it does not supply a categorical ticker column.

CatBoost builds a boosted-tree ensemble. Regression estimates return size; classification estimates direction. Production pooled regression: 300 iterations, depth 5, learning rate .04, MAE loss, seed 42, two threads.
$$e_i=y_i-\hat y_i;\quad b=median_{dates}(median_{stocks}(e_i));\quad \hat y_{corrected}=\hat y_{raw}+b.$$
The 60-date calibration panel comes after fitting; daily medians prevent dates with more stocks automatically dominating the global bias. Raw +0.4%, bias −0.1 pp → +0.3%. Calibration cannot use test outcomes.
''')
code('''
from catboost import CatBoostRegressor,CatBoostClassifier
parameters=dict(iterations=300,depth=5,learning_rate=.04,random_seed=42,thread_count=2,verbose=False,allow_writing_files=False)
cat_reg=CatBoostRegressor(loss_function="MAE",**parameters)
cat_reg.fit(X_train,y_train)
cat_cal=cat_reg.predict(X_cal)
cat_test=cat_reg.predict(X_test)
calibration["error"]=y_cal.to_numpy()-cat_cal
pooled_bias=float(calibration.groupby("date").error.median().median())
corrected_cat_test=cat_test+pooled_bias
print("Teaching calibration bias:",f"{pooled_bias*100:+.4f} pp")
''')
md(r'''
## 11. CatBoost classifier and pooled logistic direction model
These are research/direction components, not extra visible model dropdown choices. `hybrid_feedback.py::fit_base` excludes zero returns from direction training.
$$d_i=1[y_i>0];\quad p_{logistic}(up)=1/(1+e^{-(b+w^Tx)}).$$
Binary log loss penalizes confident errors:
$$L=-\frac1N\sum_i[d_i\log(p_i)+(1-d_i)\log(1-p_i)].$$
An up probability .7 does not tell whether the move is .1% or 5%. Therefore a pure classifier has **no return MAE** until a return-size rule is defined. These probabilities are model outputs, not guaranteed calibrated chances.
''')
code('''
nonzero=y_train!=0
cat_classifier=CatBoostClassifier(loss_function="Logloss",**parameters)
cat_classifier.fit(X_train[nonzero],y_train[nonzero]>0)
logistic=make_pipeline(SimpleImputer(strategy="median"),StandardScaler(),LogisticRegression(C=1.,max_iter=2000,random_state=42))
logistic.fit(X_train[nonzero],y_train[nonzero]>0)
p_cat=cat_classifier.predict_proba(X_test)[:,1]
p_logistic=logistic.predict_proba(X_test)[:,1]
p_up=.925*p_cat+.075*p_logistic
print("First teaching blended up probability:",round(float(p_up[0]),4))
print("Probability alone does not define return size.")
''')
md(r'''
## 12. Self-learning CatBoost hybrid: retained base recipe
**Visible model:** Self-learning CatBoost hybrid. **Production:** `learning_dashboard.py`, `hybrid_feedback.py`, `cloud_feedback.py`.
$$p_{up}=.925p_{CatBoost}+.075p_{logistic}.$$
Calibration errors are actual return minus **10% raw regression output**. Let $G$ be global daily-median bias, $O_s$ stock ordinary median, $R_s$ stock recency-weighted median:
$$r_s=.10\hat y_{raw}+.45G+.55(.25O_s+.75R_s).$$
Recency weights $2^{-age/40}$ halve after 40 completed sessions. The weighted median is where sorted cumulative weight reaches half the total.

Opposite support is $p_{up}$ for a negative reference, otherwise $1-p_{up}$. Eligible reversal requires confidence ≥ its group/regime/volume threshold and magnitude within a calibration cap. Reverse to $-6r$; otherwise retain $r$ at 100% size.

**Direction labels below mean the proposed reversal:** a positive reference would reverse downward; a negative reference would reverse upward.

**Current threshold rules in order:** start .625/.625/.575 for low/middle/high stock volatility; hot SPY subtracts .025 outside low; high/calm downward subtracts .025; high/hot upward subtracts .05; high/hot high relative volume adds .025; low/calm downward subtracts .01; middle/calm upward adds .01; high/hot upward subtracts .01; high/hot upward with SPY 20-session return ≤−.005 subtracts another .025. Volatility/volume boundaries are fitted from training data. These retained research choices are not universal optimums.

Next cell isolates arithmetic using chosen example biases/threshold, not production fitting or live accuracy. The exact production decision function is in the appendix.
''')
code('''
raw=.008
global_bias=-.0002
ordinary=-.0001
recent=-.0003
reference=.10*raw+.45*global_bias+.55*(.25*ordinary+.75*recent)
cat_up,logistic_up=.30,.40
blended_up=.925*cat_up+.075*logistic_up
support=blended_up if reference<0 else 1-blended_up
example_threshold=.625
example_cap=.01
reverse=reference!=0 and support>=example_threshold and abs(reference)<=example_cap
final_return=-6*reference if reverse else reference
print("Reference:",f"{reference:+.4%}","Opposite support:",f"{support:.2%}")
print("Reverse:",reverse,"Final:",f"{final_return:+.4%}")
assert 2**(-40/40)==.5
''')
md(r'''
## 13. Peer-confirmed Ridge: another, different hybrid
**Production:** `peer_confirmed_ridge.py`.
1. Stock-specific Ridge (`alpha=100`) and L2 logistic classifiers.
2. Training terciles of 5-session volatility define low/middle/high groups. Matching-group training sessions get 2× weight; logistic `C` is .1/.4/.1.
3. Reference return $r_s=.10(raw_s+.75G+.25S_s)+shift_{stock,regime}$.
4. Standardized intraday move $z_s=clip(intraday_s/max(vol20_s,.002),-2,2)$.
5. Retained peers AAPL/MSFT/NVDA/JPM/XOM/JNJ, excluding target if present. An outside target uses this reference set; they are not automatically same-sector peers.
$$w_j=\frac1{vol_j}e^{a|z_j-median(z)|};\quad peer=\frac{\sum_jw_jz_j}{\sum_jw_j}.$$
$a=.45$ for calm SPY, .30 for hot. Inverse-volatility weighting and exponential weighting have different effects.
6. Use the target's own classifier probability, 55% opposite support and signed 50/50 own/peer confirmation. Reverse to $-6r$ only when confirmation exceeds its cutoff.

Here too, upward/downward mean proposed reversal direction, not the reference sign. Middle cutoffs −.15 upward / +.075 downward, overridden to −.175/+ .100 on calm days. Outside middle, calm downward cutoff −.25; otherwise 0. These confirmation scores are not return percentages.

All-stock support means an eligible stock can be prepared, not validated accuracy for every stock/period. Common history/peer availability can still block a forecast.
''')
code('# Exact current production reversal function, without storage/provider access.\n'+source('sp500_ml/peer_confirmed_ridge.py','apply_rule')+'''
reference=np.array([.001,-.001])
probability_up=np.array([.30,.70])
group=np.array([1,1]); hot=np.array([False,False])
own_z=np.array([-.2,.3]); peer_z=np.array([-.2,.3])
result,flipped,cutoff,support,confirmation=apply_rule(reference,probability_up,group,hot,own_z,peer_z)
print(pd.DataFrame(dict(reference=reference,support=support,confirmation=confirmation,cutoff=cutoff,flipped=flipped,final=result)))
assert np.all(flipped)
assert np.allclose(result,[-.006,.006])
''')
md(r'''
## 14. What “self-learning” means
CatBoost hybrid and Peer-confirmed Ridge use prospective **error-calibration learning**. They do not rewrite code or retrain trees after every wrong call.

Record the original base forecast/version before the outcome. After 20 completed common learning sessions, freeze a candidate correction:
$$c_s=clip(.45globalError+.55weightedMedian(stockErrors),-.0025,+.0025).$$
Shadow-test on 20 later completed common sessions. Promote only with strictly more correct directions AND strictly lower MAE than the active version on the same outcomes. Otherwise retain the active version. Pending outcomes excluded; both correct and wrong forecasts contribute. Corrections use original errors to avoid repeatedly stacking prior corrections.

Ridge/Gradient Boosting also have a separate weekly retraining worker (`auto_learning.py`), using a 60-outcome gate and additional baseline/block/bootstrap checks. It is not the same 20+20 correction scheme. Longer forecast periods need longer elapsed time to collect settled evidence. Passing a gate never guarantees later improvement.
''')
code('''
def score_predictions(actual,predicted):
    actual=np.asarray(actual,dtype=float)
    predicted=np.asarray(predicted,dtype=float)
    return dict(correct=int(np.sum(np.sign(actual)==np.sign(predicted))),mae=float(np.mean(np.abs(actual-predicted))))
actual=np.array([.01,-.02,.005,-.004])
active=np.array([.008,.002,.001,-.003])
candidate=np.array([.009,-.001,.002,-.004])
a=score_predictions(actual,active); b=score_predictions(actual,candidate)
promote=b['correct']>a['correct'] and b['mae']<a['mae']
print("Active:",a,"Candidate:",b,"Promote:",promote)
assert promote
print("Four-row arithmetic demo only; not eligible for the real 20-session gate.")
''')
md(r'''
## 15. Direction, MAE, trading wins and a fair comparison
$$DA=100\sum_i1[sign(\hat y_i)=sign(y_i)]/N;\quad MAE_{pp}=100\sum_i|y_i-\hat y_i|/N.$$
Specify zero policy. This teaching function compares signs including zero; classifier training excludes exact-zero labels. The no-change baseline has no up/down call, so direction accuracy is shown unavailable.

**Profitable trades:** wins after assumed costs / all simulated trades. Not direction accuracy: only selected trades count, and costs can turn a correct direction into a loss. **Compounded strategy return:** $\prod_i(1+r_{net,i})-1$, not sum of returns. A profitable-trade rate alone does not establish positive total return.

Worked MAE: errors 1.5, .5 and 1 pp average to 1 pp. Three correct directions out of four =75%, even if the wrong call loses more than the other three gain.

Below is a same-date **synthetic teaching comparison**. It is not a new production backtest and cannot support claims about real AAPL or the S&P 500. No CatBoost hybrid score is fabricated from incomplete reproduction of its recipe.
''')
code('''
print("Worked MAE:",np.mean([1.5,.5,1.]),"pp")
forecasts={"Zero-return baseline":np.zeros(len(test)),"Ridge":ridge_test,"Histogram boosting":boost_test,
    "Ridge/boosting teaching blend":plain_hybrid_test,"Raw pooled CatBoost":cat_test,"Bias-corrected pooled CatBoost":corrected_cat_test}
comparison=[]
for name,prediction in forecasts.items():
    scored=score_predictions(y_test,prediction)
    comparison.append({"Model (SYNTHETIC ONLY)":name,"MAE (pp)":100*scored['mae'],
        "Direction (%)":np.nan if name=="Zero-return baseline" else 100*scored['correct']/len(test)})
comparison=pd.DataFrame(comparison).sort_values("MAE (pp)")
print(comparison.to_string(index=False))
print("Classifier-only direction:",round(float(np.mean((p_cat>=.5)==(y_test.to_numpy()>0))*100),2),"%")
print("No classifier return MAE without a size rule.")
assert comparison['MAE (pp)'].notna().all()
''')
shot('03-saved-results-test-data','Saved predictions and individual result checking')
md(r'''
## 16. History chart, dates and incident annotations
`ForecastHistory.tsx` draws saved closes. Presets/custom dates change visible history. Overall visible change is $100(C_{last}/C_{first}-1)$.

Highest/lowest labels concern the displayed price scale/history; history start/end are the visible date range, not model training boundaries. A historical close-to-close change differs from a future open-to-close forecast target.

Incident braces group start/end events; individual checkboxes control lines/spans and gray text without moving label positions. Hover highlights and source arrows help inspection. An annotation does not establish causation. Catalog updates can discover old/new dates, but do not guarantee exhaustive world-event coverage or automatically make incidents model features.

**Live:** Max → 1Y → Custom; hover price/date; toggle one incident; open source. Invalid dates should produce guidance, not a misleading graph.
''')
code('''
first_close,last_close=100.,112.
change=100*(last_close/first_close-1)
print(f"Visible change: {change:+.2f}% → {'green' if change>0 else 'red' if change<0 else 'neutral'}")
assert abs(change-12)<1e-10
''')
md(r'''
## 17. Three specialists and the new disagreement explainer
These are **rules-based research specialists**, not external LLM calls. This workflow does not train or alter the forecast model.

| Specialist | Evidence | Meaning |
|---|---|---|
| Technical | Completed Yahoo price/volume | Recent trading trends/indicators |
| Fundamental | SEC Company Facts | Comparable reported operating/financial performance |
| Disclosure sentiment | SEC current reports/exhibits | Recognized directional language in sampled announcements |

Technical: $trend=.5sign(C-SMA20)+.5sign(SMA20-SMA50)$;
$$score=clip(.45trend+.35clip(return20/.10,-1,1)+.20(RSI-50)/50,-1,1).$$
RSI uses 14-period exponentially smoothed gains/losses: $100-100/(1+avgGain/avgLoss)$, handling flat/zero-loss cases. SMA is the mean of completed observed closes. Example: close above SMA20 above SMA50 gives trend +1.

Fundamental examples: revenue growth $Revenue_{new}/Revenue_{old}-1$ and net margin $NetIncome/Revenue$. Signals use metric-specific thresholds and compatible annual/discrete-quarter periods. Score is the mean of eligible measure signals; stale/insufficient data can withhold it. It is not an average of unrelated raw ratios.

Sentiment: signed recognized directional matches / match count, with negation, uncertainty and coverage rules. No usable directional text means insufficient evidence, not fabricated neutrality. Filing text is not all news or investor sentiment.

**Combined rule:** all three need usable finite scores and coverage/confidence ≥.25. Positive: two scores ≥+.25 and none ≤−.25. Negative: symmetric. Otherwise Neutral; missing coverage: Insufficient evidence. Scores are not probabilities/returns.

**Explainer:** original summary + direction + lens for each role; clear verdict reason; expandable voting/horizon explanation. It distinguishes opposing evidence from neutral scores and missing evidence. Different time windows are possible reasons, not proven causes. The mean score does not override opposition.
''')
code('import math\nROLES=("technical","fundamental","sentiment")\n# Exact current production consensus logic.\n'+source('sp500_ml/analysis_team.py','_number')+'\n\n'+source('sp500_ml/analysis_team.py','combine_reports')+'''
def example_report(role,value,confidence=.75):
    return dict(agent=role,status="ok",score=value,confidence=confidence)
conflict=[example_report("technical",.8),example_report("fundamental",-.5),example_report("sentiment",.4)]
print(combine_reports(conflict))
assert combine_reports(conflict)['label']=='Neutral'
assert combine_reports(conflict)['disagreement']
assert combine_reports(conflict[:2])['label']=='Insufficient evidence'
assert combine_reports([example_report(r,.6) for r in ROLES])['label']=='Positive'
print("PASS: conflict, missing evidence and agreement")
''')
shot('02-disagreement-test-data','Three perspectives and disagreement explanation')
md(r'''
## 18. Historical declines, rise investigation and investment risk
These answer different questions:
- `risk.py`: past peak-to-trough declines/recoveries.
- `spikes.py`, `spike_anomalies.py`: unusual historical rise signals from price/volume/SPY. Later outcomes are historical context, not original signal inputs. Not a manipulation detector.
- `investment_risk.py`: current cross-stock historical-risk comparison. SEC financial health is separate.

For simple returns $r_t=C_t/C_{t-1}-1$:
$$volatility=std_{sample}(r)\sqrt{252};\quad drawdown_t=C_t/\max_{u\le t}C_u-1.$$
Maximum drawdown loss $=-min(drawdown_t)$. Tail loss is the nonnegative negative mean of returns at/below the observed fifth percentile. Beta $=Cov(stock,SPY)/Var(SPY)$. Liquidity proxy =median adjusted close × volume over 20 recent sessions.

Risk factors map to 0–100 and are clipped. Endpoints: volatility 15–60%, drawdown 10–60%, tail loss 2–8%, absolute beta .5–2. Liquidity maps logarithmically from $100m (lower risk) to $1m (higher). Weights 25%/25%/25%/15%/10% for volatility/drawdown/tail/liquidity/beta. Bands Lower <33, Moderate 33–<67, Higher ≥67.

These are project policy assumptions, not calibrated loss probabilities. Factors overlap. Required 1/3/5-year windows have 253/757/1261 closes. Missing closes/SPY/volume, short history or staleness can suppress the score. Unknown is not safe. Past drawdown is not tomorrow's worst-case loss.
''')
code('''
closes=pd.Series([100.,110.,88.,96.8,101.64])
returns=closes.pct_change().dropna()
drawdown=closes/closes.cummax()-1
loss=-drawdown.min()
volatility=returns.std(ddof=1)*np.sqrt(252)
tail=returns[returns<=returns.quantile(.05)]
tail_loss=max(0,-tail.mean())
print(f"Maximum drawdown: {loss:.1%}; annualized volatility: {volatility:.1%}; tail loss: {tail_loss:.1%}")
print("Tiny teaching sample only; inadequate for an actual investment-risk score.")
assert abs(loss-.20)<1e-12
plt.figure(figsize=(8,3))
plt.plot(drawdown.index,drawdown*100,marker='o')
plt.title('Teaching drawdown: loss below the running closing-price peak')
plt.xlabel('Observation');plt.ylabel('Drawdown (%)');plt.grid(alpha=.25);plt.show()
''')
shot('08-historical-risk-test-data','Historical risk and measured decline information')
md(r'''
## 19. Portfolio valuation and chart interaction
`portfolio.py` validates holdings and values all positions on a **common saved completed close**, not a mixture of different quote dates.
$$cost_s=q_s a_s;\quad value_s=q_s C_s;\quad P/L_s=value_s-cost_s.$$
$$return_s=100(value_s/cost_s-1);\quad weight_s=100value_s/totalValue.$$
Effective holdings $=1/\sum_s(weight_s/100)^2$: concentration by value, not ticker count or independent risk. Zero average cost has no defined percentage return.

Allocation/sector donuts show weights. Bars compare cost/current value. Bubbles show return on x, weight on y and value-related size. Price lines show purchase-onward history, with “Start at 100” normalization $100C_t/C_{purchase}$. Hover links stock highlights/labels across views; selecting start date/end label holds inspection on one stock, backgrounds remain subdued; leaving clears selection.

Excluded: cash, fees, dividends, taxes. Estimated purchase prices are marked approximations, not actual broker fills.
''')
code('''
holdings=pd.DataFrame(dict(stock=['AAPL','JNJ'],shares=[10.,5.],average=[100.,200.],close=[120.,180.]))
holdings['cost']=holdings.shares*holdings.average
holdings['value']=holdings.shares*holdings.close
holdings['profit_loss']=holdings.value-holdings.cost
holdings['return_percent']=100*(holdings.value/holdings.cost-1)
holdings['weight_percent']=100*holdings.value/holdings.value.sum()
effective=1/np.sum((holdings.weight_percent/100)**2)
print(holdings.to_string(index=False))
print('Total value:',holdings.value.sum(),'P/L:',holdings.profit_loss.sum(),'Effective holdings:',round(effective,3))
assert holdings.value.sum()==2100
assert abs(holdings.weight_percent.sum()-100)<1e-10
''')
shot('06-portfolio-test-data','Portfolio value and purchase-onward price lines')
shot('09-portfolio-bubbles-test-data','Portfolio return versus weight bubbles')
md(r'''
## 20. What-if simulation and PDF exports
Trade rows apply **in listed order** at a common saved close to a copy. They do not place real orders or replace entered holdings.

Buy: new shares =old+bought; new average cost =(old cost+buy value)/new shares.
Sell: sale value =sold shares × saved price; realized P/L =sold shares × (saved price−average cost). Overselling is rejected. Buy/sell/both markers describe scenario actions; stock colors still identify stocks. A cash-flow summary is not a full cash-account feature.

Download analysis and simulation separately. `portfolioPdf.ts` captures displayed report/charts, targets two charts per chart page and retains percentages/labels; additional price-detail tables can have their own pagination. Check complete stock names, dates and readable bubbles, not just whether a file exists.
''')
code('''
old_shares,average_cost=10,100.
bought,buy_price=2,120.
new_shares=old_shares+bought
new_average=(old_shares*average_cost+bought*buy_price)/new_shares
sold,sell_price=3,130.
realized=sold*(sell_price-new_average)
print('After buy:',new_shares,'shares, average',round(new_average,2))
print('After sell:',new_shares-sold,'shares, realized P/L',round(realized,2))
assert old_shares==10
''')
shot('07-simulation-test-data','What-if simulation result')
md(r'''
### Additional analysis inside these features
**Why did this incline/decline happen?** `MoveReasoning.tsx` → `move_reasoning.py` compares the event interval with SPY/sector returns and retrieves dated supporting sources. Return excess is stock return minus benchmark return, expressed in percentage points. It separates measured movement from possible catalysts and coverage gaps. Source timing/relationships matter; the system cannot prove causality from headlines.

**Is this simulated trade a good decision?** `TradeDecision.tsx` → `portfolio_decision.py::assess_trade` explains position balance before/after, largest position and effective holdings, with explicit cautions. The 30% position-review threshold is an app policy, not a legal or universal optimum. Available cash, costs, suitability and correlations are not fully assessed. This is not the removed standalone Trade impact summary panel.

Its **Market performance** tab (`TradeMarketPerformance.tsx`) compares trailing saved stock/SPY returns and drawdown/volatility on matching dates; mismatched dates are labelled. **Sentiment & news** (`TradeNewsContext.tsx`) loads dated news and the disclosure specialist separately. Neither tab silently changes the balance verdict. Missing provider evidence stays unavailable.

These detail views are additional current features. The simplified screenshot fixture may omit an assessment object; demonstrate this part in the actual prepared app when its data is available.
''')
md('''
## 21. Data sources, freshness and controls
| Source/service | Collected/handled information | Why/where used |
|---|---|---|
| Yahoo via yfinance | Adjusted daily OHLCV; market/sector histories | Features, charts, portfolio, risk, outcome settlement |
| Wikipedia | Current constituent directory/names/sectors | Search/universe; not historical membership |
| SEC | Point-in-time financial facts and filed announcements | Financial inputs/research; filing can follow the business event |
| News/incident collectors | Context with dates and source links | Inspection/annotations; not all current news is historical model input |
| Clerk | Identity/token verification | Sign-in and request authentication |
| Convex | Persistent shared datasets and private records | Reusable inputs, artifacts, user ownership, job state |

Green status means checked freshness conditions are met, not proof of correct data. Yellow means updates/uncertainty. Data status explains source use. Due-work planning skips current items; checkpoints preserve completed steps; restart resumes eligible work. Pause/stop can wait for an in-flight operation/checkpoint. Provider limits can still cause failures. ETA is estimated from observed progress, not a deadline.

Automatic/manual mode is selectable. Failed updates should retain usable saved inputs and expose failure rather than fabricate new values. During the live demo update one ticker/source, not the full universe. Pause → Resume → Stop; restart to inspect checkpoint recovery.
''')
shot('05-data-status-test-data','Data update status and controls')
md('''
## 22. Saved results, notifications and privacy
Saved forecasts bind ticker, target dates, selected model/version and prediction to the authenticated owner. Outcomes settle only after target completion and saved-price/timing requirements. Future targets remain Pending.

Reconciliation creates account-specific in-app notices for newly confirmed results without duplicate events. Optional Resend email needs backend credentials, sender configuration, contact verification and opt-in. Six-digit codes expire after ten minutes, permit five attempts, have a one-minute resend cooldown and a daily account cap. Codes are stored as digests. Provider acceptance does not confirm delivery. No notebook cell sends email.

The bell is hidden on its own page. One result card can expand without stretching its neighbour. Historical performance and learning progress are separate because they measure different things.

Server authentication, owner checks, bounded requests, server-only credentials, rejected credential-bearing redirects and private response headers protect specific boundaries. Passing tests does not prove perfect security. Use real account/provider tests separately and never display credentials to the audience.
''')
shot('04-notifications-test-data','Notification inbox and delivery preferences')
md('''
## 23. Actual production source: connect the explanation to code
These snapshots are copied from the current project when this notebook is generated. Read the referenced full files in VS Code for imports, helpers, validation and surrounding call flow. The smaller teaching cells do not replace production code. Secrets and user data are not included.

| Question | Follow this call path in VS Code |
|---|---|
| Where does a forecast request go? | `App.tsx` search → `/api/prices/refresh` → `/api/state` → `/api/action/train` if needed → selected adapter → `/api/predictions` |
| Where are features created? | `features.py::build_features` → `feature_names.py` → model training |
| Where is the model chosen? | `models.py::_new_model` or peer/CatBoost adapter branches in `training.py` |
| Why did a specialist vote that way? | `analysis_team.py::_collect` → role's `analyze_*` → evidence → `combine_reports` → explainer |
| Why did portfolio value change? | `portfolio.py::analyze`/`simulate` → common prices → `_value` → chart props |
| How is risk calculated? | `investment_risk.py::evaluate_risk` → completeness → factors → weighted score |
| Where is ownership enforced? | API auth → Convex functions/schema → owner-scoped records |

Use Ctrl+P to open a file, then Ctrl+Shift+O to find the function. Explain one small function first, then show how it is called. Do not try to read the entire repository line by line during a 20-minute demonstration.
''')
for path,name,explanation in [
('sp500_ml/models.py','_new_model','Creates the single-stock models. Peer/CatBoost models use their own adapters.'),
('sp500_ml/hybrid.py','HybridRegressor','Chronological calibration, blend selection, refitting and prediction.'),
('sp500_ml/hybrid_feedback.py','base_forecast','Exact retained CatBoost/logistic confidence overlays and return-size decision.'),
('sp500_ml/analysis_team.py','_explain_disagreement','New deterministic explanation of original votes, findings and limitations.'),
('sp500_ml/portfolio.py','_value','Position values, weights, concentration and total results.'),
('sp500_ml/horizons.py','purge_sessions','At least five sessions, increasing for longer targets.')]:
    md('### `'+path+'::'+name+'`\n'+explanation+'\n```python\n'+source(path,name)+'\n```')
md(r'''
## 24. Live tests of the actual project: VS Code PowerShell
These test the installed project, unlike the generated teaching panel above. The browser suite runs real React components with fixture API responses and mock authentication in a temporary build. It does not test actual sign-in/email/market-provider availability or live model accuracy.

```powershell
cd "C:\Stock Intelligence Project"
# Specialists, consensus, disagreement and collector logic with fixed evidence
.\.venv\Scripts\python.exe -B -m unittest tests.test_analysis_team tests.test_technical_agent tests.test_fundamental_agent tests.test_sentiment_agent
# Reversal rules, correction gates, portfolio/risk arithmetic
.\.venv\Scripts\python.exe -B -m unittest tests.test_peer_confirmed_ridge tests.test_hybrid_feedback tests.test_portfolio tests.test_investment_risk
# Frontend calculation/control helpers
node --experimental-strip-types --test tests/*.test.mjs frontend/src/*.test.mjs
# Lint and compile
npm run lint --prefix frontend
npm run build --prefix frontend
# Real interface, isolated fixtures: controls, new explainer, layouts, exports
.\.venv\Scripts\python.exe -B -c "import runpy,sys; sys.argv=['tests/risk_browser_smoke.py','--tabs']; runpy.run_path('tests/risk_browser_smoke.py',run_name='__main__')"
```
The browser test needs Edge and the existing project test dependencies. Run before presenting and retain the actual output. Dependency/environment changes can affect results. A unit-test pass is not live stock-prediction accuracy.

### Manual live test card
| Scenario | Action | Expected / recovery |
|---|---|---|
| Prepared search | AAPL, one model, one session | Correct explicit model/date; progress if preparation needed |
| Model/period change | Change each selector | Current and saved forecast reflect selection |
| Future target | Check saved future result | Pending; no invented actual price |
| Conflicting specialists | Run actual analysis; use labelled fixture only if needed | Opposing usable evidence explains Neutral |
| Missing specialist | Run fixed unit test | Insufficient evidence, not invented neutrality |
| Invalid custom dates | Start after end | Helpful validation, no misleading chart |
| Portfolio | AAPL 10 shares at $100; JNJ 5 at $200 | Common saved-close valuation; real totals differ from toy example |
| Simulation | Buy, sell, then try oversell | Copy changes; entered holdings preserved; oversell rejected |
| PDF export | Download both | Separate complete reports; inspect pages/labels |
| Update restart | Pause/resume/stop; restart backend | Checkpoint continuity; provider failure shown |
| Account isolation | Sign out/use another account | Private saved results not shared |
| Keyboard/mobile/theme | Tab/arrows, narrow screen, theme | Reachable controls, legible labels, no overflow |
| Provider unavailable | Show actual failure/saved state | Explain fallback; do not silently call it current live data |

### New-user usability trial
Ask someone unfamiliar with the app, without coaching: find Apple, explain the forecast period, distinguish MAE from direction, interpret Neutral, simulate a buy, export a report and check data freshness. Record success, time and confusion. Improve wording where they hesitate. One user's success is feedback, not proof that every user understands the app.
''')
md('''
## 25. Likely professor questions
**Why multiple models?** Different assumptions; compare on identical later dates. Complexity is not proof of better results.

**Why no classifier MAE?** Direction probability has no return size. Define a numerical forecast first.

**Why chronological splits?** Random splits can leak future regimes and overlapping targets. Purging protects time boundaries.

**Does self-learning guarantee improvement?** No. Candidates must pass later gates; later markets can still differ. Calibration learning and full retraining are different.

**Are agents ChatGPT?** Current three-specialist analysis is rules-based and does not call an external language model.

**Why Neutral despite positive mean?** Opposing evidence blocks a directional consensus. Mean evidence is not the voting rule.

**Does all-stock support mean all-stock validated accuracy?** No; processing eligibility and measured predictive performance are different.

**Are incidents causes?** They are sourced context; overlap is not proof of causation.

**Is historical performance fresh evidence?** Not after repeated rule selection on those dates. Forward outcomes are separate.

**Does the simulator trade?** No real brokerage orders are submitted.

**What needs internet?** Real authentication, Convex, data sources and optional email. Examples/screenshots work after libraries are installed.

**What if the internet fails?** Show the actual unavailable/saved state, then clearly labelled notebook examples and fixture tests.

## 26. Final checklist
- Upload/run the notebook once before Friday.
- Start both local servers, sign in privately and prepare one ticker/model/period.
- Keep source, units, date and selected model visible.
- Explain a small calculation before the production function.
- Demonstrate both success and a controlled error.
- Export/inspect both PDFs as fallbacks.
- Never project keys or personal contacts.
- Clearly label synthetic, fixture, historical and prospective evidence.
- Do not promise perfect security, no errors, universal accuracy or profit.
''')
from beginner_notebook import simplify
cells = simplify(cells)

for i,cell in enumerate(cells):
    cell['id']=hashlib.sha256((str(i)+''.join(cell['source'])[:100]).encode()).hexdigest()[:12]
notebook=dict(cells=cells,metadata={'colab':{'name':'Stock_Intelligence_Professor_Walkthrough.ipynb','provenance':[]},'kernelspec':{'display_name':'Python 3','language':'python','name':'python3'},'language_info':{'name':'python','version':'3.12'}},nbformat=4,nbformat_minor=5)
path=OUT/'Stock_Intelligence_Professor_Walkthrough.ipynb'
path.write_text(json.dumps(notebook,ensure_ascii=False,indent=1),encoding='utf-8')
print('Created',path,'with',len(cells),'cells;',sum(c['cell_type']=='code' for c in cells),'code cells')
