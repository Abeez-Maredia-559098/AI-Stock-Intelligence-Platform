function horizonDays(value=1){const n=Number(value);if(![1,5].includes(n))throw new Error('Forecast horizon must be 1 or 5 trading sessions.');return n;}
function horizonKey(days=1){return horizonDays(days)===1?'next_trading_day':'five_trading_days';}
function modelSuffix(days=1){return horizonDays(days)===1?'':'-5d';}
function withTargets(features,history,days=1){
 days=horizonDays(days);const indexes=new Map(history.map((row,index)=>[row.date,index]));
 return features.map(row=>{const next=history[indexes.get(row.date)+days];return {...row,target:next?.close>0?(days===1&&Number.isFinite(row.target)?row.target:100*(next.close/row.close-1)):null,targetDate:next?.date||null};});
}
function chronologicalSplit(rows,days=1){
 const index=Math.floor(rows.length*.8),test=rows.slice(index);
 // Purge labels that reach the first test feature date for multi-session targets.
 const train=rows.slice(0,index).filter(row=>horizonDays(days)===1||row.targetDate<test[0]?.date);
 return {train,test};
}
module.exports={horizonDays,horizonKey,modelSuffix,withTargets,chronologicalSplit};
