const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {createTrial}=require('../services/svrForwardTrial');
const tests=__dirname;
function fixture(extra={}) {
 const root=fs.mkdtempSync(path.join(tests,'svr-test-'));
 let current=new Date('2026-10-13T23:00:00Z');
 let rows=Array.from({length:1020},(_,i)=>({date:new Date(Date.UTC(2026,9,13)-(1019-i)*86400000).toISOString().slice(0,10),close:100}));
 const deps={root,universe:()=>[{symbol:'ACGL',company:'Arch Capital'},{symbol:'NVDA',company:'NVIDIA'},{symbol:'FAIL',company:'No model'}],history:async()=>rows,build:h=>h.map((r,i)=>({...r,features:Array(7).fill(0),target:i===h.length-1?NaN:.1})),identity:s=>{if(s==='FAIL')throw Error('Saved market model missing');return {sha256:'fixed',trainedUntil:'2026-10-12'};},predict:async(s,method)=>{assert.equal(method,'market');return {asOfDate:rows.at(-1).date,currentClose:rows.at(-1).close,predictedReturnPct:.2};},fit:async()=>({intercept:.1,support:[Array(7).fill(0)],dual:[0],gamma:1,mean:Array(7).fill(0),scale:Array(7).fill(1),sklearnVersion:'test'}),now:()=>current,...extra};
 return {trial:createTrial(deps),root,setNext:()=>{current=new Date('2026-10-14T23:00:00Z');rows=[...rows,{date:'2026-10-14',close:101}];},cleanup:()=>{assert.ok(root.startsWith(tests+path.sep));fs.rmSync(root,{recursive:true,force:true});}};
}
test('all imported stocks; no OSINT dependency; immutable forecasts; matched evaluation; isolated failures',async()=>{
 const f=fixture();try{f.trial.configure(true);await f.trial.run();const first=f.trial.export();assert.equal(first.records.length,2);assert.ok(first.records.every(r=>!r.forecasts.market_osint));assert.equal(first.progress.processed,3);assert.equal(first.status.filter(s=>s.error).length,1);await f.trial.run();assert.deepEqual(f.trial.export().records,first.records);f.setNext();await f.trial.run();const report=f.trial.get('NVDA');const nvda=report.stocks.find(s=>s.symbol==='NVDA');assert.equal(nvda.company,'NVIDIA');assert.equal(nvda.scores.svr.count,1);assert.equal(nvda.scores.market.count,1);assert.equal(nvda.scores.zero_return.count,1);assert.equal(nvda.records[1].outcome.date,'2026-10-14');assert.equal(report.stocks.find(s=>s.symbol==='ACGL').records.length,0);}finally{f.cleanup();}
});
test('pause during fitting preserves state and stops new forecasts',async()=>{
 let enter,finish;const entered=new Promise(r=>enter=r),gate=new Promise(r=>finish=r);
 const f=fixture({fit:async()=>{enter();await gate;return {intercept:0,support:[],dual:[],gamma:1,mean:Array(7).fill(0),scale:Array(7).fill(1)};}});
 try{f.trial.configure(true);const running=f.trial.run();await entered;f.trial.configure(false);finish();await running;assert.equal(f.trial.get().enabled,false);assert.equal(f.trial.export().records.length,0);}finally{f.cleanup();}
});

