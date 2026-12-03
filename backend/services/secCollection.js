const fs=require('fs'),path=require('path');
const {atomicJson}=require('./atomicJson');
const {ROOT}=require('./secClient');
const NETWORK_ERRORS=new Set(['ENOTFOUND','EAI_AGAIN','ENETUNREACH','EHOSTUNREACH','ECONNREFUSED','ECONNRESET','ETIMEDOUT','ECONNABORTED','ENETDOWN']);
const hasSavedData=row=>!!(row.lastSuccess&&row.result);
function createBatch({folder=ROOT,members=async()=>{const [rows]=await require('../database/db').pool.query('SELECT symbol FROM sp500_members ORDER BY symbol');return rows;},sync=symbol=>require('./secOsint').syncSecFilings(symbol),now=Date.now}={}){
 const file=path.join(folder,'progress.json'),lock=path.join(folder,'run.lock');let running=false,pauseRequested=false;
 const empty=()=>({version:1,stocks:{},job:null,paused:false});
 function read(){try{const state=JSON.parse(fs.readFileSync(file,'utf8'));if(state.version!==1||!state.stocks||typeof state.stocks!=='object')throw Error('Invalid checkpoint');for(const row of Object.values(state.stocks))if(row.status==='failed'&&hasSavedData(row))row.status='refresh_failed';return state;}catch(e){if(e.code==='ENOENT')return empty();throw Error('SEC collection checkpoint could not be read; existing data retained.');}}
 function locked(){try{const pid=Number(fs.readFileSync(lock,'utf8'));if(!Number.isInteger(pid)||pid<=0)throw Error('Invalid collector lock.');try{process.kill(pid,0);return true;}catch(e){if(e.code!=='ESRCH')return true;return false;}}catch(e){return e.code==='ENOENT'?false:true;}}
 function status(){const state=read();const active=running||locked();const stocks=Object.values(state.stocks).map(row=>({...row,hasSavedData:hasSavedData(row),status:row.status==='running'&&!active?'interrupted':row.status}));const counts={};for(const row of stocks)if(row.inUniverse!==false)counts[row.status]=(counts[row.status]||0)+1;return {enabled:process.env.ENABLE_SEC_COLLECTION!=='false',running:active,paused:state.paused,cooldownUntil:state.cooldownUntil||null,cooldownReason:state.cooldownReason||null,savedDataStocks:stocks.filter(row=>row.inUniverse!==false&&row.hasSavedData).length,job:state.job?.status==='running'&&!active?{...state.job,status:'interrupted',current:null}:state.job,counts,stocks};}
 function acquire(){fs.mkdirSync(folder,{recursive:true});if(fs.existsSync(lock)){if(locked())throw Object.assign(Error('An SEC collector is already running.'),{status:409});fs.unlinkSync(lock);}const fd=fs.openSync(lock,'wx');fs.writeFileSync(fd,String(process.pid));fs.closeSync(fd);}
 async function run({mode='resume',automatic=false}={}){
  if(running)throw Object.assign(Error('SEC collection is already running.'),{status:409});
  if(!['resume','retry','refresh'].includes(mode))throw Object.assign(Error('Invalid SEC collection mode.'),{status:400});
  let state=read();if(automatic&&state.paused)return status();if(state.cooldownUntil&&Date.parse(state.cooldownUntil)>now())throw Object.assign(Error('SEC requests are cooling down until '+state.cooldownUntil+'.'),{status:429});
  acquire();running=true;pauseRequested=false;
  try{
   const imported=await members(),symbols=imported.map(r=>r.symbol),set=new Set(symbols);
   for(const symbol of symbols)if(!state.stocks[symbol])state.stocks[symbol]={symbol,status:'pending',attempts:0};
   for(const row of Object.values(state.stocks))row.inUniverse=set.has(row.symbol);
   const due=symbols.filter(symbol=>{const row=state.stocks[symbol];if(mode==='refresh')return true;if(mode==='retry')return ['failed','refresh_failed','needs_mapping','interrupted','running'].includes(row.status);if(row.status==='completed'||row.status==='no_filings')return now()-Date.parse(row.lastSuccess||0)>=86400000;return !automatic||!row.nextRetryAt||Date.parse(row.nextRetryAt)<=now();});
   state.paused=false;state.cooldownUntil=null;state.cooldownReason=null;state.job={status:'running',mode,startedAt:new Date(now()).toISOString(),total:due.length,processed:0,current:null};atomicJson(file,state);
   for(const symbol of due){
    if(pauseRequested)break;
    await new Promise(r=>setImmediate(r));const row=state.stocks[symbol];state.job.current=symbol;row.status='running';row.attempts++;row.lastAttempt=new Date(now()).toISOString();row.error=null;atomicJson(file,state);
    try{const result=await sync(symbol);Object.assign(row,{status:result.filings===0?'no_filings':'completed',result,lastSuccess:new Date(now()).toISOString(),nextRetryAt:null,errorCode:null});}
    catch(error){row.status=error.needsMapping?'needs_mapping':hasSavedData(row)?'refresh_failed':'failed';row.error=error.message;row.errorCode=error.code||null;row.nextRetryAt=new Date(now()+(error.needsMapping?86400000:3600000)).toISOString();
     const networkFailure=NETWORK_ERRORS.has(error.code)||/\b(?:ENOTFOUND|EAI_AGAIN|ENETUNREACH|EHOSTUNREACH|ECONNREFUSED|ECONNRESET|ETIMEDOUT|ECONNABORTED|ENETDOWN)\b/.test(error.message);
     if(error.secBlocked||networkFailure){state.cooldownUntil=new Date(now()+Math.max(3600000,error.retryAfterMs||0)).toISOString();state.cooldownReason=networkFailure?'Shared network/DNS failure: '+(error.code||error.message)+'. Remaining stocks were not attempted; saved SEC data is unchanged.':'SEC provider access/rate-limit cooldown. Saved SEC data is unchanged.';state.job.status=networkFailure?'network_cooldown':'provider_cooldown';state.job.reason=state.cooldownReason;}
     if(error.message.startsWith('Configure SEC_USER_AGENT'))state.job.status='needs_configuration';
    }
    state.job.processed++;atomicJson(file,state);
    if(state.job.status!=='running')break;
   }
   if(pauseRequested){state.paused=true;state.job.status='paused';}else if(state.job.status==='running')state.job.status='finished';
   state.job.current=null;state.job.finishedAt=new Date(now()).toISOString();atomicJson(file,state);
  }finally{running=false;try{if(Number(fs.readFileSync(lock,'utf8'))===process.pid)fs.unlinkSync(lock);}catch{}}
  return status();
 }
 function launch(mode='resume'){if(!['resume','retry','refresh'].includes(mode))throw Object.assign(Error('Invalid SEC collection mode.'),{status:400});const current=status();if(current.running)throw Object.assign(Error('SEC collection is already running.'),{status:409});if(current.cooldownUntil&&Date.parse(current.cooldownUntil)>now())throw Object.assign(Error('SEC requests are cooling down until '+current.cooldownUntil+'.'),{status:429});run({mode}).catch(e=>console.warn('SEC collector: '+e.message));return status();}
 function pause(){pauseRequested=true;const state=read();state.paused=true;atomicJson(file,state);return status();}
 function start(){if(process.env.ENABLE_SEC_COLLECTION==='false')return;const tick=()=>run({automatic:true}).catch(e=>{if(e.status!==409&&e.status!==429)console.warn('SEC collector: '+e.message);});setTimeout(tick,15000).unref();setInterval(tick,3600000).unref();}
 return {run,launch,pause,status,start};
}
module.exports={...createBatch(),createBatch};
