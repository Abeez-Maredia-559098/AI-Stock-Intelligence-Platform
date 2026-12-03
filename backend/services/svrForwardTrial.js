const {atomicJson}=require('./atomicJson');
const {horizonDays,horizonKey,modelSuffix,withTargets}=require('./forecastHorizons');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { spawn } = require('child_process');
const ROOT = path.join(__dirname, '../svr-forward-trial');
const METHODS = ['svr', 'market', 'zero_return'];
function loadUniverse() {
  const { DatabaseSync } = require('node:sqlite');
  const file = path.resolve(__dirname, '..', process.env.SQLITE_PATH || 'storage/stock-intelligence.sqlite');
  const db = new DatabaseSync(file, { readOnly: true });
  try { return db.prepare('SELECT m.symbol,c.company FROM sp500_members m LEFT JOIN companies c ON c.symbol=m.symbol ORDER BY m.symbol').all(); } finally { db.close(); }
}
const POLICY = { C: .5, epsilon: .1, kernel: 'rbf', gamma: 'scale', maxTrainRows: 1260, retrain: 'quarterly', features: 'existing seven market features', selection: 'SVR chosen before prospective results; no tuning' };
const quarter = date => `${date.slice(0,4)}Q${Math.ceil(Number(date.slice(5,7))/3)}`;
function marketClock(time) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(time).map(p=>[p.type,p.value]));
  return {date:`${parts.year}-${parts.month}-${parts.day}`,hour:Number(parts.hour)};
}
function recordingWindow(date,time) {
  const following=new Date(date+'T00:00:00Z');following.setUTCDate(following.getUTCDate()+1);
  const clock=marketClock(time);
  return (clock.date===date&&clock.hour>=18)||(clock.date===following.toISOString().slice(0,10)&&clock.hour<12);
}
function rbf(model, features) {
  const x = features.map((v,i) => (v-model.mean[i])/model.scale[i]);
  const result = model.intercept + model.support.reduce((sum,row,i) => sum + model.dual[i]*Math.exp(-model.gamma*row.reduce((s,v,j) => s+(v-x[j])**2,0)),0);
  if (!Number.isFinite(result)) throw new Error('Invalid SVR prediction.');
  return result;
}
function fitPython(data) {
  return new Promise((resolve,reject) => {
    const python = process.env.SVR_PYTHON || path.join(__dirname,'../.svr-venv/Scripts/python.exe');
    const child = spawn(python,[path.join(__dirname,'../scripts/fitSvr.py')],{windowsHide:true,stdio:['pipe','pipe','pipe']});
    let output='',error='';
    const timer=setTimeout(()=>{child.kill();reject(new Error('SVR fitting timed out.'));},120000);
    child.stdout.on('data',chunk=>output+=chunk); child.stderr.on('data',chunk=>error+=chunk);
    child.stdin.on('error',()=>{});
    child.on('error',()=>{clearTimeout(timer);reject(new Error('SVR Python is unavailable. Complete the Python setup in INSTALL.md.'));});
    child.on('close',code=>{clearTimeout(timer);if(code!==0)return reject(new Error('SVR fitting failed: '+error.slice(-700)));try{resolve(JSON.parse(output));}catch(e){reject(new Error('Invalid SVR fitting response.'));}});
    child.stdin.end(JSON.stringify(data));
  });
}
function createTrial(deps = {}) {
  const days=horizonDays(deps.horizonDays||1);
  const root=deps.root || (days===1?ROOT:path.join(ROOT,'five-day')), file=path.join(root,'trial.json');
  const history=deps.history || (symbol=>require('../ml/trainModel').loadHistory(symbol,null));
  const build=deps.build || ((rows)=>require('./featureEngineering').buildFeatureRows(rows,{includeOsint:false}));
  const predict=deps.predict || ((symbol,method)=>require('../ml/predict').predictNextDay(symbol,method,{horizonDays:days}));
  const identity=deps.identity || ((symbol,method)=>{
    const dir=path.join(__dirname,'../models',`${symbol}-${method}${modelSuffix(days)}`);
    const metadata=fs.readFileSync(path.join(dir,'metadata.json'));
    const weights=fs.readFileSync(path.join(dir,'weights.json'));
    return {trainedUntil:JSON.parse(metadata).trainedUntil || JSON.parse(metadata).trained_until || null,sha256:crypto.createHash('sha256').update(metadata).update(weights).digest('hex')};
  });
  const fit=deps.fit || fitPython, now=deps.now || (()=>new Date());
  const universe=deps.universe || loadUniverse;
  let busy=false,activeState=null;
  function members() { const stocks=universe();if(!Array.isArray(stocks)||stocks.some(s=>!s.symbol||! /^[A-Z0-9.-]{1,15}$/.test(s.symbol)))throw new Error('Invalid imported stock universe.');return stocks; }
  const fresh=()=>({version:1,enabled:false,startedAt:null,policy:{...POLICY,horizonDays:days},records:[],models:{},status:[],lastCheckedAt:null});
  function read(){return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):fresh();}
  function save(state){atomicJson(file,state);}
  function summary(state,selected='AAPL') {
    const imported=members(), bySymbol=new Map(imported.map(s=>[s.symbol,s]));
    for(const record of state.records)if(!bySymbol.has(record.symbol))bySymbol.set(record.symbol,{symbol:record.symbol,company:null,archived:true});
    const stocks=[...bySymbol.values()].sort((a,b)=>a.symbol.localeCompare(b.symbol)).map(({symbol,company,archived})=>{
      const rows=state.records.filter(r=>r.symbol===symbol),evaluated=rows.filter(r=>r.outcome&&METHODS.every(m=>Number.isFinite(r.forecasts[m]?.returnPct)));
      const scores=Object.fromEntries(METHODS.map(method=>{
        const errors=evaluated.map(r=>r.forecasts[method].returnPct-r.outcome.returnPct);
        return [method,{count:errors.length,mae:errors.length?errors.reduce((s,e)=>s+Math.abs(e),0)/errors.length:null,rmse:errors.length?Math.sqrt(errors.reduce((s,e)=>s+e*e,0)/errors.length):null,directionalAccuracy:errors.length?100*evaluated.filter(r=>Math.sign(r.forecasts[method].returnPct)===Math.sign(r.outcome.returnPct)).length/errors.length:null}];
      }));
      return {symbol,company,archived:!!archived,pending:rows.filter(r=>!r.outcome).length,scores,alwaysUpAccuracy:evaluated.length?100*evaluated.filter(r=>r.outcome.returnPct>0).length/evaluated.length:null,records:symbol===selected?rows.slice(-60).reverse():[]};
    });
    return {horizonDays:days,horizon:horizonKey(days),enabled:state.enabled,startedAt:state.startedAt,lastCheckedAt:state.lastCheckedAt,busy,marketSync:deps.universe?null:require('./svrMarketSync').status(),universeCount:imported.length,progress:state.progress||null,policy:state.policy,status:state.status,stocks};
  }
  async function run() {
    if(!deps.universe && require("./svrMarketSync").status().running){const e=new Error("All-stock prices are syncing. Trial checks will follow when syncing finishes.");e.status=409;throw e;}
    if(busy){const e=new Error('An SVR trial check is already running.');e.status=409;throw e;}
    busy=true;
    try {
      const state=read();if(!state.enabled)return summary(state);activeState=state;
      state.status=[];
      const stocks=members();if(!stocks.length)throw new Error('Import the S&P 500 company list before starting the trial.');
      state.progress={total:stocks.length,processed:0,current:null};save(state);
      for(const {symbol} of stocks) {
        // SQLite promises can resolve without yielding; keep HTTP requests responsive.
        await new Promise(resolve=>setImmediate(resolve));
        if(!state.enabled)break;
        state.progress.current=symbol;save(state);
        try {
          const today=now().toISOString().slice(0,10);
          const clock=marketClock(now());
          const rows=(await history(symbol)).filter(r=>r.date<clock.date||(r.date===clock.date&&clock.hour>=18));
          if(rows.some((r,i)=>i&&r.date<=rows[i-1].date))throw new Error('Price dates are duplicated or unordered.');
          // Evaluate only forecasts already stored by this trial; never create historical forecasts.
          for(const record of state.records.filter(r=>r.symbol===symbol&&!r.outcome)) {
            const quality=days===5?require('./marketSessions').checkHorizon(record.asOfDate,rows,rows.at(-1)?.date||'',5):null;
            if(quality&&quality.status!=='ready'){record.quality=quality;continue;}
            const next=days===5?rows.find(row=>row.date===quality.targetDate):rows.find(row=>row.date>record.asOfDate);
            if(quality)record.quality=quality;
            if(next&&Number.isFinite(next.close)&&next.close>0)record.outcome={date:next.date,close:next.close,returnPct:100*(next.close/record.baseClose-1),evaluatedAt:now().toISOString()};
          }
          save(state);
          const latest=rows.at(-1);if(!latest)throw new Error('No completed market close is stored.');
          if(state.records.some(r=>r.symbol===symbol&&r.asOfDate===latest.date)){state.status.push({symbol,message:'Forecast already recorded; first values preserved.'});save(state);continue;}
          if((Date.parse(today)-Date.parse(latest.date))/86400000>5)throw new Error('Latest market close is stale. Sync market data first.');
          if(!recordingWindow(latest.date,now()))throw new Error('Waiting for a recording window: sync todayâ€™s completed close after 18:00 New York time, or check the following morning before noon.');
          // Market model must also see this latest completed close, not a same-day partial row.
          const all=await history(symbol);
          if(all.at(-1)?.date!==latest.date)throw new Error('A newer unfinished price row is stored. Wait until after 18:00 New York time and sync the completed close.');
          identity(symbol,'market'); // Fail early if no saved market-only model exists.
          const features=days===1?build(rows):withTargets(build(rows),rows,days),current=features.at(-1);
          if(current?.date!==latest.date||current.features.length!==7||!current.features.every(Number.isFinite))throw new Error('Seven-feature input is unavailable.');
          const nextDates=new Map(rows.slice(0,-days).map((r,i)=>[r.date,rows[i+days].date]));
          const train=features.filter(r=>Number.isFinite(r.target)&&nextDates.get(r.date)<latest.date).slice(-1260);
          if(train.length<1000)throw new Error('At least 1,000 earlier training samples are required.');
          const modelFile=path.join(root,'models',symbol+'.json');
          let model=fs.existsSync(modelFile)?JSON.parse(fs.readFileSync(modelFile,'utf8')):state.models[symbol];
          if(!model||model.quarter!==quarter(latest.date)) {
            const payload={features:train.map(r=>r.features),targets:train.map(r=>r.target)};
            const fitted=await fit(payload);
            model={...fitted,horizonDays:days,quarter:quarter(latest.date),trainedAt:now().toISOString(),trainedTargetThrough:nextDates.get(train.at(-1).date),inputSha256:crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex')};
            atomicJson(modelFile,model);
            delete state.models[symbol];save(state);
          }
          if(!state.enabled)break;
          const forecasts={svr:{returnPct:rbf(model,current.features)},zero_return:{returnPct:0}};
          for(const method of ['market']) {
            const before=identity(symbol,method);
            if(before.trainedUntil && before.trainedUntil>latest.date)throw new Error('Market model was trained beyond the forecast date.');
            const response=await predict(symbol,method);
            if(days===5&&response.horizonDays!==5)throw new Error('Market model response has the wrong forecast horizon.');
            if(response.asOfDate!==latest.date||!Number.isFinite(response.currentClose)||!Number.isFinite(response.predictedReturnPct)||Math.abs(response.currentClose-latest.close)>1e-5)throw new Error('Market model input date or close does not match SVR.');
            if(identity(symbol,method).sha256!==before.sha256)throw new Error('Market model weights changed during prediction; retry.');
            forecasts[method]={returnPct:response.predictedReturnPct,model:before};
          }
          if(!state.enabled)break;
          // A refresh during fitting must not turn an already observed outcome into a prospective forecast.
          if((await history(symbol)).at(-1)?.date!==latest.date||!recordingWindow(latest.date,now()))throw new Error('Market data or the recording deadline changed during this check; retry on the next completed close.');
          for(const value of Object.values(forecasts))value.price=latest.close*(1+value.returnPct/100);
          state.records.push({symbol,horizonDays:days,asOfDate:latest.date,baseClose:latest.close,recordedAt:now().toISOString(),forecasts,svrModel:{quarter:model.quarter,trainedAt:model.trainedAt,trainedTargetThrough:model.trainedTargetThrough,inputSha256:model.inputSha256,sklearnVersion:model.sklearnVersion},outcome:null});
          state.status.push({symbol,message:'New matched forecast recorded; outcome pending.'});save(state);
        }catch(e){state.status.push({symbol,message:e.message,error:true});save(state);}
        finally {state.progress.processed++;save(state);}
      }
      state.progress.current=null;
      state.lastCheckedAt=now().toISOString();save(state);return {...summary(state),busy:false};
    }finally{busy=false;activeState=null;}
  }
  function configure(enabled){if(busy&&enabled){const e=new Error('Wait for the current trial check to finish.');e.status=409;throw e;}const state=activeState||read();state.enabled=enabled;if(enabled&&!state.startedAt)state.startedAt=now().toISOString();save(state);return summary(state);}
  return {run,configure,get:(selected)=>summary(read(),selected),export:()=>{const state=read();return {...summary(state),records:state.records};}};
}
const trial=createTrial();
const weekly=createTrial({horizonDays:5});
function startMonitor(){const tick=async()=>{try{await trial.run();if(trial.get().enabled&&!weekly.get().startedAt)weekly.configure(true);await weekly.run();}catch(e){console.warn('SVR trial: '+e.message);}};tick();const timer=setInterval(tick,60*60*1000);timer.unref();return timer;}
module.exports={...trial,weekly,startMonitor,createTrial,rbf,recordingWindow};

