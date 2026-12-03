const fs=require('fs'),path=require('path');
const SEEDS=[11,29,47,71,101],GROUPS=['market','news','sec','both'];
function withoutCount(rows){return rows.map(row=>({...row,features:row.features.filter((_,index)=>index!==8)}));}
function eligibility(folds){return Object.fromEntries(GROUPS.map(group=>[group,[...new Set(folds.map(f=>f.audit.reasons[group]).filter(Boolean))]]));}
async function run(symbol,period,store,progress=()=>{}){
 const trainer=require('../ml/trainModel'),ablation=require('./featureAblation'),backtest=require('./backtesting'),ridge=require('./ridgeBacktestModel');
 const options=require('./newsCountPeriods').options(period);
 const input=await store.get('input',symbol,async()=>{const history=await trainer.loadHistory(symbol,null),news=await trainer.loadNewsMap(symbol,{historical:true}),sec=await trainer.loadSecMap(symbol);return {history,news,sec,errors:{}};});
 const folds=ablation.prepare(input.value,options),reasons=eligibility(folds),affected=['news','both'].filter(g=>!reasons[g].length);
 const audit=folds.map(f=>f.audit);if(!affected.length)return {symbol,status:'insufficient_coverage',reasons,folds:audit,rows:[],message:'No complete paired news comparison: '+[...new Set([...reasons.news,...reasons.both])].join(' ')};
 const groups=GROUPS.filter(g=>!reasons[g].length),ridgeCache=new Map(),seedRuns=[];
 for(const seed of SEEDS){const completed=await store.get('seed',String(seed),async()=>{const records=[];
  for(const [foldIndex,fold] of folds.entries()){
   const predictions={};for(const group of groups){const originalTrain=ablation.select(fold.train,group),originalTest=ablation.select(fold.test,group),changed=['news','both'].includes(group);
    for(const version of ['original','candidate']){if(version==='candidate'&&!changed){for(const family of ['neural','ridge'])predictions[family+'_'+group+'_candidate']=predictions[family+'_'+group+'_original'];continue;}
     const train=version==='candidate'?withoutCount(originalTrain):originalTrain,test=version==='candidate'?withoutCount(originalTest):originalTest;progress(`${symbol} · ${period.id.toUpperCase()} · seed ${seed} · fold ${foldIndex+1}/${folds.length} · ${group} · ${version}`);
     predictions['neural_'+group+'_'+version]=await backtest.fitPredict(train,test,30,seed+foldIndex*100000);
     const key=foldIndex+'|'+group+'|'+version;if(!ridgeCache.has(key))ridgeCache.set(key,ridge.predictRidge(ridge.fitRidge(train,1),test));predictions['ridge_'+group+'_'+version]=ridgeCache.get(key);
    }
   }
   fold.test.forEach((row,i)=>records.push({date:row.date,targetDate:row.targetDate,actual:row.target,zero:0,...Object.fromEntries(Object.entries(predictions).map(([key,values])=>[key,values[i]]))}));
  }
  return {seed,records};});seedRuns.push(completed.value);progress(`${symbol} · ${period.id.toUpperCase()} · ${seedRuns.length}/5 seeds saved`);
 }
 return {symbol,status:affected.length===2?'completed':'completed_partial',reasons,folds:audit,datasetHash:input.sha256,seeds:SEEDS,epochs:30,...require('./newsCountExperiment').summarize(seedRuns,groups)};
}
module.exports={run,withoutCount,eligibility};
