const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const backend=path.resolve(__dirname,'..'),folder=path.join(backend,'storage/model-b-history');
let launchedPid=null;
function status(){let progress=null;try{progress=JSON.parse(fs.readFileSync(path.join(folder,'progress.json'),'utf8'));}catch{}let running=false;try{if(launchedPid){process.kill(launchedPid,0);running=true;}}catch{}try{const pid=Number(fs.readFileSync(path.join(folder,'run.lock'),'utf8'));if(pid>0){process.kill(pid,0);running=true;}}catch{}return {running,progress};}
function launch(symbols,retry=false,options={}){
 if(require('./modelBNews').status().running||require('./researchNewsCollector').status().running)throw Object.assign(Error('The live news collector is busy. Historical requests wait to avoid sharing the provider request budget.'),{status:409});
 if(require('./newsJobControl').blocked('history'))throw Object.assign(Error('Historical news is paused or in network cooldown. Resume from the job controls.'),{status:409});
 fs.mkdirSync(folder,{recursive:true});const lock=path.join(folder,'run.lock');
 if(status().running)return;
 if(fs.existsSync(lock)){const pid=Number(fs.readFileSync(lock,'utf8'));if(!Number.isInteger(pid)||pid<=0)throw Error('Invalid historical backfill lock');try{process.kill(pid,0);return;}catch(e){if(e.code!=='ESRCH')throw e;}fs.unlinkSync(lock);}
 const python=process.env.RESEARCH_NEWS_PYTHON||path.join(backend,'.finbert-test-venv/Scripts/python.exe');
 let planFile=options.planFile;const previous=status().progress?.run;if(!symbols&&!planFile&&['paused','network_cooldown','partial'].includes(previous?.status))planFile=previous.planFile;
 if(planFile){const plans=path.join(folder,'plans')+path.sep;planFile=path.resolve(planFile);if(!planFile.startsWith(plans)||!fs.existsSync(planFile))throw Error('Invalid historical backfill plan');}
 const args=[path.join(backend,'scripts/backfillModelBHistory.py'),'--backend',backend];if(planFile)args.push('--plan',planFile);if(symbols)args.push('--symbols',symbols);if(retry)args.push('--retry');
 const log=fs.openSync(path.join(folder,'backfill.log'),'a');const child=spawn(python,args,{cwd:backend,env:process.env,windowsHide:true,stdio:['ignore',log,log]});fs.closeSync(log);launchedPid=child.pid;child.on('error',()=>console.warn('Historical Model B news worker could not start.'));child.on('exit',code=>{if(code===0)try{require('./researchReadiness').refresh();}catch(e){console.warn('Readiness refresh: '+e.message);}});child.unref();return child.pid;
}
function start(){if(process.env.ENABLE_MODEL_B_HISTORY==='false')return;setTimeout(()=>{try{launch();}catch(e){console.warn(e.message);}},8000).unref();}
module.exports={launch,start,status};
