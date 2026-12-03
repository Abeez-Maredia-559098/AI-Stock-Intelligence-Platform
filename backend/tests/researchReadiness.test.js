const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-readiness-'));process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');process.env.RESEARCH_READINESS_DIR=path.join(root,'readiness');process.env.NEWS_COUNT_EXPERIMENT_DIR=path.join(root,'experiment');
const {pool}=require('../database/db'),gaps=require('../services/researchNewsGaps'),periods=require('../services/newsCountPeriods');
test.after(async()=>{await pool.end();fs.rmSync(root,{recursive:true,force:true});});
test('missing sessions require strictly prior fresh news, with exact month counts and merged provider ranges',()=>{
 const row=(date,newsDateUsed)=>({date,newsDateUsed,features:[0,0,0,0,0,0,0,.2,1]});
 const train=[row('2026-01-30','2026-01-29'),row('2026-02-02','2026-02-02'),row('2026-02-03','2026-01-01')],testRows=[row('2026-02-04',null)];
 const result=gaps.describe([{train,test:testRows,audit:{trainNews:{newsPercent:100/3,distinctNewsDays:1,newsRows:1},testNews:{newsPercent:0,newsRows:0}}}]);
 assert.equal(result.missingSessions,3);assert.equal(result.months[0].covered,1);assert.equal(result.months[1].missing,3);assert.deepEqual(result.missingRanges,[{from:'2026-01-26',to:'2026-02-03'}]);assert.equal(result.folds[0].additionalTrainSessions,2);
});
test('targeted backfill ranks nearest readiness, subtracts recent checked intervals and caps requested days',()=>{
 const p=periods.recent('2026-10-16'),stock=(symbol,coverage,status='needs_news')=>({symbol,periods:{recent:{status,minCoverage:coverage,missingSessions:100,missingRanges:[{from:'2024-01-01',to:'2025-12-31'}]}}});
 const report={periods:[p],stocks:[stock('BBB',20),stock('AAA',79),stock('CCC',100,'ready'),stock('DDD',0,'needs_prices')]};
 const checked={AAA:[{from:'2024-01-01',to:'2024-01-31',checkedAt:'2026-10-18T12:00:00Z'}]};
 const plan=gaps.plan(report,{maxStocks:1,maxDaysPerStock:7},checked,Date.parse('2026-10-18T13:00:00Z'));assert.deepEqual(plan.symbols,['AAA']);assert.deepEqual(plan.stocks[0].ranges,[{from:'2024-02-01',to:'2024-02-07'}]);assert.throws(()=>gaps.plan(report,{maxStocks:99}),/1–10/);
});
test('recent period uses sufficient bounded history without changing original periods',()=>{
 const history=[],news=new Map();for(let i=0;i<560;i++){const date=gaps.add('2024-10-01',i);if([0,6].includes(new Date(date+'T12:00:00Z').getUTCDay()))continue;const close=100+i*.1+Math.sin(i);history.push({date,open:close-.2,close,high:close+1,low:close-1,volume:1000+i});news.set(date,{sentiment:Math.sin(i)*.2,articleCount:1+i%3,positiveCount:i%2,negativeCount:(i+1)%2});}
 assert.equal(periods.recentCutoff('2026-10-16',new Date('2026-10-19T12:00:00Z')),'2026-09-30');
 const period=periods.recent(history.at(-1).date),snapshot={history,news,sec:new Map(),errors:{}};const result=gaps.inspect(snapshot,period);assert.equal(result.ready,true);assert.equal(result.folds.length,1);assert.equal(result.folds[0].testSamples,21);assert.ok(result.folds[0].trainSamples>=252);assert.ok(result.folds[0].trainSamples<280);assert.equal(result.folds[0].trainNewsPercent,100);assert.equal(periods.ORIGINAL[0].from,'2024-01-01');
 const missing=gaps.inspect({...snapshot,news:new Map()},period);assert.equal(missing.ready,false);assert.ok(missing.months.some(m=>m.missing>0));
 const old={stocks:[{symbol:'AAA',periods:{recent:{ready:false}}}]},current={stocks:[{symbol:'AAA',periods:{recent:{ready:true}}}]};gaps.markTransitions(current,old,'2026-10-18T13:00:00Z');assert.equal(current.stocks[0].periods.recent.becameReadyAt,'2026-10-18T13:00:00Z');
});
test('automatic readiness worker persists all-stock checks and exposes compact summaries with selected monthly detail',async()=>{
 for(const symbol of ['AAA','BBB'])await pool.execute('INSERT INTO sp500_members(symbol) VALUES(?)',[symbol]);
 const service=require('../services/researchReadiness');service.refresh();let report;for(let i=0;i<150;i++){report=service.status('AAA');if(!report.running)break;await new Promise(r=>setTimeout(r,100));}
 assert.equal(report.activity.status,'completed');assert.equal(report.stocks.length,2);assert.equal(report.stocks[0].periods.q4.status,'needs_prices');assert.equal(report.stocks[0].periods.q4.months,undefined);assert.deepEqual(report.selected.periods.q4.months,[]);assert.ok(report.checkedAt);
 const {atomicJson}=require('../services/atomicJson');const saved=service.read('report.json');saved.stocks[0].periods.q4.ready=true;saved.stocks[0].periods.q4.becameReadyAt=new Date().toISOString();atomicJson(path.join(service.folder,'report.json'),saved);assert.equal(service.status().stocks[0].periods.q4.newlyReady,true);service.acknowledge();assert.equal(service.status().stocks[0].periods.q4.newlyReady,false);
});
