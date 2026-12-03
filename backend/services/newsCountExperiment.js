const fs=require('fs'),path=require('path'),{atomicJson}=require('./atomicJson');
const folder=process.env.NEWS_COUNT_EXPERIMENT_DIR||path.join(__dirname,'../storage/news-count-experiment'),progressFile=path.join(folder,'progress.json');
const PERIODS=require('./newsCountPeriods').ORIGINAL;
function read(){try{return JSON.parse(fs.readFileSync(progressFile,'utf8'));}catch(e){if(e.code==='ENOENT')return null;throw e;}}
function alive(pid){try{if(!Number.isInteger(pid)||pid<=0)return false;process.kill(pid,0);return true;}catch{return false;}}
function paused(){try{return JSON.parse(fs.readFileSync(path.join(folder,'control.json'),'utf8')).paused===true;}catch{return false;}}
function status(symbol){
 const state=read(),running=alive(state?.pid),recent=require('./researchReadiness').read('report.json')?.periods?.find(p=>p.id==='recent')||state?.periodDefinitions?.recent,periods=[...PERIODS,...(recent?[recent]:[])];
 const result=state?{...state,running,status:state.status==='running'&&!running?'interrupted':state.status,pauseRequested:paused(),periods}:{status:'not_started',running:false,periods,stocks:[]};
 if(symbol){if(!/^[A-Z0-9.-]{1,15}$/.test(symbol))throw Object.assign(Error('Invalid stock symbol.'),{status:400});result.selected=Object.fromEntries(periods.map(p=>{const definition=state?.periodDefinitions?.[p.id]||p;try{return [p.id,JSON.parse(fs.readFileSync(path.join(folder,(definition.resultKey||p.id)+'-'+symbol+'.json'),'utf8'))];}catch(e){if(e.code==='ENOENT')return [p.id,null];throw e;}}));}return result;
}
let starting=false;
async function launch(input={}){
 if(starting)throw Object.assign(Error('The experiment is starting.'),{status:409});starting=true;try{
 if(status().running)throw Object.assign(Error('The all-stock count experiment is already running.'),{status:409});
 const {pool}=require('../database/db'),[stocks]=await pool.query('SELECT m.symbol,c.company FROM sp500_members m LEFT JOIN companies c ON c.symbol=m.symbol ORDER BY m.symbol'),[latest]=await pool.query('SELECT MAX(date) date FROM stock_prices');if(!stocks.length)throw Object.assign(Error('Import the stock list first.'),{status:400});
 const recent=require('./newsCountPeriods').recent(require('./newsCountPeriods').recentCutoff(latest[0]?.date)),available=[...PERIODS,...(recent?[recent]:[])],ids=input.periodIds||PERIODS.map(p=>p.id);
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!available.some(p=>p.id===id)))throw Object.assign(Error('Choose available evaluation periods. Recent evaluation needs stored market prices.'),{status:400});
 const selected=available.filter(p=>ids.includes(p.id));fs.mkdirSync(folder,{recursive:true});atomicJson(path.join(folder,'control.json'),{paused:false});const previous=read();
 const priorPeriod=(symbol,p)=>{const old=previous?.stocks.find(r=>r.symbol===symbol)?.periods[p.id],changed=p.id==='recent'&&previous?.periodDefinitions?.recent?.to!==p.to;return changed||old?.status==='insufficient_coverage'?{status:'pending',generation:require('crypto').randomUUID(),previousAttempt:old?.finishedAt}:old||{status:'pending'};};
 const state={...previous,status:'running',startedAt:previous?.startedAt||new Date().toISOString(),resumedAt:new Date().toISOString(),finishedAt:null,current:null,runPeriods:selected,periodDefinitions:{...previous?.periodDefinitions,...Object.fromEntries(selected.map(p=>[p.id,p]))},stocks:stocks.map(s=>({...s,periods:{...previous?.stocks.find(r=>r.symbol===s.symbol)?.periods,...Object.fromEntries(selected.map(p=>[p.id,priorPeriod(s.symbol,p)]))}}))};
 const log=fs.openSync(path.join(folder,'worker.log'),'a');let child;try{child=require('child_process').spawn(process.execPath,[path.join(__dirname,'../scripts/newsCountWorker.js')],{cwd:path.join(__dirname,'..'),env:process.env,windowsHide:true,stdio:['ignore',log,log,'ipc']});}finally{fs.closeSync(log);}
 state.pid=child.pid;atomicJson(progressFile,state);child.on('error',()=>{const value=read();if(value?.pid===child.pid){value.status='failed';value.message='Experiment worker could not start; saved checkpoints retained.';atomicJson(progressFile,value);}});child.send({type:'start'});child.unref();child.channel?.unref();return status();
 }finally{starting=false;}
}
function pause(){fs.mkdirSync(folder,{recursive:true});atomicJson(path.join(folder,'control.json'),{paused:true});return status();}
// Keep complete paired outcome sets across seeds; five seeds are not five independent market samples.
function summarize(seedRuns,groups){
 if(!seedRuns.length)return {rows:[]};
 const {metrics}=require('./backtesting'),rows=[];let baseline=null;
 for(const family of ['neural','ridge'])for(const group of groups){const keys=seedRuns.map(run=>new Map(run.records.filter(r=>Number.isFinite(r[family+'_'+group+'_original'])&&Number.isFinite(r[family+'_'+group+'_candidate'])).map(r=>[r.date+'|'+r.targetDate,r])));const common=[...keys[0].keys()].filter(key=>keys.every(map=>map.has(key)));if(!common.length)continue;const scores=keys.map(map=>{const records=common.map(key=>map.get(key));return {original:metrics(records,family+'_'+group+'_original'),candidate:metrics(records,family+'_'+group+'_candidate')};});const mean=version=>Object.fromEntries(['mae','rmse','directionalAccuracy'].map(key=>[key,scores.reduce((sum,s)=>sum+s[version][key],0)/scores.length]));const records=common.map(key=>keys[0].get(key));rows.push({family,group,count:common.length,completedSeeds:seedRuns.length,original:mean('original'),candidate:mean('candidate'),perSeed:scores});baseline={zero:metrics(records,'zero'),alwaysUp:100*records.filter(r=>r.actual>0).length/records.length};}
 return {rows,...baseline};
}
module.exports={folder,progressFile,PERIODS,read,paused,status,launch,pause,summarize};
