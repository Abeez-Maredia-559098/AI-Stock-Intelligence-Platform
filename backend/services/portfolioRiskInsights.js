const {invalid}=require('./portfolioValidation');
function correlation(a,b){if(a.length<20||a.length!==b.length)return null;const ma=a.reduce((s,v)=>s+v,0)/a.length,mb=b.reduce((s,v)=>s+v,0)/b.length;let aa=0,bb=0,ab=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;aa+=x*x;bb+=y*y;ab+=x*y;}return aa>0&&bb>0?ab/Math.sqrt(aa*bb):null;}
function calculate(holdings,prices,companies=[]){
 const series=new Map();for(const row of prices){if(!Number.isFinite(row.close)||row.close<=0)continue;if(!series.has(row.symbol))series.set(row.symbol,new Map());series.get(row.symbol).set(row.date,row.close);}
 const dates=[...new Set(prices.map(r=>r.date))].sort(),latest=dates.at(-1),meta=new Map(companies.map(c=>[c.symbol,c]));
 const positions=holdings.map(h=>{const value=series.get(h.symbol)?.get(latest);return {...h,sector:meta.get(h.symbol)?.sector||'Unknown',value:value===undefined?null:value*h.shares};});
 const missing=positions.filter(p=>p.value===null).map(p=>p.symbol),knownValue=positions.reduce((s,p)=>s+(p.value||0),0),complete=!missing.length&&knownValue>0;
 const sectors=new Map();for(const p of positions)if(p.value!==null)sectors.set(p.sector,(sectors.get(p.sector)||0)+p.value);
 const common=dates.filter(d=>holdings.every(h=>series.get(h.symbol)?.has(d))),pairs=[];
 for(let i=0;i<holdings.length;i++)for(let j=i+1;j<holdings.length;j++){const a=holdings[i].symbol,b=holdings[j].symbol,matched=dates.filter(d=>series.get(a)?.has(d)&&series.get(b)?.has(d));const returns=symbol=>matched.slice(1).map((d,k)=>series.get(symbol).get(d)/series.get(symbol).get(matched[k])-1);pairs.push({first:a,second:b,intervals:matched.length-1,correlation:correlation(returns(a),returns(b))});}
 let peak=0,drawdown=0;for(const date of common){const value=holdings.reduce((s,h)=>s+h.shares*series.get(h.symbol).get(date),0);peak=Math.max(peak,value);if(peak>0)drawdown=Math.min(drawdown,100*(value/peak-1));}
 const sectorExposure=[...sectors].map(([sector,value])=>({sector,value,weight:complete?100*value/knownValue:null})).sort((a,b)=>b.value-a.value);
 const scenarios=complete?[{name:'All holdings fall 10%',loss:knownValue*.1},...sectorExposure.map(s=>({name:s.sector+' falls 20%; other holdings unchanged',loss:s.value*.2}))].map(s=>({...s,changePct:-100*s.loss/knownValue,remainingValue:knownValue-s.loss})):[];
 return {latestDate:latest,complete,missing,knownValue,sectors:sectorExposure,correlations:pairs.sort((a,b)=>(b.correlation??-2)-(a.correlation??-2)).slice(0,30),commonIntervals:Math.max(0,common.length-1),maxDrawdown:common.length>=2?drawdown:null,scenarios,note:'Historical drawdown holds today’s share quantities constant; it is not your actual portfolio performance. Correlations use matched price intervals (at least 20) and may span gaps. Returns exclude dividends. Stress scenarios are hypothetical shocks, not predictions. Missing latest prices suppress portfolio weights and stress totals.'};
}
async function report(input){
 if(!Array.isArray(input?.holdings)||!input.holdings.length||input.holdings.length>100)throw invalid('Choose 1–100 holdings.');const merged=new Map();for(const h of input.holdings){const symbol=String(h.symbol||'').trim().toUpperCase(),shares=Number(h.shares);if(!/^[A-Z][A-Z0-9.-]{0,14}$/.test(symbol)||!Number.isFinite(shares)||shares<=0||shares>1e9)throw invalid('Each holding needs a valid ticker and positive shares up to 1,000,000,000.');merged.set(symbol,(merged.get(symbol)||0)+shares);}
 const holdings=[...merged].map(([symbol,shares])=>({symbol,shares})),symbols=[...merged.keys()],marks=symbols.map(()=>'?').join(','),{pool}=require('../database/db');
 const [prices]=await pool.execute(`SELECT symbol,date,close FROM (SELECT symbol,date,close,ROW_NUMBER() OVER(PARTITION BY symbol ORDER BY date DESC) n FROM stock_prices WHERE symbol IN (${marks})) WHERE n<=253 ORDER BY date`,symbols);
 const [companies]=await pool.execute(`SELECT symbol,sector FROM companies WHERE symbol IN (${marks})`,symbols);return calculate(holdings,prices,companies);
}
module.exports={report,calculate,correlation};
