const fs=require('fs'),path=require('path');
const {atomicJson}=require('./atomicJson');
function createBatch(deps={}) {
 const file=deps.file||path.join(__dirname,'../storage/svr-market-sync.json');let running=false;
 const load=()=>{try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch(e){if(e.code==='ENOENT')return null;throw e;}};
 const save=s=>atomicJson(file,s);
 const status=()=>({running,job:load()});
 async function run(){
  if(running){const e=new Error('All-stock price sync is already running.');e.status=409;throw e;}
  if(!deps.sync&&require('./svrForwardTrial').get().busy){const e=new Error('Wait for the current trial check to finish before syncing all prices.');e.status=409;throw e;}
  running=true;
  try {
   const members=await (deps.members||(async()=> (await require('./sp500').listStocks()).filter(s=>s.sp500)))();
   if(!members.length)throw new Error('Import the S&P 500 list first.');
   const symbols=members.map(s=>s.symbol).sort();let job=load();
   if(!job||job.finishedAt||JSON.stringify(job.stocks.map(s=>s.symbol))!==JSON.stringify(symbols))job={startedAt:new Date().toISOString(),finishedAt:null,current:null,stocks:symbols.map(symbol=>({symbol,status:'pending'}))};
   save(job);
   for(const stock of job.stocks){
    if(stock.status==='completed')continue;
    job.current=stock.symbol;save(job);
    try{const result=await (deps.sync||require('./yahooFinance').syncDailyMarketData)(stock.symbol,30);stock.status='completed';stock.latestDate=result.latestDate;delete stock.error;}
    catch{stock.status='failed';stock.error='Price download failed. Existing stored prices preserved.';}
    save(job);await (deps.delay||(()=>new Promise(r=>setTimeout(r,1200))))();
   }
   job.current=null;job.finishedAt=new Date().toISOString();save(job);
  }finally{running=false;}
  // Run only after every sync attempt completes; preserves matched forecast windows.
  if(!deps.sync){const trial=require('./svrForwardTrial');if(trial.get().enabled&&!trial.get().busy)await trial.run();if(trial.weekly.get().enabled&&!trial.weekly.get().busy)await trial.weekly.run();}
  return status();
 }
 return {run,status};
}
module.exports={...createBatch(),createBatch};

