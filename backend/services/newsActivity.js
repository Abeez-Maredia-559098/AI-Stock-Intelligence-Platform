const fs=require('fs'),path=require('path');
const folder=path.join(__dirname,'../storage');
function read(file){try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{return null;}}
function alive(pid){try{if(!Number.isInteger(Number(pid))||Number(pid)<=0)return false;process.kill(Number(pid),0);return true;}catch{return false;}}
function elapsed(start,finish,now=Date.now()){const first=Date.parse(start),last=finish?Date.parse(finish):now;return Number.isFinite(first)&&Number.isFinite(last)&&last>=first?Math.floor((last-first)/1000):null;}
function historySummary(history){
 const p=history.progress,run=p?.run;
 return {kind:'history',label:'Historical news backfill',running:history.running,status:history.running?'running':run?.status==='running'?'interrupted':run?.status|| (p?.finishedAt?'completed':'idle'),current:history.running?p?.current:null,phase:history.running?run?.phase||'working':null,startedAt:run?.startedAt||null,finishedAt:run?.finishedAt||p?.finishedAt||null,elapsedSeconds:run&&(history.running||run.finishedAt)?elapsed(run.startedAt,history.running?null:run.finishedAt):null,processed:run?.processed??null,total:run?.total??null,scored:run?.scored??null,scoreTotal:run?.scoreTotal??null,updatedAt:p?.updatedAt||null};
}
function resolveHistoryRetry(job,history,isAlive=alive){
 if(!job||job.stage!=='history'||!['queued','running'].includes(job.status))return job;
 const p=history.progress,run=p?.run,stock=p?.stocks?.[job.symbol];
 if(isAlive(job.pid))return {...job,status:'running',finishedAt:null,phase:run?.pid===job.pid?run.phase:'starting',message:'Historical news worker is running.',elapsedSeconds:elapsed(job.startedAt)};
 const stockMatches=stock?.lastAttemptAt&&Date.parse(stock.lastAttemptAt)>=Date.parse(job.startedAt);
 const matches=run?.pid===job.pid||stockMatches;
 if(matches&&['paused','network_cooldown'].includes(run?.status))return {...job,status:run.status,finishedAt:run.finishedAt,elapsedSeconds:elapsed(job.startedAt,run.finishedAt),message:run.status==='paused'?'Collection paused safely. Resume from the news job controls.':'Network/provider requests paused; saved news is retained. Check the cooldown in the news job controls.'};
 const finished=matches?(stockMatches?stock.finishedAt:run?.finishedAt):null;
 if(finished)return {...job,status:stock?.status==='failed'?'failed':stock?.status==='insufficient_coverage'?'insufficient_coverage':'completed',finishedAt:finished,elapsedSeconds:elapsed(job.startedAt,finished),message:stock?.error||stock?.reason||'Historical backfill finished. Training coverage is checked separately below.'};
 if(!history.running&&p?.finishedAt&&Date.parse(p.finishedAt)>=Date.parse(job.startedAt)&&stock)return {...job,status:stock.status==='failed'?'failed':'completed',finishedAt:p.finishedAt,elapsedSeconds:null,message:'Historical worker finished. Exact duration was not recorded for this older retry; check training coverage below.'};
 return {...job,status:'interrupted',finishedAt:null,elapsedSeconds:null,message:'No worker is running for this retry and no matching completion record was found. Stored articles are retained.'};
}
function collectors(){
 const history=require('./modelBHistory').status(),live=require('./modelBNews').status(),research=require('./researchNewsCollector').status();
 const activity=read(path.join(folder,'news-research/activity.json'));let pid=null,lockStartedAt=null;try{const lock=path.join(folder,'news-research/collector.lock');pid=Number(fs.readFileSync(lock,'utf8'));lockStartedAt=fs.statSync(lock).mtime.toISOString();}catch{}
 const running=live.running||research.running,matching=activity&&(!running||activity.pid===pid);
 const report=live.report,old=research.report;
 const item=matching?{...activity,startedAt:activity.startedAt,finishedAt:running?null:activity.finishedAt,status:running?'running':activity.status==='running'?'interrupted':activity.status}:running?{status:'running',startedAt:lockStartedAt,finishedAt:null,phase:'working',current:null,timingEstimated:true}:{status:report?.status==='ready'?'completed':report?.status||old?.status||'idle',startedAt:report?.startedAt||null,finishedAt:report?.finishedAt||old?.completedAt||null};
 return [{...item,kind:'live',label:'Live / research news collector',running,elapsedSeconds:item.status==='interrupted'?null:elapsed(item.startedAt,item.finishedAt),pendingScoring:activity?.pendingScoring??report?.pendingScoring??old?.pendingArticles??null},historySummary(history)];
}
module.exports={collectors,resolveHistoryRetry,historySummary,elapsed};
