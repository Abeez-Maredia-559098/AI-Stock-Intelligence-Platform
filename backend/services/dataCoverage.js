const fs=require('fs'),path=require('path');
function read(file){try{return JSON.parse(fs.readFileSync(path.join(__dirname,'../storage',file),'utf8'));}catch{return {};}}
function priority(row){const minimum=Math.min(...row.horizons.map(h=>h.eligibleSessions));return row.newsDates>=10&&minimum>=100?(row.horizons.every(h=>h.modelAvailable)?3:0):minimum>0?1:2;}
async function report(){
 const {pool}=require('../database/db'),diagnostics=await require('./modelBDiagnostics').report();
 const [prices]=await pool.query('SELECT symbol,COUNT(*) sessions,MIN(date) firstDate,MAX(date) lastDate,MAX(updated_at) updatedAt FROM stock_prices GROUP BY symbol');
 const [news]=await pool.query("SELECT symbol,COUNT(DISTINCT date) dates,SUM(article_count) articles,MAX(date) lastDate,MAX(updated_at) updatedAt FROM news_daily WHERE article_count>0 GROUP BY symbol");
 const [sec]=await pool.query('SELECT symbol,COUNT(*) dates,SUM(filing_count) filings,MAX(date) lastDate FROM sec_daily WHERE filing_count>0 GROUP BY symbol');
 const index=rows=>new Map(rows.map(r=>[r.symbol,r])),p=index(prices),n=index(news),s=index(sec),latest=prices.map(r=>r.lastDate).sort().at(-1);
 const history=read('model-b-history/progress.json'),secProgress=read('sec-collector/progress.json'),aliases=require('./newsAliases').read();
 const stocks=diagnostics.stocks.map(row=>{const price=p.get(row.symbol)||{sessions:0},live=n.get(row.symbol)||{dates:0,articles:0},filings=s.get(row.symbol)||{dates:0,filings:0},attempt=history.stocks?.[row.symbol],secAttempt=secProgress.stocks?.[row.symbol];
 const missing=[];if(!price.sessions)missing.push('No stored prices');else if(price.lastDate<latest)missing.push('Prices behind latest stored market date');if(price.sessions&&price.sessions<125)missing.push('Short price history: '+price.sessions+' stored sessions; 125 are needed even before news gaps for 100 five-session rows');if(row.newsDates<10)missing.push('Fewer than 10 news dates');for(const h of row.horizons)if(h.eligibleSessions<100)missing.push(`${h.horizonDays}-session coverage: ${h.eligibleSessions}/100`);if(!row.freshLiveNews)missing.push('Fresh prior live news needed');if(!filings.dates)missing.push('No saved SEC filings');if(!row.horizons.every(h=>h.modelAvailable))missing.push('Model B training needed');
 return {...row,price,live,sec:{...filings,lastSuccess:secAttempt?.lastSuccess||null,status:secAttempt?.status||null},history:attempt||null,alias:aliases[row.symbol]||null,priority:priority(row),missing};});
 stocks.sort((a,b)=>a.priority-b.priority||Math.min(...b.horizons.map(h=>h.eligibleSessions))-Math.min(...a.horizons.map(h=>h.eligibleSessions))||a.symbol.localeCompare(b.symbol));
 return {checkedAt:new Date().toISOString(),latestPriceDate:latest,total:stocks.length,ready:diagnostics.ready,stocks,note:'Coverage uses saved data, not live market freshness. SEC filing dates are event dates; last successful collection is shown separately. Collection completion does not establish training readiness.'};
}
module.exports={report,priority};
