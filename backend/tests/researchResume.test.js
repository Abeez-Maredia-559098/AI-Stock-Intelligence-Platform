const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-research-resume-'));process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');
const {pool}=require('../database/db');
const {createStore}=require('../services/researchCheckpoint');
test('research resumes completed stock/seed chunks using frozen inputs after live data changes',async()=>{
 try{
  for(const symbol of ['AAA','BBB'])for(let i=0;i<140;i++){
   const date=new Date(Date.UTC(2025,0,2+i)).toISOString().slice(0,10),close=100+i*.1+Math.sin(i/4);
   await pool.execute('INSERT INTO stock_prices(symbol,date,open,high,low,close,volume) VALUES(?,?,?,?,?,?,?)',[symbol,date,close-.1,close+1,close-1,close,1000+i]);
  }
  const options={symbols:['AAA','BBB'],mode:'ablation',from:'2025-01-02',to:'2025-12-31',epochs:1,testSessions:21,retrainEvery:21,minTrain:30,maxRows:2500};
  const folder=path.join(root,'checkpoints'),store=createStore(folder,options);
  const {runExperiment}=require('../services/backtesting');
  await assert.rejects(runExperiment(options,()=>{},report=>{if(report.progress?.completedStocks===1)throw Error('Simulated interruption');},{store}),/Simulated interruption/);
  const saved=store.read('result','11-AAA');assert.ok(saved);const modified=fs.statSync(path.join(folder,'result-11-AAA.json')).mtimeMs;
  await pool.execute('DELETE FROM stock_prices');
  const resumed=createStore(folder,options),report=await runExperiment(options,()=>{},()=>{},{store:resumed});
  assert.equal(report.seedRuns.length,5);assert.ok(report.seedRuns.every(run=>run.stocks.length===2));assert.deepEqual(report.seedRuns[0].stocks[0],saved.value);assert.equal(fs.statSync(path.join(folder,'result-11-AAA.json')).mtimeMs,modified);
  assert.throws(()=>createStore(folder,{...options,epochs:2}),/settings/);
  const corrupt=path.join(folder,'result-11-AAA.json'),record=JSON.parse(fs.readFileSync(corrupt,'utf8'));record.payload='{}';fs.writeFileSync(corrupt,JSON.stringify(record));assert.throws(()=>resumed.read('result','11-AAA'),/checksum/);
 }finally{await pool.end();fs.rmSync(root,{recursive:true,force:true});}
});
