const fs=require('fs'),path=require('path');
const {atomicJson}=require('../services/atomicJson');
const {runExperiment}=require('../services/backtesting');
const {pool}=require('../database/db');
process.once('message',async job=>{
 const file=path.join(__dirname,'../backtest-runs',job.id+'.report');
 const save=()=>atomicJson(file,job);
 try{
  const store=require('../services/researchCheckpoint').createStore(path.join(__dirname,'../backtest-runs',job.id+'.checkpoints'),job.options);
  job.resumable=true;save();
  job.result=await runExperiment(job.options,message=>{job.message=message;save();},partial=>{job.result=partial;save();},{store});
  job.status=job.result.seedRuns.some(run=>run.stocks.some(stock=>stock.records.some(row=>[row.market,row.neural_market,row.ridge_market].some(Number.isFinite))))?'completed':'failed';
  job.message=job.status==='completed'?'Historical test completed':'No stocks could be tested';
 }catch(error){job.status='failed';job.message=error.message;}
 finally{job.finishedAt=new Date().toISOString();save();await pool.end();process.disconnect?.();}
});
// Do not leave an expensive orphan experiment after the backend stops.
process.on('disconnect',()=>process.exit());
