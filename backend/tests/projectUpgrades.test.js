const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const folder=fs.mkdtempSync(path.join(__dirname,'tmp-upgrades-'));process.env.SQLITE_PATH=path.join(folder,'test.sqlite');
const {pool}=require('../database/db'),risk=require('../services/portfolioRiskInsights');
test.after(async()=>{await pool.end();fs.rmSync(folder,{recursive:true,force:true});});
test('risk uses common valuation dates, suppresses incomplete weights, and measures portfolio drawdown',()=>{
 const holdings=[{symbol:'AAA',shares:2},{symbol:'BBB',shares:1}],companies=[{symbol:'AAA',sector:'Tech'},{symbol:'BBB',sector:'Health'}];
 let result=risk.calculate(holdings,[{symbol:'AAA',date:'2026-01-01',close:100},{symbol:'BBB',date:'2026-01-01',close:200},{symbol:'AAA',date:'2026-01-02',close:80},{symbol:'BBB',date:'2026-01-02',close:200}],companies);
 assert.equal(result.knownValue,360);assert.ok(Math.abs(result.maxDrawdown+10)<1e-10);assert.equal(result.scenarios[0].loss,36);assert.equal(result.scenarios[0].remainingValue,324);assert.equal(result.correlations[0].correlation,null);
 result=risk.calculate(holdings,[{symbol:'AAA',date:'2026-01-02',close:80},{symbol:'BBB',date:'2026-01-01',close:200}],companies);assert.equal(result.complete,false);assert.deepEqual(result.missing,['BBB']);assert.deepEqual(result.scenarios,[]);assert.equal(result.sectors[0].weight,null);
 assert.equal(risk.correlation(Array.from({length:20},(_,i)=>i),Array.from({length:20},(_,i)=>-i)),-1);assert.equal(risk.correlation(Array(20).fill(1),Array(20).fill(1)),null);
});
test('coverage and two-horizon scorecard work with missing data and no evaluated outcomes',async()=>{
 for(const symbol of ['AAA','BBB']){await pool.execute('INSERT INTO companies(symbol,company,sector) VALUES(?,?,?)',[symbol,symbol+' Company','Tech']);await pool.execute('INSERT INTO sp500_members(symbol) VALUES(?)',[symbol]);}
 await pool.execute('INSERT INTO stock_prices(symbol,date,close) VALUES(?,?,?)',['AAA','2026-10-16',100]);
 const coverage=await require('../services/dataCoverage').report();assert.equal(coverage.total,2);assert.equal(coverage.stocks.find(s=>s.symbol==='BBB').price.sessions,0);assert.ok(coverage.stocks.find(s=>s.symbol==='BBB').missing.includes('No stored prices'));
 const overview=await require('../services/performanceOverview').report();assert.equal(overview.rows.length,6);assert.ok(overview.rows.filter(r=>r.method!=='svr').every(r=>r.count===0&&r.mae===null&&r.maeImprovement===null));
 const r=await risk.report({holdings:[{symbol:'AAA',shares:2},{symbol:'AAA',shares:1}]});assert.equal(r.knownValue,300);await assert.rejects(risk.report({holdings:[{symbol:'AAA',shares:Infinity}]}),/positive shares/);
});
test('ticker mappings require explicit issuer verification and evidence',()=>{
 const {validate}=require('../services/newsAliases');assert.throws(()=>validate({symbol:'AAA',providerSymbol:'BBB',reviewed:false}),/confirm/);
 assert.throws(()=>validate({symbol:'AAA',providerSymbol:'../bad',reviewed:true,company:'Issuer',reason:'Changed ticker',source:'Issuer site'}),/Provide/);
 assert.equal(validate({symbol:'AAA',providerSymbol:'AAA.A',reviewed:true,company:'Issuer',reason:'Same issuer, provider punctuation',source:'Issuer investor relations'}).providerSymbol,'AAA.A');
});
