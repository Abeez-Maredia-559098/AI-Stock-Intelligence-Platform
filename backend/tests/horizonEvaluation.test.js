const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),os=require('os');
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'horizon-evaluation-'));
process.env.SQLITE_PATH=path.join(folder,'test.sqlite');
const {pool}=require('../database/db');
const {evaluatePendingPredictions}=require('../services/predictionEvaluationService');
test('daily and five-session evaluation stay separate and frozen base close is preserved',async()=>{
 try{
  for(const [date,close] of [['2025-02-03',100],['2025-02-04',101],['2025-02-05',102],['2025-02-06',103],['2025-02-07',104]])await pool.execute('INSERT INTO stock_prices(symbol,date,close) VALUES(?,?,?)',['A',date,close]);
  for(const horizon of ['next_trading_day','five_trading_days'])await pool.execute('INSERT INTO predictions(symbol,variant,as_of_date,horizon,predicted_return_pct,predicted_price) VALUES(?,?,?,?,?,?)',['A','market','2025-02-03',horizon,1,101]);
  await pool.execute("INSERT INTO predictions(symbol,variant,as_of_date) VALUES('B','market','2025-02-03')");
  const first=await evaluatePendingPredictions('A');assert.equal(first.pendingFound,2);assert.equal(first.evaluated,1);
  await pool.execute("INSERT INTO stock_prices(symbol,date,close) VALUES('A','2025-02-10',110)");
  const next=await evaluatePendingPredictions('A');assert.equal(next.evaluated,1);
  const [rows]=await pool.query("SELECT p.horizon,p.actual_return_pct,o.date FROM predictions p JOIN prediction_outcomes o ON o.prediction_id=p.id WHERE p.symbol='A' ORDER BY p.id");
  assert.equal(rows[0].date,'2025-02-04');assert.equal(rows[1].date,'2025-02-10');assert.ok(Math.abs(rows[1].actual_return_pct-10)<1e-10);
  const [b]=await pool.query("SELECT actual_close FROM predictions WHERE symbol='B'");assert.equal(b[0].actual_close,null);
 }finally{await pool.end();fs.rmSync(folder,{recursive:true,force:true});}
});
