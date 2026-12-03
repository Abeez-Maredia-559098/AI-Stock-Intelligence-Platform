from pathlib import Path
r=Path('C:/S-P500_AI-main')
def edit(name,fn):
 p=r/name;s=p.read_text(encoding='utf-8');p.write_text(fn(s),encoding='utf-8')
def peer(s):
 s=s.replace('    if target != "open_to_close":\n        raise ValueError("Peer-confirmed Ridge supports the next-session forecast period only.")','    from .models import MODEL_TARGETS\n    if target not in MODEL_TARGETS:\n        raise ValueError("Choose a supported forecast period.")')
 s=s.replace('def fit_panel(rows, calibration_start, signal_date):','def fit_panel(rows, calibration_start, signal_date, target="open_to_close"):')
 s=s.replace('    label = MODEL_TARGET_COLUMNS["open_to_close"]\n    end = target_date_column("open_to_close")','    label = MODEL_TARGET_COLUMNS[target]\n    end = target_date_column(target)')
 s=s.replace('    model = fit_panel(rows, dates[-61], signal)','''    from .models import MODEL_TARGET_COLUMNS
    from .horizons import target_date_column
    settled=rows.dropna(subset=[MODEL_TARGET_COLUMNS[target],target_date_column(target)])
    settled=settled[settled[target_date_column(target)]<signal]
    eligible=sorted(settled.index.unique())
    if len(eligible)<160:raise ValueError("Need at least 160 settled signal sessions for this forecast period.")
    cutoff=dates[-61] if target=="open_to_close" else eligible[-60]
    model = fit_panel(rows, cutoff, signal, target)''')
 s=s.replace('evaluation_note=(NOTE if ticker in SYMBOLS else','evaluation_note=("Horizon-specific adaptation of the retained peer rule. Accuracy and MAE are not established for this period." if target!="open_to_close" else NOTE if ticker in SYMBOLS else')
 s=s.replace('if ticker in SYMBOLS else [])','if ticker in SYMBOLS and target=="open_to_close" else [])')
 return s
edit('sp500_ml/peer_confirmed_ridge.py',peer)
def feedback(s):
 s=s.replace('from .horizons import target_date_column','from .horizons import target_date_column, horizon')
 s=s.replace('from .sessions import utc_now, validate_signal_time, execution_window','from .sessions import utc_now, validate_signal_time, execution_window, _calendar')
 s=s.replace('def fit_base(frames, tickers, now=None):','def fit_base(frames, tickers, now=None, target=TARGET):')
 s=s.replace('    now = pd.Timestamp(now if now is not None else utc_now())','    LABEL=MODEL_TARGET_COLUMNS[target];END=target_date_column(target)\n    now = pd.Timestamp(now if now is not None else utc_now())',1)
 s=s.replace('bundle = dict(version=VERSION, reg=reg','bundle = dict(version=VERSION, target_key=target, reg=reg')
 s=s.replace('def record(db, forecasts, signal, now, expected_tickers):','def record(db, forecasts, signal, now, expected_tickers, target=TARGET):')
 s=s.replace('    execution = validate_signal_time(signal, now)','    entry = validate_signal_time(signal, now)\n    execution = _calendar(entry.year).session_offset(entry,horizon(target)-1)',1)
 s=s.replace('def settle(db, frames, now):','def settle(db, frames, now, target=TARGET):\n    LABEL=MODEL_TARGET_COLUMNS[target];END=target_date_column(target)')
 s=s.replace('"settled_forecasts":settle(db,frames,now)','"settled_forecasts":settle(db,frames,now,bundle.get("target_key",TARGET))')
 s=s.replace('record(db,forecasts,signal,now,tickers)','record(db,forecasts,signal,now,tickers,bundle.get("target_key",TARGET))')
 s=s.replace('    parser.add_argument("--tickers",','    parser.add_argument("--target",choices=list(MODEL_TARGET_COLUMNS),default=TARGET)\n    parser.add_argument("--tickers",')
 s=s.replace('bundle=fit_base(_load(tickers),tickers)','bundle=fit_base(_load(tickers),tickers,target=args.target)')
 return s
edit('sp500_ml/hybrid_feedback.py',feedback)
def dashboard(s):
 s=s.replace('from .catboost_dashboard import validate_selection as validate','from .peer_confirmed_ridge import validate_selection as validate')
 s=s.replace('bundle = feedback.fit_base(_load(symbols), symbols)','bundle = feedback.fit_base(_load(symbols), symbols, target=target)')
 start=s.index('    suffix="_self_learning_catboost_open_to_close_manifest.json"');end=s.index('    return reports',start)
 s=s[:start]+'''    from .models import MODEL_TARGETS
    reports=[]
    refreshed=set()
    for target in MODEL_TARGETS:
        suffix=f"_self_learning_catboost_{target}_manifest.json"
        for manifest in MODEL_DIR.glob("*"+suffix):
            if not manifest.name.endswith(suffix):continue
            ticker=manifest.name.removesuffix(suffix)
            try:
                if ticker not in refreshed:refresh_prices(ticker);refreshed.add(ticker)
                record,_,_=predict(ticker,target)
                reports.append({"ticker":ticker,"target_key":target,**record["self_learning"]})
            except Exception:
                logging.getLogger(__name__).exception("Could not update retained hybrid feedback for %s %s",ticker,target)
'''+s[end:]
 return s
edit('sp500_ml/learning_dashboard.py',dashboard)
def app(s):
 s=s.replace('if (modelType === "peer_confirmed_ridge" || modelType === "self_learning_catboost") return "open_to_close"; ','')
 s=s.replace('      if ((selectedModel === "peer_confirmed_ridge" || selectedModel === "self_learning_catboost") && selectedPeriod !== "open_to_close")\n        throw new Error("This model supports all listed S&P 500 stocks for the next-session period. Choose another model for longer periods.");\n','')
 s=s.replace('              if (next === "peer_confirmed_ridge" || next === "self_learning_catboost") setPeriod("open_to_close");\n','')
 s=s.replace('All listed S&P 500 stocks · Next session only','All listed S&P 500 stocks · All forecast periods').replace('All listed S&P 500 stocks Â· Next session only','All listed S&P 500 stocks · All forecast periods')
 s=s.replace(' disabled={(modelType === "peer_confirmed_ridge" || modelType === "self_learning_catboost") && period.key !== "open_to_close"}','')
 return s
edit('frontend/src/App.tsx',app)
for name in ['sp500_ml/peer_confirmed_ridge.py','sp500_ml/hybrid_feedback.py','sp500_ml/learning_dashboard.py']:
 compile((r/name).read_text(encoding='utf-8'),name,'exec')
print('Horizon-specific training, settlement and frontend period selection connected')
