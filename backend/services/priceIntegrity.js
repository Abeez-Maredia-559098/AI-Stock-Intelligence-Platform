const {pool}=require('../database/db'),calendar=require('./marketSessions');
let cache,checked=0;
async function report(force=false){
 if(!force&&cache&&Date.now()-checked<60000)return cache;
 const [members]=await pool.query('SELECT symbol FROM sp500_members ORDER BY symbol');
 const [rows]=await pool.query('SELECT symbol,date,close FROM (SELECT symbol,date,close,ROW_NUMBER() OVER(PARTITION BY symbol ORDER BY date DESC) n FROM stock_prices) WHERE n<=40 ORDER BY symbol,date');
 const groups=new Map();for(const row of rows){if(!groups.has(row.symbol))groups.set(row.symbol,[]);groups.get(row.symbol).push(row);}
 const stocks=members.map(({symbol})=>({symbol,...calendar.recentIntegrity(groups.get(symbol)||[],30)}));
 cache={checkedAt:new Date().toISOString(),sources:calendar.SOURCES,calendarCheckedAt:calendar.checkedAt,supportedYears:calendar.supportedYears,stocks,complete:stocks.filter(row=>row.status==='complete').length,issues:stocks.filter(row=>row.status!=='complete').length,note:'Checks expected NYSE sessions within each stock’s recent stored history. IPO periods before the first stored date are not assumed missing. A complete range does not prove the latest market close has been synced. Exceptional future closures require a calendar update.'};checked=Date.now();return cache;
}
module.exports={report};
