require('dotenv').config();
const fs=require('fs'),path=require('path');
const {pool}=require('../database/db');
const {syncDailyMarketData}=require('../services/yahooFinance');
const {canRecord}=require('../services/allStockWorkflow');
const {horizonKey,modelSuffix}=require('../services/forecastHorizons');
const {evaluatePendingPredictions}=require('../services/predictionEvaluationService');
const {NEWS_HISTORY_STATUS,isNewsHistoryShortage}=require('../services/workflowStatus');
async function stage(symbol,variant,days,action,status,reason=null){
 await pool.execute('INSERT INTO workflow_model_stages(symbol,variant,horizon_days,stage,status,reason,updated_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(symbol,variant,horizon_days,stage) DO UPDATE SET status=excluded.status,reason=excluded.reason,updated_at=excluded.updated_at',[symbol,variant,days,action,status,reason,new Date().toISOString()]);
 if(process.send)process.send({type:'stage',symbol,variant,horizonDays:days,stage:action+' · '+status});
}
async function main(symbol,suppliedSync,target){
 if(!/^[A-Z0-9.-]{1,15}$/.test(symbol||''))throw Error('Invalid stock');
 let sync=suppliedSync;
 if(target){const [rows]=await pool.execute('SELECT MAX(date) latestDate FROM stock_prices WHERE symbol=?',[symbol]);sync={latestDate:rows[0]?.latestDate};if(!sync.latestDate)throw Error('No stored prices; sync market data first.');}
 else sync=sync||await syncDailyMarketData(symbol,30);
 if(!target||target.stage==='evaluate'){
  await stage(symbol,target?.variant||'both',target?.horizonDays||1,'evaluate','running');
  const result=await evaluatePendingPredictions(symbol,target?{variant:target.variant,horizon:horizonKey(target.horizonDays)}:{});
  await stage(symbol,target?.variant||'both',target?.horizonDays||1,'evaluate','completed',result.waiting+' outcomes still pending');
  if(target)return;
 }
 if(!target)await pool.execute('UPDATE stock_workflow SET last_sync=? WHERE symbol=?',[new Date().toISOString(),symbol]);
 const [prices]=await pool.execute('SELECT COUNT(*) count FROM stock_prices WHERE symbol=?',[symbol]);
 if(prices[0].count<100){if(target)throw Error('At least 100 price sessions are required.');await pool.execute("UPDATE stock_workflow SET status='insufficient_history',error='At least 100 price sessions required',updated_at=? WHERE symbol=?",[new Date().toISOString(),symbol]);return;}
 let trained=false,recorded=false,newsHistoryShortage=false;const notes=[],failures=[];
 for(const days of target?[target.horizonDays]:[1,5])for(const variant of target?[target.variant]:['market','market_osint']){
  let action=target?.stage||'train';
  try{
   if(variant==='market_osint'&&(!target||target.stage==='train')){
    const [coverage]=await pool.execute('SELECT COUNT(DISTINCT date) count FROM (SELECT date FROM news_daily WHERE symbol=? AND article_count>0 UNION ALL SELECT date FROM news_training_daily WHERE symbol=? AND article_count>0)',[symbol,symbol]);
    if(coverage[0].count<10){const message=days+'-session Model B skipped: '+coverage[0].count+' populated news dates; at least 10 required.';await stage(symbol,variant,days,'train','blocked',message);if(target)throw Error(message);newsHistoryShortage=true;notes.push(message);continue;}
   }
   let model={};try{model=JSON.parse(fs.readFileSync(path.join(__dirname,'../models',symbol+'-'+variant+modelSuffix(days),'metadata.json'),'utf8'));}catch{}
   const [sources]=variant==='market_osint'?await pool.execute('SELECT DISTINCT source FROM news_daily WHERE symbol=?',[symbol]):[[]];
   const [historical]=variant==='market_osint'?await pool.execute('SELECT COUNT(*) count FROM news_training_daily WHERE symbol=?',[symbol]):[[{count:0}]];
   const changed=variant==='market_osint'&&sources.length===1&&sources[0].source!==model.newsSource;
   const due=historical[0].count>0&&!model.historicalNewsTraining||changed||!model.trainingSeeds||!model.trainedAt||!Number.isFinite(Date.parse(model.trainedAt))||Date.now()-Date.parse(model.trainedAt)>=7*86400000;
   if(target?.stage==='train'||(!target&&due)){
    action='train';await stage(symbol,variant,days,action,'running');
    await require('../ml/trainModel').trainModel(symbol,{includeOsint:variant==='market_osint',horizonDays:days});trained=true;
    await stage(symbol,variant,days,action,'completed');
   }
   if(target?.stage==='train')continue;
   action='predict';
   if(!canRecord(sync.latestDate)){const message=variant+' ('+days+' sessions): waiting for the recording window';await stage(symbol,variant,days,action,'blocked',message);if(target)throw Error(message);notes.push(message);continue;}
   const [existing]=await pool.execute('SELECT id FROM predictions WHERE symbol=? AND variant=? AND as_of_date=? AND horizon=?',[symbol,variant,sync.latestDate,horizonKey(days)]);
   if(!existing.length){await stage(symbol,variant,days,action,'running');await require('../ml/predict').predictNextDay(symbol,variant,{horizonDays:days});}
   await stage(symbol,variant,days,action,'completed',existing.length?'First saved forecast preserved':null);recorded=true;
  }catch(error){const message=variant+' ('+days+' sessions): '+error.message;if(!target&&variant==='market_osint'&&action==='train'&&isNewsHistoryShortage(error.message)){newsHistoryShortage=true;notes.push(message);await stage(symbol,variant,days,action,'blocked',error.message);}else{failures.push(message);await stage(symbol,variant,days,action,'failed',error.message);console.error(message);}}
 }
 if(target){if(failures.length)throw Error(failures.join(' | '));return;}
 if(trained)await pool.execute('UPDATE stock_workflow SET last_train=? WHERE symbol=?',[new Date().toISOString(),symbol]);
 const status=failures.length?(recorded?'completed_partial':'failed'):newsHistoryShortage?NEWS_HISTORY_STATUS:recorded?(notes.length?'completed_partial':'completed'):'waiting_recording_window';
 const details=[...notes,...failures].join(' | ')||null;
 await pool.execute('UPDATE stock_workflow SET status=?,last_forecast=COALESCE(?,last_forecast),error=?,updated_at=? WHERE symbol=?',[status,recorded?sync.latestDate:null,details,new Date().toISOString(),symbol]);console.log(status+(details?': '+details:''));
}
if(require.main===module){
 if(process.send){process.on('message',async task=>{try{await main(task.symbol,task.sync,task.target);process.send({type:'done'});}catch(error){console.error(error);process.send({type:'done',error:error.message});}});process.on('disconnect',()=>pool.end().finally(()=>process.exit()));}
 else main(process.argv[2]).catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>pool.end());
}
module.exports={main};
