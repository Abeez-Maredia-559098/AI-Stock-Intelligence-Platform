const {pool}=require('../database/db');
const {invalid}=require('./portfolioValidation');
const metric=require('./projectInsights').metrics;
function marketConditions(sourceRows){
 const fs=require('fs'),path=require('path');let rows=sourceRows||[];
 if(!sourceRows)try{const lines=fs.readFileSync(path.join(__dirname,'../crash-data/sp500.csv'),'utf8').trim().split(/\r?\n/);const header=lines.shift().split(',').map(v=>v.trim().toLowerCase()),di=header.indexOf('date'),ci=header.indexOf('close');rows=lines.map(line=>{const cells=line.split(',');return {date:cells[di],close:Number(cells[ci])};}).filter(r=>/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&r.close>0).sort((a,b)=>a.date.localeCompare(b.date));}catch{return new Map();}
 const conditions=new Map();for(let i=21;i<rows.length;i++){const move=100*(rows[i].close/rows[i-21].close-1),returns=rows.slice(i-20,i+1).map((r,j)=>100*(r.close/rows[i-21+j].close-1)),mean=returns.reduce((a,b)=>a+b,0)/21,vol=Math.sqrt(returns.reduce((a,v)=>a+(v-mean)**2,0)/20)*Math.sqrt(252);conditions.set(rows[i].date,(move<-2?'Falling market':move>2?'Rising market':'Sideways market')+' · '+(vol>=25?'high volatility':'lower volatility'));}return conditions;
}
const symbol=v=>{const s=String(v||'').trim().toUpperCase();if(!/^[A-Z][A-Z0-9.-]{0,14}$/.test(s))throw invalid('Choose a valid stock.');return s;};
async function comparison(input){
 const symbols=[...new Set(String(input.symbols||'AAPL,MSFT').split(',').map(symbol))];if(symbols.length<2||symbols.length>6)throw invalid('Compare two to six stocks.');
 const sessions=Number(input.sessions||63);if(![21,63,252].includes(sessions))throw invalid('Choose 21, 63 or 252 sessions.');
 const marks=symbols.map(()=>'?').join(',');
 const [dates]=await pool.execute(`SELECT date FROM stock_prices WHERE symbol IN (${marks}) AND close>0 GROUP BY date HAVING COUNT(DISTINCT symbol)=? ORDER BY date DESC LIMIT ?`,[...symbols,symbols.length,sessions+1]);
 if(dates.length<2)throw invalid('Not enough matching stored dates. Sync prices first.');
 const keys=dates.map(r=>r.date).reverse();
 const [prices]=await pool.execute(`SELECT symbol,date,close FROM stock_prices WHERE symbol IN (${marks}) AND date>=? AND date<=? ORDER BY date`,[...symbols,keys[0],keys.at(-1)]);
 const [companies]=await pool.execute(`SELECT symbol,company,sector FROM companies WHERE symbol IN (${marks})`,symbols);
 const series=symbols.map(s=>{const map=new Map(prices.filter(r=>r.symbol===s).map(r=>[r.date,r.close]));const values=keys.map(d=>map.get(d));let peak=values[0],drawdown=0;for(const value of values){peak=Math.max(peak,value);drawdown=Math.min(drawdown,100*(value/peak-1));}const returns=values.slice(1).map((v,i)=>100*(v/values[i]-1)),mean=returns.reduce((a,b)=>a+b,0)/returns.length;return {symbol:s,...companies.find(c=>c.symbol===s),returnPct:100*(values.at(-1)/values[0]-1),volatility:returns.length>1?Math.sqrt(returns.reduce((a,v)=>a+(v-mean)**2,0)/(returns.length-1))*Math.sqrt(252):null,maxDrawdown:drawdown,latestClose:values.at(-1),points:keys.map((date,i)=>({date,index:100*values[i]/values[0]}))};});
 return {from:keys[0],to:keys.at(-1),sessions:keys.length-1,requestedSessions:sessions,series,note:'Same stored dates for every stock; current constituent metadata. Price returns exclude dividends. Missing dates are omitted from all series; session count is matched observations, not guaranteed consecutive exchange sessions. Annualized volatility assumes daily observations and may be affected by gaps.'};
}
async function errors(input){
 const method=input.method||'market';if(!['market','market_osint','svr'].includes(method))throw invalid('Choose Model A, Model B or SVR.');
 const data=await require('./projectInsights').results({...input,cohort:method});
 const [companies]=await pool.query('SELECT symbol,sector FROM companies');const sectors=new Map(companies.map(r=>[r.symbol,r.sector||'Unknown']));
 const conditions=marketConditions();
 const rows=data.rows.map(r=>({...r,sector:sectors.get(r.symbol)||'Unknown',error:r.forecasts[method]-r.actual,absoluteError:Math.abs(r.forecasts[method]-r.actual),marketCondition:conditions.get(r.asOfDate)||'Market context unavailable',regime:r.actual<-1?'Decline below -1%':r.actual>1?'Rise above 1%':'Between -1% and +1%'}));
 function groups(key){const map=new Map();for(const row of rows){const name=row[key];if(!map.has(name))map.set(name,[]);map.get(name).push(row);}return [...map].map(([name,items])=>({name,...metric(items,method),baseline:metric(items,'zero_return'),dates:new Set(items.map(r=>r.asOfDate)).size})).sort((a,b)=>b.mae-a.mae);}
 return {method,horizonDays:data.horizonDays,count:rows.length,uniqueDates:data.uniqueDates,byStock:groups('symbol'),bySector:groups('sector'),byMarket:groups('marketCondition'),byCondition:groups('regime'),worst:rows.sort((a,b)=>b.absoluteError-a.absoluteError).slice(0,30),note:'Errors use matched model/zero-return outcomes. Market conditions use the stored S&P 500 close on the forecast input date: 21-session return above +2%, below -2%, or between, and annualized 21-session volatility at least 25% for high volatility. Missing index dates stay unavailable. Realized stock movement is a separate after-the-fact outcome grouping. Current sector metadata and revised historical prices limit point-in-time interpretation. Small samples and overlapping weekly outcomes limit conclusions.'};
}
module.exports={comparison,errors,marketConditions};
