const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-reliability-'));process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');
const {pool}=require('../database/db');
const calendar=require('../services/marketSessions');
test.after(async()=>{await pool.end();fs.rmSync(root,{recursive:true,force:true});});
test('verified sessions handle holidays and missing prices without shifting a weekly target',()=>{
 assert.equal(calendar.isSession('2025-01-09'),false);assert.equal(calendar.isSession('2028-01-03'),true);
 const expected=calendar.following('2026-07-02',5);assert.deepEqual(expected,['2026-07-06','2026-07-07','2026-07-08','2026-07-09','2026-07-10']);
 const history=['2026-07-06','2026-07-08','2026-07-09','2026-07-10','2026-07-13'].map(date=>({date,close:100}));
 const quality=calendar.checkHorizon('2026-07-02',history,'2026-07-13');assert.equal(quality.status,'missing_sessions');assert.deepEqual(quality.missing,['2026-07-07']);assert.equal(quality.targetDate,'2026-07-10');
 assert.equal(calendar.checkHorizon('2029-01-02',[],'2029-01-03').status,'calendar_unavailable');
});
test('diagnostics distinguish historical news, fresh news, SEC warnings and failures',()=>{
 const {diagnose}=require('../services/modelBDiagnostics');
 const prices=Array.from({length:160},(_,i)=>({date:new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10)}));
 const row=diagnose({symbol:'AAA',prices,live:[],historical:prices.map(p=>({date:p.date})),models:[{horizonDays:1,available:true},{horizonDays:5,available:true}],secDays:0,stages:[{stage:'train',status:'failed',reason:'Training failed',horizon_days:5}]});
 assert.ok(row.horizons.every(h=>h.eligibleSessions>=100));assert.ok(row.issues.some(issue=>issue.code==='live_news'));assert.ok(row.issues.some(issue=>issue.code==='sec_missing'&&!issue.blocking));assert.ok(row.issues.some(issue=>issue.code==='training_error'));assert.ok(!row.issues.some(issue=>issue.code==='historical_news'));
});
test('targeted Model B evaluation leaves Model A and the other horizon untouched',async()=>{
 for(const [date,close] of [['2025-02-03',100],['2025-02-04',102]])await pool.execute('INSERT INTO stock_prices(symbol,date,close) VALUES(?,?,?)',['TARGET',date,close]);
 for(const [variant,horizon] of [['market','next_trading_day'],['market_osint','next_trading_day'],['market_osint','five_trading_days']])await pool.execute('INSERT INTO predictions(symbol,variant,as_of_date,horizon,predicted_return_pct,predicted_price) VALUES(?,?,?,?,?,?)',['TARGET',variant,'2025-02-03',horizon,1,101]);
 await require('../scripts/stockWorkflowWorker').main('TARGET',null,{variant:'market_osint',horizonDays:1,stage:'evaluate'});
 const [rows]=await pool.query("SELECT variant,horizon,actual_return_pct FROM predictions WHERE symbol='TARGET'");
 assert.equal(rows.find(row=>row.variant==='market').actual_return_pct,null);assert.equal(rows.find(row=>row.horizon==='five_trading_days').actual_return_pct,null);assert.equal(rows.find(row=>row.variant==='market_osint'&&row.horizon==='next_trading_day').actual_return_pct,2);
});
test('stock win counts and cumulative results use identical matched baseline outcomes',()=>{
 const {wins,progressSeries}=require('../services/resultProgress');
 const stocks=[{symbol:'A',scores:[{method:'market',mae:1},{method:'zero_return',mae:2}]},{symbol:'B',scores:[{method:'market',mae:3},{method:'zero_return',mae:2}]}];
 assert.deepEqual(wins(stocks,['market','zero_return'])[0],{method:'market',beating:1,tied:0,behind:1,compared:2});
 const progress=progressSeries([{symbol:'A',asOfDate:'2026-10-13',actual:2,forecasts:{market:1,zero_return:0}},{symbol:'B',asOfDate:'2026-10-14',actual:2,forecasts:{market:4,zero_return:0}}],['market','zero_return']);
 assert.equal(progress[1].outcomes,2);assert.equal(progress[1].scores[0].mae,1.5);assert.equal(progress[1].scores[1].mae,2);
});
