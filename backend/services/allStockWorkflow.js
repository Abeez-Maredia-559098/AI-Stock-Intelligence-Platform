const fs=require('fs'),path=require('path'),{StockWorkerPool,pacedQueue,prefetch}=require('./stockWorkerPool');
const {pool}=require('../database/db');
let running=false,timer,current=null;
const active=new Set();
const progress=require('./workflowProgress');
const syncQueue=pacedQueue(1200);
function concurrency(){const n=Number(process.env.ALL_STOCK_WORKERS||2);return Number.isInteger(n)?Math.max(1,Math.min(2,n)):2;}
const dir=path.join(__dirname,'../storage/all-stock-workflow');
function clock(now=new Date()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));return {date:`${parts.year}-${parts.month}-${parts.day}`,hour:Number(parts.hour)};}
function canRecord(date,now=new Date()){const c=clock(now);const next=new Date(date+'T12:00:00Z');next.setUTCDate(next.getUTCDate()+1);return (date===c.date&&c.hour>=18)||(next.toISOString().slice(0,10)===c.date&&c.hour<12);}
async function setup(){await pool.execute(`CREATE TABLE IF NOT EXISTS stock_workflow(symbol TEXT PRIMARY KEY,status TEXT,last_sync TEXT,last_train TEXT,last_forecast TEXT,error TEXT,updated_at TEXT)`);
 const {NEWS_HISTORY_STATUS,legacyNewsHistoryOnly}=require('./workflowStatus');
 const [legacy]=await pool.query("SELECT symbol,status,error FROM stock_workflow WHERE status IN ('failed','completed_partial')");
 for(const row of legacy)if(legacyNewsHistoryOnly(row.error))await pool.execute('UPDATE stock_workflow SET status=? WHERE symbol=? AND status=? AND error=?',[NEWS_HISTORY_STATUS,row.symbol,row.status,row.error]);
}
async function status(){await setup();const [counts]=await pool.query('SELECT status,COUNT(*) count FROM stock_workflow GROUP BY status');const [recent]=await pool.query('SELECT * FROM stock_workflow ORDER BY updated_at DESC');return {enabled:process.env.ENABLE_ALL_STOCK_WORKFLOW!=='false',running,current,activeStocks:[...active],workers:concurrency(),counts,recent,trainingIntervalDays:7,models:['market','market_osint'],horizons:[1,5],progress:progress.get()};}
async function run(options={}){
 if(running||process.env.ENABLE_ALL_STOCK_WORKFLOW==='false'||require('./modelBDiagnostics').busy())return;
 running=true;let workers,prices;
 try{
  await setup();
  const {listStocks,importUniverse}=require('./sp500');
  let stocks=(await listStocks()).filter(s=>s.sp500);
  if(!stocks.length){await importUniverse();stocks=(await listStocks()).filter(s=>s.sp500);}
  const [prior]=await pool.query('SELECT * FROM stock_workflow');
  const bySymbol=new Map(prior.map(row=>[row.symbol,row]));
  const total=stocks.length;
  stocks=stocks.filter(stock=>{
   const last=bySymbol.get(stock.symbol);
   if(options.retryOnly)return ['failed','completed_partial'].includes(last?.status);
   if(!fs.existsSync(path.join(__dirname,'../models',stock.symbol+'-market-5d/metadata.json')))return true;
   return !(last?.updated_at&&Date.now()-new Date(last.updated_at).getTime()<6*60*60*1000&&last.status!=='running'&&last.status!=='waiting_recording_window');
  });
  progress.start(total,stocks.length);
  prices=prefetch(stocks,stock=>syncQueue(async()=>{
   progress.stage(stock.symbol,{stage:'syncing prices'});
   const sync=await require('./yahooFinance').syncDailyMarketData(stock.symbol,30);
   await pool.execute('UPDATE stock_workflow SET last_sync=? WHERE symbol=?',[new Date().toISOString(),stock.symbol]);
   return sync;
  }),3);
  const indexes=new Map(stocks.map((stock,index)=>[stock.symbol,index]));
  fs.mkdirSync(dir,{recursive:true});
  workers=new StockWorkerPool(path.join(__dirname,'../scripts/stockWorkflowWorker.js'),{
   size:concurrency(),
   env:{...process.env,MODEL_EPOCHS:'30',TF_NUM_INTRAOP_THREADS:process.env.TF_NUM_INTRAOP_THREADS||'2',TF_NUM_INTEROP_THREADS:process.env.TF_NUM_INTEROP_THREADS||'1'},
   onStage:(symbol,details)=>progress.stage(symbol,details),
   log:(symbol,data)=>fs.appendFileSync(path.join(dir,symbol+'.log'),data)
  });
  console.log('[All stocks] Using '+concurrency()+' reusable workers; Yahoo syncs are serialized.');
  await workers.run(stocks,async(stock,execute)=>{
   const symbol=stock.symbol;active.add(symbol);current=[...active].join(', ');
   console.log('[All stocks] Processing '+symbol);
   try{
    await pool.execute("INSERT INTO stock_workflow(symbol,status,updated_at) VALUES(?,'running',?) ON CONFLICT(symbol) DO UPDATE SET status='running',error=NULL,updated_at=excluded.updated_at",[symbol,new Date().toISOString()]);
    const sync=await prices.take(indexes.get(symbol));
    await execute({symbol,sync});
    const [done]=await pool.execute('SELECT status,error FROM stock_workflow WHERE symbol=?',[symbol]);
    progress.complete(symbol,done[0]?.status,done[0]?.error);
   }catch(e){
    progress.complete(symbol,'failed',e.message);
    console.error('[All stocks] '+symbol+': '+e.message);
    await pool.execute("UPDATE stock_workflow SET status='failed',error=?,updated_at=? WHERE symbol=?",[e.message,new Date().toISOString(),symbol]);
   }finally{active.delete(symbol);current=active.size?[...active].join(', '):null;}
  });
 }catch(e){console.error('[All stocks] '+e.message);}
 finally{progress.finish();prices?.stop();workers?.close();active.clear();current=null;running=false;}
}
function start(){if(process.env.ENABLE_ALL_STOCK_WORKFLOW==='false')return;setTimeout(()=>run(),3000);timer=setInterval(()=>run(),60*60*1000);timer.unref();}
function retryFailed(){if(running){const e=new Error('Wait for the current workflow pass to finish.');e.status=409;throw e;}if(process.env.ENABLE_ALL_STOCK_WORKFLOW==='false'){const e=new Error('Enable the all-stock workflow before retrying.');e.status=400;throw e;}run({retryOnly:true}).catch(e=>console.error(e.message));}
module.exports={start,run,status,retryFailed,canRecord,clock};
