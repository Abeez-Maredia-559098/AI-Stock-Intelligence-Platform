require('dotenv').config({quiet:true});
const fs=require('fs'),path=require('path'),batch=require('../services/newsCountExperiment'),{atomicJson}=require('../services/atomicJson');
process.on('disconnect',()=>process.exit());
process.once('message',async()=>{
 const {pool}=require('../database/db');let state=batch.read();
 const save=()=>atomicJson(batch.progressFile,state);
 try{
  const {createStore,hash,fingerprint}=require('../services/researchCheckpoint');const revision=hash(fingerprint()+fs.readFileSync(path.join(__dirname,'../services/runNewsCountStock.js'),'utf8'));
  for(const stock of state.stocks){for(const period of state.runPeriods||batch.PERIODS){if(batch.paused()){state.status='paused';break;}const previous=stock.periods[period.id];if(['completed','completed_partial','insufficient_coverage'].includes(previous.status))continue;
   state.current={symbol:stock.symbol,period:period.id};stock.periods[period.id]={...previous,status:'running',startedAt:new Date().toISOString()};save();
   try{const options={symbol:stock.symbol,period,seeds:[11,29,47,71,101],epochs:30};const store=createStore(path.join(batch.folder,'checkpoints',(period.resultKey||period.id)+'-'+stock.symbol+'-'+(previous.generation||'initial')),options,revision);
    const result=await require('../services/runNewsCountStock').run(stock.symbol,period,store,message=>{state.message=message;state.updatedAt=new Date().toISOString();save();});result.period=period;result.recordedAt=new Date().toISOString();atomicJson(path.join(batch.folder,(period.resultKey||period.id)+'-'+stock.symbol+'.json'),result);stock.periods[period.id]={...stock.periods[period.id],status:result.status,message:result.message||null,finishedAt:result.recordedAt};
   }catch(error){const coverage=/Not enough labeled rows|Insufficient strictly earlier|Not enough historical|No historical|history.*(?:short|available)|Fewer than/i.test(error.message);stock.periods[period.id]={...stock.periods[period.id],status:coverage?'insufficient_coverage':'failed',message:error.message,finishedAt:new Date().toISOString()};}
   save();
  }if(state.status==='paused')break;}
  if(state.status==='running')state.status=state.stocks.some(s=>(state.runPeriods||batch.PERIODS).some(p=>s.periods[p.id]?.status==='failed'))?'finished_with_issues':'completed';
 }catch(error){state.status='failed';state.message=error.message;}
 finally{state.current=null;state.finishedAt=new Date().toISOString();save();await pool.end();process.disconnect?.();}
});
