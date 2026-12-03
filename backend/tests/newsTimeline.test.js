const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-timeline-'));process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');
const {pool}=require('../database/db');
test('timeline distinguishes frozen forecast inputs from reconstructed old data',async()=>{
 try{
  const insert=async day=>{const [r]=await pool.execute("INSERT INTO predictions(symbol,variant,as_of_date,predicted_return_pct,created_at,actual_return_pct) VALUES('AAA','market_osint',?,1,?,2)",[day,day+' 23:00:00']);return r.insertId;};
  const old=await insert('2026-10-13'),fresh=await insert('2026-10-14');
  await pool.execute("INSERT INTO news_daily(symbol,date,article_count,avg_sentiment) VALUES('AAA','2026-10-12',3,.2)");
  await pool.execute('INSERT INTO forecast_archive(prediction_id,symbol,variant,as_of_date,base_close,model_metadata) VALUES(?,?,?,?,?,?)',[fresh,'AAA','market_osint','2026-10-14',100,JSON.stringify({forecastInputs:{newsDateUsed:'2026-10-12',featureNames:['sentiment'],values:[.2]}})]);
  const {timeline}=require('../services/newsTimeline');const frozen=await timeline('AAA',fresh);
  assert.equal(frozen.verified,true);assert.deepEqual(frozen.inputs.values,[.2]);assert.equal(frozen.availablePriorAggregate,null);
  const legacy=await timeline('AAA',old);assert.equal(legacy.verified,false);assert.equal(legacy.inputs,null);assert.equal(legacy.availablePriorAggregate.date,'2026-10-12');
  assert.equal((await timeline('BBB')).selected,null);await assert.rejects(timeline('AAA',999),/latest 60/);
  await pool.execute('INSERT INTO prediction_outcomes(prediction_id,date,base_close,actual_close) VALUES(?,?,?,?)',[fresh,'2026-10-15',100,102]);
  await pool.execute("INSERT INTO companies(symbol,company,sector) VALUES('AAA','Alpha','Technology')");
  const errors=await require('../services/exploration').errors({symbol:'AAA',method:'market_osint',horizonDays:1});
  // The old forecast has no preserved base; only the verified row is compared.
  assert.equal(errors.count,1);assert.equal(errors.byStock[0].mae,1);assert.equal(errors.byStock[0].baseline.mae,2);
  assert.equal(errors.bySector[0].name,'Technology');assert.equal(errors.byCondition[0].name,'Rise above 1%');
  assert.equal(errors.worst[0].absoluteError,1);
 }finally{await pool.end();fs.rmSync(root,{recursive:true,force:true});}
});
