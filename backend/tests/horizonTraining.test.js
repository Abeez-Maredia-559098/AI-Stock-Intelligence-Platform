const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-horizon-training-'));
process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');process.env.MODEL_EPOCHS='2';
const {pool}=require('../database/db');
test('separate neural models produce immutable one- and five-session forecasts',async()=>{
 try{
  let day=new Date('2020-01-02T00:00:00Z'),last;
  for(let i=0;i<180;i++){
   while([0,6].includes(day.getUTCDay()))day.setUTCDate(day.getUTCDate()+1);
   const date=day.toISOString().slice(0,10),close=100+i*.03+Math.sin(i/7);last=date;
   await pool.execute('INSERT INTO stock_prices(symbol,date,open,high,low,close,volume) VALUES(?,?,?,?,?,?,?)',['TEST',date,close-.1,close+1,close-1,close,1000+i]);day.setUTCDate(day.getUTCDate()+1);
   await pool.execute('INSERT INTO news_daily(symbol,date,avg_sentiment,article_count,positive_count,negative_count,source) VALUES(?,?,?,?,?,?,?)',['TEST',date,.1,2,1,0,'finnhub_prospective_headline_finbert_v1']);
  }
  const {trainModel}=require('../ml/trainModel'),{predictNextDay}=require('../ml/predict');
  for(const days of [1,5]) for(const variant of ['market','market_osint']){
   const model=await trainModel('TEST',{horizonDays:days,modelRoot:root,includeOsint:variant==='market_osint'});
   const metadata=JSON.parse(fs.readFileSync(path.join(model.modelDirectory,'metadata.json'),'utf8'));
   assert.equal(metadata.horizonDays,days);assert.ok(model.modelDirectory.endsWith('TEST-'+variant+(days===5?'-5d':'')));
   const first=await predictNextDay('TEST',variant,{horizonDays:days,modelRoot:root});
   assert.equal(first.asOfDate,last);assert.equal(first.horizonDays,days);assert.ok(Number.isFinite(first.predictedReturnPct));
   const repeat=await predictNextDay('TEST',variant,{horizonDays:days,modelRoot:root});assert.equal(repeat.predictedReturnPct,first.predictedReturnPct);
   const [archives]=await pool.execute('SELECT model_metadata FROM forecast_archive WHERE symbol=? AND variant=? AND as_of_date=? ORDER BY prediction_id DESC LIMIT 1',['TEST',variant,last]);
   const inputs=JSON.parse(archives[0].model_metadata).forecastInputs;
   assert.equal(inputs.asOfDate,last);assert.equal(inputs.values.length,variant==='market_osint'?15:7);
   assert.equal(inputs.newsDateUsed,first.newsDateUsed);
  }
  const [rows]=await pool.query('SELECT horizon,COUNT(*) n FROM predictions GROUP BY horizon');assert.equal(rows.length,2);assert.ok(rows.every(r=>r.n===2));
  const [runs]=await pool.query('SELECT variant FROM model_runs');assert.deepEqual(runs.map(r=>r.variant),['market','market_osint','market_5d','market_osint_5d']);
 }finally{await pool.end();fs.rmSync(root,{recursive:true,force:true});}
});
