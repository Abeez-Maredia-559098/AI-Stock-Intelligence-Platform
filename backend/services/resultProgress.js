function wins(byStock,methods){return methods.filter(method=>method!=='zero_return').map(method=>{
 const counts={method,beating:0,tied:0,behind:0,compared:0};
 for(const row of byStock){const model=row.scores.find(score=>score.method===method),baseline=row.scores.find(score=>score.method==='zero_return');if(!Number.isFinite(model?.mae)||!Number.isFinite(baseline?.mae))continue;counts.compared++;const delta=model.mae-baseline.mae;if(Math.abs(delta)<1e-10)counts.tied++;else if(delta<0)counts.beating++;else counts.behind++;}
 return counts;
});}
function progressSeries(rows,methods){
 const dates=[...new Set(rows.map(row=>row.asOfDate))].sort(),cumulative=[],result=[];
 for(const date of dates){
  cumulative.push(...rows.filter(row=>row.asOfDate===date));
  const scores=methods.map(method=>{const errors=cumulative.map(row=>row.forecasts[method]-row.actual);return {method,count:errors.length,mae:errors.reduce((s,e)=>s+Math.abs(e),0)/errors.length,rmse:Math.sqrt(errors.reduce((s,e)=>s+e*e,0)/errors.length)};});
  result.push({date,outcomes:cumulative.length,stocks:new Set(cumulative.map(row=>row.symbol)).size,scores});
 }
 return result;
}
module.exports={wins,progressSeries};
