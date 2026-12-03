const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const m=require('../services/crashMonitor'),dir=path.join(__dirname,'..','crash-data');
const prices=m.csv(fs.readFileSync(path.join(dir,'sp500.csv'),'utf8'),'index');
const vix=m.csv(fs.readFileSync(path.join(dir,'vix.csv'),'utf8'),'VIX');
assert.throws(()=>m.csv('Date,Close\n2024-02-30,100','bad'),/Invalid/);
assert.throws(()=>m.csv('Date,Close\n2024-01-01,100\n2024-01-01,101','bad'),/Duplicate/);
const all=m.features(prices,vix),cut=prices.findIndex(p=>p.date>='2020-02-19');
assert.deepEqual(m.features(prices.slice(0,cut+1),vix.filter(v=>v.date<=prices[cut].date)).at(-1),all.find(f=>f.index===cut),'Future rows cannot change earlier signals');
const missing=m.features(prices,[]).at(-1);assert.equal(missing.complete,false);assert.equal(missing.signals[3].active,null);
const synthetic=Array.from({length:264},(_,i)=>({date:String(i),close:i===263?90:100}));
const seed={index:200,close:100,complete:true};assert.equal(m.outcomes(synthetic,[seed])[0].event,true,'Include session 63');
assert.equal(m.outcomes(synthetic.slice(0,263),[seed]).length,0,'Incomplete horizons excluded');
const samples=m.independent(m.outcomes(prices,all));assert(samples.every((r,i)=>!i||r.index-samples[i-1].index>=63));
const result=m.analyze(prices,vix);assert.equal(result.estimate.eligible,false,'Current rule must not claim skill it lacks');
for(const r of result.validation.records){const past=m.independent(m.outcomes(prices,all).filter(x=>x.targetThrough<r.date));assert.deepEqual(m.rate(past,r.band).estimate,r.estimate,'Prediction uses only already completed outcomes');}
assert(result.episodes.some(e=>e.peakDate==='2007-10-09'&&e.troughDate==='2009-03-09'));
const stateFile=path.join(dir,'alerts.report'),original=fs.existsSync(stateFile)?fs.readFileSync(stateFile):null;
try {
  fs.writeFileSync(stateFile,JSON.stringify({lastDate:null,lastBand:null,alerts:[]}));
  const mock=(date,band,extra={})=>({asOfDate:date,current:{band,score:3,complete:true},stale:false,...extra});
  assert.equal(m.recordCheck(mock('2026-01-01','Watch')).alerts.length,1);
  assert.equal(m.recordCheck(mock('2026-01-01','Watch')).alerts.length,1);
  assert.equal(m.recordCheck(mock('2026-01-02','Watch')).alerts.length,1);
  assert.equal(m.recordCheck(mock('2026-01-03','Elevated')).alerts.length,2);
  assert.equal(m.recordCheck(mock('2026-01-02','Watch')).lastDate,'2026-01-03','Ignore older snapshots');
  assert.equal(m.recordCheck(mock('2026-01-04','Normal')).alerts.length,2);
  assert.equal(m.recordCheck(mock('2026-01-05','Watch',{stale:true})).alerts.length,2);
  assert.equal(m.recordCheck(mock('2026-01-05','Watch',{current:{band:'Watch',score:2,complete:false}})).lastDate,'2026-01-04');
  assert.equal(m.recordCheck(mock('2026-01-05','Watch')).alerts.length,3,'Fresh matching VIX can complete a previously skipped date');
} finally {if(original)fs.writeFileSync(stateFile,original);else fs.unlinkSync(stateFile);}
console.log('PASS: causal features, exact horizon, completed outcomes, historical episodes, invalid inputs, alert transitions and duplicates');
console.log(JSON.stringify({asOf:result.asOfDate,band:result.current.band,probabilityPublished:result.estimate.eligible,validation:result.validation.count,brier:result.validation.brier,baselineBrier:result.validation.baselineBrier},null,2));
