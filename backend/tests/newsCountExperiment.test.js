const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=fs.mkdtempSync(path.join(__dirname,'tmp-count-experiment-'));process.env.SQLITE_PATH=path.join(root,'fixture.sqlite');process.env.NEWS_COUNT_EXPERIMENT_DIR=path.join(root,'experiment');
const {pool}=require('../database/db'),batch=require('../services/newsCountExperiment');
test.after(async()=>{await pool.end();fs.rmSync(root,{recursive:true,force:true});});
test('count removal leaves sentiment and ratios intact; summaries require paired outcomes across seeds',()=>{
 const {withoutCount}=require('../services/runNewsCountStock');const rows=[{features:Array.from({length:15},(_,i)=>i),target:1}];assert.deepEqual(withoutCount(rows)[0].features,[0,1,2,3,4,5,6,7,9,10,11,12,13,14]);assert.equal(rows[0].features.length,15);
 const one={date:'2025-10-01',targetDate:'2025-10-02',actual:2,zero:0,neural_news_original:4,neural_news_candidate:3},two={...one,date:'2025-10-02',targetDate:'2025-10-03',neural_news_candidate:null};
 const result=batch.summarize([{seed:11,records:[one,two]},{seed:29,records:[one]}],['news']);assert.equal(result.rows[0].count,1);assert.equal(result.rows[0].original.mae,2);assert.equal(result.rows[0].candidate.mae,1);assert.equal(result.zero.mae,2);
});
test('all imported stocks receive both period statuses; insufficient history is not a fabricated result',async()=>{
 for(const symbol of ['AAA','BBB']){await pool.execute('INSERT INTO sp500_members(symbol) VALUES(?)',[symbol]);await pool.execute('INSERT INTO companies(symbol,company) VALUES(?,?)',[symbol,symbol+' company']);}
 const started=await batch.launch();assert.equal(started.stocks.length,2);assert.equal(started.stocks[0].periods.q4.status,'pending');await assert.rejects(batch.launch(),/already running/);
 let final;for(let i=0;i<100;i++){final=batch.status('AAA');if(!final.running)break;await new Promise(r=>setTimeout(r,100));}
 assert.equal(final.status,'completed');assert.ok(final.stocks.every(s=>Object.values(s.periods).every(p=>p.status==='insufficient_coverage')));assert.equal(final.selected.q4,null);assert.equal(final.selected.q1,null);
 const retry=await batch.launch();assert.equal(retry.stocks[0].periods.q4.status,'pending');assert.ok(retry.stocks[0].periods.q4.generation,'coverage retries receive fresh input snapshots');for(let i=0;i<100&&batch.status().running;i++)await new Promise(r=>setTimeout(r,100));assert.equal(batch.status().running,false);
});
test('original and candidate use identical rows and seeds, with unchanged controls reused',async()=>{
 const trainer=require('../ml/trainModel'),ablation=require('../services/featureAblation'),backtest=require('../services/backtesting'),ridge=require('../services/ridgeBacktestModel');
 const old={loadHistory:trainer.loadHistory,loadNewsMap:trainer.loadNewsMap,loadSecMap:trainer.loadSecMap,prepare:ablation.prepare,fitPredict:backtest.fitPredict,fitRidge:ridge.fitRidge,predictRidge:ridge.predictRidge};
 const sample={date:'2025-10-02',targetDate:'2025-10-03',target:1,features:Array.from({length:15},(_,i)=>i)},calls=[];
 try{
  trainer.loadHistory=async()=>[];trainer.loadNewsMap=trainer.loadSecMap=async()=>new Map();ablation.prepare=()=>[{train:[sample],test:[sample],audit:{reasons:{market:null,news:null,sec:null,both:null}}}];
  backtest.fitPredict=async(train,test,epochs,seed)=>{calls.push({train,test,epochs,seed});return test.map(()=>train[0].features.length/10);};ridge.fitRidge=train=>train;ridge.predictRidge=(train,test)=>test.map(()=>train[0].features.length/10);
  const store={get:async(kind,key,compute)=>({value:await compute(),sha256:'fixture'})};const result=await require('../services/runNewsCountStock').run('AAA',batch.PERIODS[0],store);
  assert.equal(result.status,'completed');assert.equal(result.rows.length,8);assert.equal(calls.length,30);assert.ok(calls.every(c=>c.epochs===30&&c.train[0].date===c.test[0].date));assert.ok(calls.filter(c=>c.train[0].features.length===10).every(c=>!c.train[0].features.includes(8)&&c.train[0].features.includes(9)));
  for(const row of result.rows.filter(r=>['market','sec'].includes(r.group)))assert.deepEqual(row.original,row.candidate);
 }finally{Object.assign(trainer,{loadHistory:old.loadHistory,loadNewsMap:old.loadNewsMap,loadSecMap:old.loadSecMap});ablation.prepare=old.prepare;backtest.fitPredict=old.fitPredict;ridge.fitRidge=old.fitRidge;ridge.predictRidge=old.predictRidge;}
});
test('recent-period dispatch pins its cutoff and preserves original-period evidence',async()=>{
 await pool.execute('INSERT INTO stock_prices(symbol,date,close) VALUES(?,?,?)',['AAA','2026-10-16',100]);
 const before=batch.read().stocks[0].periods.q4.finishedAt,expected=require('../services/newsCountPeriods').recentCutoff('2026-10-16');
 const started=await batch.launch({periodIds:['recent']});assert.equal(started.runPeriods.length,1);assert.equal(started.runPeriods[0].id,'recent');assert.equal(started.periodDefinitions.recent.to,expected);assert.equal(started.stocks[0].periods.q4.finishedAt,before);
 for(let i=0;i<100&&batch.status().running;i++)await new Promise(r=>setTimeout(r,100));assert.equal(batch.status().running,false);assert.equal(batch.read().stocks[0].periods.q4.finishedAt,before);assert.ok(fs.readdirSync(path.join(batch.folder,'checkpoints')).some(name=>name.startsWith('recent-'+expected+'-')));
});
