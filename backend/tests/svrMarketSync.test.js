const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {createBatch}=require('../services/svrMarketSync');
test('batch sync isolates failures, persists progress and rejects concurrent run',async()=>{
 const root=fs.mkdtempSync(path.join(__dirname,'sync-test-'));let release;const gate=new Promise(r=>release=r);let calls=[];
 const batch=createBatch({file:path.join(root,'state.json'),members:async()=>[{symbol:'A'},{symbol:'B'},{symbol:'C'}],sync:async symbol=>{calls.push(symbol);if(symbol==='A')await gate;if(symbol==='B')throw Error('provider down');return {latestDate:'2026-10-14'};},delay:async()=>{}});
 try{const job=batch.run();await assert.rejects(batch.run(),/already running/);release();await job;assert.deepEqual(calls,['A','B','C']);const s=batch.status();assert.equal(s.running,false);assert.equal(s.job.stocks.filter(x=>x.status==='completed').length,2);assert.equal(s.job.stocks.filter(x=>x.status==='failed').length,1);assert.ok(s.job.finishedAt);}finally{assert.ok(root.startsWith(__dirname+path.sep));fs.rmSync(root,{recursive:true,force:true});}
});
