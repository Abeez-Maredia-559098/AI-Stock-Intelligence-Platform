const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {createTrial}=require('../services/svrForwardTrial');
test('weekly SVR waits for five later stored sessions and preserves the first matched forecast',async()=>{
 const root=fs.mkdtempSync(path.join(__dirname,'tmp-weekly-svr-'));
 let now=new Date('2026-10-13T23:00:00Z'),fits=0;
 let rows=Array.from({length:1040},(_,i)=>({date:new Date(Date.UTC(2026,9,13)-(1039-i)*86400000).toISOString().slice(0,10),close:100}));
 const trial=createTrial({root,horizonDays:5,universe:()=>[{symbol:'AAPL'}],history:async()=>rows,build:h=>h.map(r=>({...r,features:Array(7).fill(0),target:.1})),identity:()=>({sha256:'same',trainedUntil:'2026-10-12'}),predict:async()=>({asOfDate:rows.at(-1).date,currentClose:rows.at(-1).close,predictedReturnPct:1,horizonDays:5}),fit:async payload=>{fits++;assert.ok(payload.targets.every(Number.isFinite));return {intercept:.5,support:[],dual:[],gamma:1,mean:Array(7).fill(0),scale:Array(7).fill(1)};},now:()=>now});
 try{
  trial.configure(true);await trial.run();const first=trial.export().records[0];assert.equal(first.horizonDays,5);
  await trial.run();assert.deepEqual(trial.export().records.map(({quality,...record})=>record),[first]);
  const dates=['2026-10-14','2026-10-15','2026-10-16','2026-10-19','2026-10-20'];
  for(let i=0;i<dates.length;i++){
   now=new Date(dates[i]+'T23:00:00Z');rows.push({date:dates[i],close:101+i});await trial.run();
   const record=trial.export().records[0];assert.deepEqual(record.forecasts,first.forecasts);
   if(i<4)assert.equal(record.outcome,null);else assert.equal(record.outcome.date,'2026-10-20');
  }
  assert.equal(trial.get().stocks[0].scores.svr.count,1);assert.equal(fits,1);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
