const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const SOURCE='finnhub_prospective_headline_finbert_v1';
const METHOD='headline_finbert_4556d13015211d73dccd3fdd39d39232506f3e43';
const backend=path.resolve(__dirname,'..'),folder=path.join(backend,'storage/news-research'),reportFile=path.join(backend,'storage/model-b-news-status.json');
let running=false;
function read(){try{return JSON.parse(fs.readFileSync(reportFile,'utf8'));}catch{return null;}}
function save(data){fs.writeFileSync(reportFile+'.tmp',JSON.stringify(data,null,2));fs.renameSync(reportFile+'.tmp',reportFile);}
function validate(snapshot,today){
 if(snapshot.method!==METHOD||snapshot.text!=='headline_only'||!/^[A-Z0-9.-]{1,15}$/.test(snapshot.symbol)||!Array.isArray(snapshot.dailyFeaturesByVersion?.finnhub_only))throw Error('Unrecognized news method or symbol');
 return snapshot.dailyFeaturesByVersion.finnhub_only.filter(r=>{
  if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||new Date(r.date).toISOString().slice(0,10)!==r.date||!Number.isFinite(r.avg_sentiment)||Math.abs(r.avg_sentiment)>1||![r.article_count,r.positive_count,r.negative_count].every(v=>Number.isInteger(v)&&v>=0)||!r.article_count||r.positive_count+r.negative_count>r.article_count)throw Error('Invalid news feature row');
  return r.date<today; // Only publish closed availability dates; never rewrite today's partial counts.
 });
}
async function publish(symbols){
 const {pool}=require('../database/db');const connection=await pool.getConnection();let count=0;
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 try{await connection.beginTransaction();
 for(const symbol of symbols){await new Promise(resolve=>setImmediate(resolve));const file=path.join(folder,symbol+'-daily.json');if(!fs.existsSync(file))continue;const snapshot=JSON.parse(fs.readFileSync(file,'utf8'));if(snapshot.symbol!==symbol)throw Error('Symbol mismatch');const rows=validate(snapshot,today);
 const [sources]=await connection.execute('SELECT DISTINCT source FROM news_daily WHERE symbol=?',[symbol]);if(sources.some(r=>r.source!==SOURCE))throw Error('Existing sentiment source differs for '+symbol+'; refusing to mix methods');
 for(const row of rows){const result=await connection.execute('INSERT INTO news_daily(symbol,date,avg_sentiment,article_count,positive_count,negative_count,source) VALUES(?,?,?,?,?,?,?) ON CONFLICT(symbol,date) DO NOTHING',[symbol,row.date,row.avg_sentiment,row.article_count,row.positive_count,row.negative_count,SOURCE]);count+=result[0].affectedRows;}
 }
 await connection.commit();return count;
 }catch(e){await connection.rollback();throw e;}finally{connection.release();}
}
async function run(force=false,selectedSymbols=null){
 if(require('./newsJobControl').blocked('live')||require('./modelBHistory').status().running)return;
 if(running)return;
 const research=require('./researchNewsCollector');if(research.status().running)return;
 running=true;let lock=null;
 try{
 const {listStocks}=require('./sp500');const symbols=selectedSymbols|| (process.env.MODEL_B_NEWS_SYMBOLS?process.env.MODEL_B_NEWS_SYMBOLS.split(',').map(s=>s.trim().toUpperCase()):(await listStocks()).filter(s=>s.sp500).map(s=>s.symbol));
 if(!selectedSymbols){const ranks=new Map((await require('./modelBDiagnostics').report()).stocks.map(row=>[row.symbol,{ready:row.newsDates>=10&&row.horizons.every(h=>h.eligibleSessions>=100),saved:row.horizons.every(h=>h.modelAvailable),count:Math.min(...row.horizons.map(h=>h.eligibleSessions))}]));const rank=s=>{const r=ranks.get(s);return !r?2:r.ready&&r.saved?3:r.ready?0:r.count?1:2;};symbols.sort((a,b)=>rank(a)-rank(b)||(ranks.get(b)?.count||0)-(ranks.get(a)?.count||0)||a.localeCompare(b));}
 if(!symbols.length||symbols.some(s=>!/^[A-Z0-9.-]{1,15}$/.test(s)))throw Error('Invalid news universe');
 const previous=read();if(!force&&previous?.finishedAt&&previous.symbols?.slice().sort().join(',')===symbols.slice().sort().join(',')&&Date.now()-Date.parse(previous.finishedAt)<(previous.status==='failed'||previous.status==='partial'?3600000:24*3600000))return;
 fs.mkdirSync(folder,{recursive:true});lock=path.join(folder,'collector.lock');
 try{fs.writeFileSync(lock,String(process.pid),{flag:'wx'});}catch(error){
 if(error.code!=='EEXIST')throw error;
 const pid=Number(fs.readFileSync(lock,'utf8'));
 if(!Number.isInteger(pid)||pid<=0){lock=null;throw Error('Invalid news collector lock; inspect before removal.');}
 try{process.kill(pid,0);lock=null;return;}catch(probe){if(probe.code!=='ESRCH'){lock=null;return;}}
 fs.unlinkSync(lock);fs.writeFileSync(lock,String(process.pid),{flag:'wx'});
 }
 const report={startedAt:new Date().toISOString(),finishedAt:null,status:'collecting',source:SOURCE,symbols,importedRows:0};save(report);
 await new Promise((resolve,reject)=>{
 const python=process.env.RESEARCH_NEWS_PYTHON||path.join(backend,'.finbert-test-venv/Scripts/python.exe');
 const child=spawn(python,[path.join(backend,'scripts/collectResearchNews.py'),'--out',folder,'--symbols',symbols.join(','),'--providers','finnhub','--finviz-python','unused'],{cwd:backend,env:process.env,windowsHide:true,stdio:['ignore','pipe','pipe']});
 if(child.pid)fs.writeFileSync(lock,String(child.pid));
 const log=fs.createWriteStream(path.join(folder,'model-b-collector.log'),{flags:'a'});log.on('error',()=>{});child.stdout.pipe(log,{end:false});child.stderr.on('data',()=>{});
 const timer=setTimeout(()=>child.kill(),4*60*60*1000);
 child.on('error',()=>{});child.on('close',code=>{clearTimeout(timer);log.end();code===0?resolve():reject(Error('News collection/scoring stopped; raw news preserved.'));});
 });
 report.importedRows=await publish(symbols);const acquisition=JSON.parse(fs.readFileSync(path.join(folder,'status.json'),'utf8'));report.acquisitionStatus=acquisition.status;report.pendingScoring=acquisition.pendingArticles;report.status=acquisition.status==='ok'?'ready':'partial';report.finishedAt=new Date().toISOString();report.note='Only closed availability dates imported. Model B still needs sufficient covered sessions and retraining.';save(report);
 }catch(e){if(lock)save({...read(),status:'failed',error:e.message,finishedAt:new Date().toISOString()});throw e;}finally{running=false;if(lock)try{fs.unlinkSync(lock);}catch{}}
}
function start(){if(process.env.ENABLE_MODEL_B_NEWS==='false')return;const tick=async()=>{try{const symbols=(await require('./sp500').listStocks()).filter(s=>s.sp500).map(s=>s.symbol);await publish(symbols);await run();}catch(e){console.warn('Model B news: '+e.message);}};setTimeout(tick,5000).unref();setInterval(tick,60*60*1000).unref();}
function status(){let externalRunning=false;try{const pid=Number(fs.readFileSync(path.join(folder,'collector.lock'),'utf8'));if(Number.isInteger(pid)&&pid>0){process.kill(pid,0);externalRunning=true;}}catch{}const report=read();return {running:running||externalRunning,report:externalRunning&&report?{...report,status:'collecting',error:null}:report};}
module.exports={start,run,publish,validate,SOURCE,METHOD,status};
