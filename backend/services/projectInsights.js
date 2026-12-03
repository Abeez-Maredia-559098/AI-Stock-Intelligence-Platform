const fs=require('fs'),path=require('path');
const {horizonDays}=require('./forecastHorizons');
const METHODS=['market','market_osint','svr','zero_return'];
function metrics(rows,method){
 const errors=rows.map(row=>row.forecasts[method]-row.actual);
 return {method,count:rows.length,mae:rows.length?errors.reduce((s,e)=>s+Math.abs(e),0)/rows.length:null,rmse:rows.length?Math.sqrt(errors.reduce((s,e)=>s+e*e,0)/rows.length):null,directionalAccuracy:rows.length?100*rows.filter(row=>Math.sign(row.forecasts[method])===Math.sign(row.actual)).length/rows.length:null};
}
function compare(records,required=METHODS){
 const grouped=new Map();
 for(const r of records){
  if(!Number.isFinite(r.predicted)||!Number.isFinite(r.actual)||!r.outcomeDate)continue;
  const key=[r.symbol,r.asOfDate,r.horizonDays].join('|');
  if(!grouped.has(key))grouped.set(key,{symbol:r.symbol,asOfDate:r.asOfDate,horizonDays:r.horizonDays,actual:r.actual,outcomeDate:r.outcomeDate,baseClose:r.baseClose,forecasts:{zero_return:0},conflict:false});
  const row=grouped.get(key);
  if(row.outcomeDate!==r.outcomeDate||Math.abs(row.actual-r.actual)>1e-5||Math.abs(row.baseClose-r.baseClose)>1e-4)row.conflict=true;
  if(row.forecasts[r.method]===undefined)row.forecasts[r.method]=r.predicted;
 }
 const rows=[...grouped.values()].filter(row=>!row.conflict&&required.every(method=>Number.isFinite(row.forecasts[method])));
 const symbols=[...new Set(rows.map(row=>row.symbol))].sort();
 return {matchedOutcomes:rows.length,stocks:symbols.length,uniqueDates:new Set(rows.map(row=>row.asOfDate)).size,from:rows.map(r=>r.asOfDate).sort()[0]||null,to:rows.map(r=>r.asOfDate).sort().at(-1)||null,scores:required.map(method=>metrics(rows,method)),alwaysUpAccuracy:rows.length?100*rows.filter(row=>row.actual>0).length/rows.length:null,byStock:symbols.map(symbol=>({symbol,count:rows.filter(row=>row.symbol===symbol).length,scores:required.map(method=>metrics(rows.filter(row=>row.symbol===symbol),method))})),rows};
}
function validSymbol(value){const symbol=String(value||'').toUpperCase();if(!/^[A-Z0-9.-]{1,15}$/.test(symbol)){const e=Error('Invalid stock symbol');e.status=400;throw e;}return symbol;}
async function coverage(value){
 const symbol=validSymbol(value),{pool}=require('../database/db');
 const [live]=await pool.execute('SELECT date,article_count,avg_sentiment,source FROM news_daily WHERE symbol=? AND article_count>0 ORDER BY date DESC',[symbol]);
 const [old]=await pool.execute('SELECT COUNT(*) days,MIN(date) firstDate,MAX(date) lastDate,SUM(article_count) articles FROM news_training_daily WHERE symbol=?',[symbol]);
 const [sec]=await pool.execute('SELECT COUNT(*) days,MIN(date) firstDate,MAX(date) lastDate,SUM(filing_count) filings FROM sec_daily WHERE symbol=? AND filing_count>0',[symbol]);
 const [prices]=await pool.execute('SELECT COUNT(*) sessions,MAX(date) latestDate FROM stock_prices WHERE symbol=?',[symbol]);
 const [workflow]=await pool.execute('SELECT status,error FROM stock_workflow WHERE symbol=?',[symbol]);
 const models=[1,5].map(days=>{let metadata=null;try{metadata=JSON.parse(fs.readFileSync(path.join(__dirname,'../models',symbol+'-market_osint'+(days===5?'-5d':'')+'/metadata.json'),'utf8'));}catch{}return {horizonDays:days,available:!!metadata,trainedAt:metadata?.trainedAt,newsSource:metadata?.newsSource,historicalNewsTraining:metadata?.historicalNewsTraining,trainingSamples:metadata?.trainingSamples,availabilityLimit:metadata?.newsAvailabilityLimit};});
 const latest=prices[0]?.latestDate,eligible=live.find(row=>row.date<latest);
 const fresh=eligible&&(Date.parse(latest)-Date.parse(eligible.date))/86400000<=7;
 const reasons=[];if(!live.length)reasons.push('No live news features stored. Historical training news cannot replace live inputs.');else if(!fresh)reasons.push('No prior live news feature within seven calendar days of the latest market date.');
 if(!models[0].available)reasons.push('One-day Model B has no saved model.');if(!models[1].available)reasons.push('Five-session Model B has no saved model yet.');
 if(new Set([...live.map(r=>r.date)]).size+(old[0]?.days||0)<10)reasons.push('At least ten populated news dates are required; duplicate live/history dates may reduce coverage further.');
 return {symbol,price:prices[0],live:{days:live.length,articles:live.reduce((s,r)=>s+r.article_count,0),firstDate:live.at(-1)?.date,lastDate:live[0]?.date,sources:[...new Set(live.map(r=>r.source))],eligibleDate:eligible?.date,fresh:!!fresh,recent:live.slice(0,12)},historical:old[0],sec:sec[0],models,reasons,workflow:workflow[0]||null,note:'Sentiment is positive probability minus negative probability, not the probability of a price rise. Historical publication dates are retrospective; live features use retrieval availability dates and strictly prior dates.'};
}
function recordedInWindow(date,value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
 const time=new Date(/[zZ]|[+-]\d\d:\d\d$/.test(value)?value:value.replace(' ','T')+'Z');
 if(!Number.isFinite(time.getTime()))return false;
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(time).map(x=>[x.type,x.value]));
 const today=`${p.year}-${p.month}-${p.day}`,next=new Date(date+'T00:00:00Z');next.setUTCDate(next.getUTCDate()+1);
 return date===today&&Number(p.hour)>=18||next.toISOString().slice(0,10)===today&&Number(p.hour)<12;
}
async function results(options={}){
 const days=horizonDays(options.horizonDays||1),symbol=options.symbol?validSymbol(options.symbol):null;
 const methods=options.cohort==='market'?['market','zero_return']:options.cohort==='market_osint'?['market_osint','zero_return']:options.cohort==='svr'?['svr','zero_return']:METHODS;
 const {pool}=require('../database/db');
 const [predictions]=await pool.query(`SELECT p.*,a.base_close,o.date outcome_date FROM predictions p LEFT JOIN forecast_archive a ON a.prediction_id=p.id LEFT JOIN prediction_outcomes o ON o.prediction_id=p.id WHERE p.horizon=? AND p.actual_return_pct IS NOT NULL AND (? IS NULL OR p.symbol=?) ORDER BY p.as_of_date,p.id`,[days===1?'next_trading_day':'five_trading_days',symbol,symbol]);
 const records=[];let excluded=0;
 for(const p of predictions){
  if(!recordedInWindow(p.as_of_date,p.created_at)||!Number.isFinite(p.base_close)||p.base_close<=0){excluded++;continue;}
  let outcomeDate=p.outcome_date;
  if(!outcomeDate){const [dates]=await pool.execute('SELECT date FROM stock_prices WHERE symbol=? AND date>? ORDER BY date LIMIT 1 OFFSET ?',[p.symbol,p.as_of_date,days-1]);outcomeDate=dates[0]?.date;}
  records.push({symbol:p.symbol,asOfDate:p.as_of_date,horizonDays:days,method:p.variant,predicted:p.predicted_return_pct,actual:p.actual_return_pct,outcomeDate,baseClose:p.base_close});
 }
 const trialFile=path.join(__dirname,'../svr-forward-trial',days===5?'five-day/trial.json':'trial.json');
 let trial={records:[]};try{trial=JSON.parse(fs.readFileSync(trialFile,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
 for(const r of trial.records){if(symbol&&r.symbol!==symbol)continue;if(!r.outcome)continue;if(!recordedInWindow(r.asOfDate,r.recordedAt)){excluded++;continue;}
  records.push({symbol:r.symbol,asOfDate:r.asOfDate,horizonDays:days,method:'svr',predicted:r.forecasts.svr?.returnPct,actual:r.outcome.returnPct,outcomeDate:r.outcome.date,baseClose:r.baseClose});
 }
 for(const key of ['from','to'])if(options[key]&&(!/^\d{4}-\d{2}-\d{2}$/.test(options[key])||new Date(options[key]).toISOString().slice(0,10)!==options[key]))throw Error('Invalid result date filter.');
 if(options.from&&options.to&&options.from>options.to)throw Error('Start date must precede end date.');
 let calendarExcluded=0;
 const filtered=records.filter(row=>{
  if(options.from&&row.asOfDate<options.from||options.to&&row.asOfDate>options.to)return false;
  if(days===5){try{if(require('./marketSessions').following(row.asOfDate,5).at(-1)!==row.outcomeDate){calendarExcluded++;return false;}}catch{calendarExcluded++;return false;}}
  return true;
 });
 const comparison=compare(filtered,methods),tracking=require('./resultProgress');
 return {horizonDays:days,cohort:options.cohort||'all',excluded,calendarExcluded,...comparison,wins:tracking.wins(comparison.byStock,methods),progress:tracking.progressSeries(comparison.rows,methods),note:'Every row in this comparison uses identical stock, as-of date, horizon, base close and outcome date. Only forecasts saved during the recording window with a preserved base close enter this view. Errors are percentage points of return. Overlapping five-session forecasts are not independent samples. Small samples do not establish accuracy.'};
}
module.exports={coverage,results,compare,metrics,recordedInWindow};
