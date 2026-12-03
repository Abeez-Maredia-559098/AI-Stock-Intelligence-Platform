const test=require('node:test'),assert=require('node:assert/strict');
const {withTargets,chronologicalSplit,horizonKey}=require('../services/forecastHorizons');
const {compare,recordedInWindow}=require('../services/projectInsights');
test('five-session targets follow observed sessions across weekends, and purge boundary overlap',()=>{
 const dates=['2020-01-02','2020-01-03','2020-01-06','2020-01-07','2020-01-08','2020-01-09','2020-01-10','2020-01-13','2020-01-14','2020-01-15','2020-01-16','2020-01-17','2020-01-21','2020-01-22','2020-01-23'];
 const history=dates.map((date,i)=>({date,close:100+i}));
 const rows=withTargets(history,history,5);
 assert.equal(rows[0].targetDate,'2020-01-09');assert.ok(Math.abs(rows[0].target-5)<1e-10);assert.equal(rows.at(-1).target,null);
 const split=chronologicalSplit(rows.filter(r=>r.target!==null),5);
 assert.ok(split.train.every(r=>r.targetDate<split.test[0].date));
 assert.equal(horizonKey(5),'five_trading_days');assert.throws(()=>horizonKey(7));
});
test('comparison requires identical dates and closes; zero return shares the cohort',()=>{
 const common={symbol:'A',asOfDate:'2020-01-02',horizonDays:1,actual:2,outcomeDate:'2020-01-03',baseClose:100};
 const records=[{...common,method:'market',predicted:1},{...common,method:'market_osint',predicted:3},{...common,method:'svr',predicted:2}];
 const report=compare(records);assert.equal(report.matchedOutcomes,1);assert.equal(report.scores.find(s=>s.method==='svr').mae,0);assert.equal(report.scores.find(s=>s.method==='zero_return').mae,2);
 assert.equal(compare(records.slice(0,2)).matchedOutcomes,0);
 assert.equal(compare([...records.slice(0,2),{...records[2],outcomeDate:'2020-01-06'}]).matchedOutcomes,0);
 assert.equal(compare(records.slice(0,1),['market','zero_return']).matchedOutcomes,1);
 assert.equal(recordedInWindow('2026-10-13','2026-10-13T21:00:00Z'),false);
 assert.equal(recordedInWindow('2026-10-13','2026-10-13T23:00:00Z'),true);
 assert.equal(recordedInWindow('2026-10-13','2026-10-14T14:00:00Z'),true);
 assert.equal(recordedInWindow('2026-10-13',null),false);
});
