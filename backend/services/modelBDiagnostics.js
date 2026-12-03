const fs=require('fs'),path=require('path');
const {pool}=require('../database/db'),{atomicJson}=require('./atomicJson');
const {StockWorkerPool}=require('./stockWorkerPool');
const {modelSuffix}=require('./forecastHorizons');
const folder=path.join(__dirname,'../storage/model-b-diagnostics'),file=path.join(folder,'retry.json');
let cache=null,at=0,pending=null,job=null,computeBusy=false;
const method='headline_finbert_4556d13015211d73dccd3fdd39d39232506f3e43';
function eligibleSessions(prices,dates,days){
 let prior=0,count=0;for(let i=20;i<prices.length-days;i++){const date=prices[i].date;while(prior+1<dates.length&&dates[prior+1]<date)prior++;const news=dates[prior];if(news&&news<date&&(Date.parse(date)-Date.parse(news))/86400000<=7)count++;}return count;
}
function diagnose({symbol,prices=[],live=[],historical=[],secDays=0,models=[],stages=[]}){
 const merged=[...new Set([...live,...historical].map(row=>row.date))].sort(),latest=prices.at(-1)?.date;
 const previous=live.filter(row=>row.date<latest).sort((a,b)=>a.date.localeCompare(b.date)).at(-1)?.date;
 const fresh=!!previous&&(Date.parse(latest)-Date.parse(previous))/86400000<=7;
 const issues=[];
 if(merged.length<10)issues.push({code:'historical_news',stage:'history',blocking:true,message:merged.length+' distinct populated news dates; at least 10 required.'});
 const horizons=[1,5].map(days=>{
  const eligible=eligibleSessions(prices,merged,days),model=models.find(row=>row.horizonDays===days);
  if(merged.length>=10&&eligible<100)issues.push({code:'historical_news',stage:'history',horizonDays:days,blocking:true,message:days+'-session Model B has '+eligible+' eligible training rows; at least 100 with recent prior news are required.'});
  if(!model?.available)issues.push({code:'training',stage:'train',horizonDays:days,blocking:true,message:'No saved '+days+'-session Model B. Train after input coverage is ready.'});
  return {horizonDays:days,eligibleSessions:eligible,modelAvailable:!!model?.available};
 });
 if(!fresh)issues.push({code:'live_news',stage:'news',blocking:true,message:live.length?'No strictly prior live news within seven calendar days of the latest market date.':'No live retrieval-dated news features. Historical news is training-only.'});
 if(!secDays)issues.push({code:'sec_missing',stage:'sec',blocking:false,message:'No SEC filing dates stored. Current Model B can run, but this does not establish that no filings occurred.'});
 for(const row of stages.filter(row=>row.status==='failed'))issues.push({code:row.stage==='train'?'training_error':'prediction_error',stage:row.stage,horizonDays:row.horizon_days,blocking:true,message:row.reason});
 return {symbol,latestDate:latest,newsDates:merged.length,liveDates:live.length,priorLiveDate:previous,freshLiveNews:fresh,secDates:secDays,horizons,issues,status:issues.some(issue=>issue.blocking)?'needs_attention':'inputs_ready'};
}
async function report(force=false){
 if(!force&&cache&&Date.now()-at<60000)return {...cache,job:currentJob(),collectors:require('./newsActivity').collectors()};if(pending)return pending;
 pending=(async()=>{
  const [members]=await pool.query('SELECT m.symbol,c.company FROM sp500_members m LEFT JOIN companies c ON c.symbol=m.symbol ORDER BY m.symbol');
  const [prices]=await pool.query('SELECT symbol,date FROM (SELECT symbol,date,ROW_NUMBER() OVER(PARTITION BY symbol ORDER BY date DESC) n FROM stock_prices) WHERE n<=2500 ORDER BY symbol,date');
  const [live]=await pool.query('SELECT symbol,date FROM news_daily WHERE article_count>0');
  const [history]=await pool.query('SELECT symbol,date FROM news_training_daily WHERE article_count>0 AND method=?',[method]);
  const [sec]=await pool.query('SELECT symbol,COUNT(*) days FROM sec_daily WHERE filing_count>0 GROUP BY symbol');
  const [stages]=await pool.query('SELECT * FROM workflow_model_stages');
  const groups=rows=>{const map=new Map();for(const row of rows){if(!map.has(row.symbol))map.set(row.symbol,[]);map.get(row.symbol).push(row);}return map;};
  const p=groups(prices),l=groups(live),h=groups(history),s=new Map(sec.map(row=>[row.symbol,row.days])),st=groups(stages);
  const stocks=members.map(member=>{
   const models=[1,5].map(days=>{let metadata;try{metadata=JSON.parse(fs.readFileSync(path.join(__dirname,'../models',member.symbol+'-market_osint'+modelSuffix(days), 'metadata.json'),'utf8'));}catch{}return {horizonDays:days,available:!!metadata};});
   return {...member,...diagnose({symbol:member.symbol,prices:p.get(member.symbol)||[],live:l.get(member.symbol)||[],historical:h.get(member.symbol)||[],secDays:s.get(member.symbol)||0,models,stages:st.get(member.symbol)||[]})};
  });
  const categories={};for(const row of stocks)for(const code of new Set(row.issues.map(issue=>issue.code)))categories[code]=(categories[code]||0)+1;
  cache={checkedAt:new Date().toISOString(),stocks,categories,total:stocks.length,ready:stocks.filter(row=>row.status==='inputs_ready').length};at=Date.now();return {...cache,job:currentJob(),collectors:require('./newsActivity').collectors()};
 })().finally(()=>{pending=null;});return pending;
}
function currentJob(){let current=job;try{if(!current)current=JSON.parse(fs.readFileSync(file,'utf8'));}catch{return null;}if(current?.stage==='history')return require('./newsActivity').resolveHistoryRetry(current,require('./modelBHistory').status());return !job&&current?.status==='running'?{...current,status:'interrupted',message:'Backend restarted; rerun this stage. Completed models and forecasts are retained.'}:current;}
function save(){atomicJson(file,job);}
async function retry(input){
 const symbol=String(input.symbol||'').toUpperCase(),stage=input.stage,days=Number(input.horizonDays||1);
 if(!/^[A-Z0-9.-]{1,15}$/.test(symbol)||!['history','news','sec','train','predict','evaluate'].includes(stage)||![1,5].includes(days)){const error=Error('Choose a stock, stage and a one- or five-session horizon.');error.status=400;throw error;}
 if(currentJob()?.status==='running'){const error=Error('A Model B stage retry is already running.');error.status=409;throw error;}
 const [member]=await pool.execute('SELECT symbol FROM sp500_members WHERE symbol=?',[symbol]);if(!member.length){const error=Error('Choose an imported stock.');error.status=400;throw error;}
 if(['train','predict','evaluate'].includes(stage)&&(await require('./allStockWorkflow').status()).running){const error=Error('Wait for the automatic model workflow to finish before retrying a model stage.');error.status=409;throw error;}
 if(stage==='history'&&require('./modelBHistory').status().running||stage==='news'&&(require('./modelBNews').status().running||require('./researchNewsCollector').status().running)){const error=Error('The news collector is busy; retry after it finishes.');error.status=409;throw error;}
 job={symbol,stage,horizonDays:days,status:'running',startedAt:new Date().toISOString(),message:'Retrying only '+stage+' for Model B'};computeBusy=['train','predict','evaluate'].includes(stage);save();
 (async()=>{
  let workers;
  try{
   if(stage==='history'){const pid=require('./modelBHistory').launch(symbol,true);if(!pid)throw Error('Historical backfill did not start; check collector status.');job.message='Historical backfill started; existing raw news and scores are reused.';job.pid=pid;}
   else if(stage==='news')await require('./modelBNews').run(true,[symbol]);
   else if(stage==='sec')await require('./secOsint').syncSecFilings(symbol);
   else{
    workers=new StockWorkerPool(path.join(__dirname,'../scripts/stockWorkflowWorker.js'),{size:1,env:{...process.env,MODEL_EPOCHS:'30'},log:(stock,data)=>{fs.mkdirSync(folder,{recursive:true});fs.appendFileSync(path.join(folder,stock+'.log'),data);},onStage:(_,details)=>{job.message=details.stage;save();}});
    await workers.run([{symbol}],async(_,execute)=>execute({symbol,target:{variant:'market_osint',horizonDays:days,stage}}));
   }
   job.status=stage==='history'?'queued':'completed';job.finishedAt=stage==='history'?null:new Date().toISOString();
  }catch(error){job.status='failed';job.message=error.message;job.finishedAt=new Date().toISOString();}
  finally{workers?.close();computeBusy=false;at=0;save();}
 })();return job;
}
module.exports={report,retry,diagnose,eligibleSessions,busy:()=>computeBusy};
