const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {validateTrade}=require('../services/portfolioValidation');
test('trade inputs reject oversized symbols and unsafe quantities without blocking valid fractions',()=>{
 for(const shares of [0,-1,'',null,Infinity,'999999999999999999999999',1_000_000_001,true])assert.throws(()=>validateTrade({action:'BUY',symbol:'AAPL',shares}),e=>e.status===400);
 for(const symbol of ['', 'C'.repeat(40),'AAPL<script>','AA PL'])assert.throws(()=>validateTrade({action:'BUY',symbol,shares:1}),e=>e.status===400);
 assert.deepEqual(validateTrade({action:'buy',symbol:' brk.b ',shares:'0.25'}),{action:'BUY',symbol:'BRK.B',shares:.25});
 assert.equal(validateTrade({action:'SELL',symbol:'AAPL',shares:1_000_000_000}).shares,1_000_000_000);
});
test('simulation rejects unknown tickers, while a valid trade still computes from stored prices',async()=>{
 const root=fs.mkdtempSync(path.join(__dirname,'tmp-portfolio-validation-'));process.env.SQLITE_PATH=path.join(root,'test.sqlite');
 const {pool}=require('../database/db');
 try{
  await pool.execute("INSERT INTO companies(symbol,company,sector) VALUES('AAPL','Apple','Information Technology')");
  await pool.execute("INSERT INTO stock_prices(symbol,date,close) VALUES('AAPL','2020-01-02',110)");
  const {simulatePortfolio}=require('../services/portfolioService'),holdings=[{symbol:'AAPL',shares:10,avgPrice:100}];
  await assert.rejects(simulatePortfolio(holdings,{action:'BUY',symbol:'CCCCCCC',shares:1}),e=>e.status===400&&e.message.includes('stored company list'));
  await assert.rejects(simulatePortfolio(holdings,{action:'BUY',symbol:'AAPL',shares:1e30}),e=>e.status===400);
  const result=await simulatePortfolio(holdings,{action:'BUY',symbol:'AAPL',shares:2});
  assert.equal(result.after.holdings[0].shares,12);assert.equal(result.trade.estimatedTradeValue,220);
 }finally{await pool.end();fs.rmSync(root,{recursive:true,force:true});}
});
