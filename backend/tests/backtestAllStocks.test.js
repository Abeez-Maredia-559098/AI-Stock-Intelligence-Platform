const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-all-stock-backtest-'));
process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');
const {pool}=require('../database/db');
test('all-stock research resolves the imported universe and isolates work in a child process',async()=>{
 let job;
 try{
  const members=['AAA','BBB','CCC','DDD','EEE','FFF'];
  for(const symbol of members)await pool.execute('INSERT INTO sp500_members(symbol) VALUES(?)',[symbol]);
  const research=require('../services/backtesting');
  assert.deepEqual(research.optionsFor({allStocks:true}).symbols,members);
  assert.throws(()=>research.optionsFor({symbols:members}));
  assert.equal(require('../services/featureAblation').indices('both').length,15);
  job=research.startJob({allStocks:true,mode:'ablation',from:'2020-01-01',to:'2021-01-01',epochs:1,testSessions:21});
  assert.throws(()=>research.startJob({allStocks:true}),e=>e.status===409);
  let state;const deadline=Date.now()+15000;
  while(Date.now()<deadline){state=research.readJob(job.id);if(state.status!=='running')break;await new Promise(resolve=>setTimeout(resolve,100));}
  assert.equal(state.status,'failed');assert.equal(state.result.failures.length,6);assert.equal(state.result.seedRuns.length,5);
  assert.ok(state.finishedAt);assert.deepEqual(state.options.symbols,members);
 }finally{
  await pool.end();
  if(job){const folder=path.resolve(__dirname,'../backtest-runs');const report=path.join(folder,job.id+'.report');fs.rmSync(report,{force:true});fs.rmSync(report+'.tmp',{force:true});const checkpoint=path.resolve(folder,job.id+'.checkpoints');if(checkpoint.startsWith(folder+path.sep)&&/^[a-zA-Z0-9-]+$/.test(job.id))fs.rmSync(checkpoint,{recursive:true,force:true});}
  fs.rmSync(root,{recursive:true,force:true});
 }
});
