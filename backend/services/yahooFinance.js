const axios=require('axios');
const {pool}=require('../database/db');
const cache=new Map(),active=new Map();
function safeSymbol(value){const s=String(value||'').trim().toUpperCase();if(!/^[A-Z0-9.^=-]{1,15}$/.test(s))throw new Error('Invalid stock symbol.');return s;}
const number=v=>v===null||v===undefined||v===''?null:Number.isFinite(Number(v))?Number(v):null;
function dateKey(time,zone){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(time).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`;}
async function chart(symbol,params){
  const key=symbol+JSON.stringify(params),existing=cache.get(key);if(existing&&Date.now()-existing.at<60000)return existing.data;if(active.has(key))return active.get(key);
  const job=(async()=>{let response;
    for(let attempt=0;attempt<3;attempt++)try{
      const ticker=symbol.startsWith('^')?symbol:symbol.replace(/\./g,'-');
      response=await axios.get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}`,{params:{...params,includePrePost:false,events:'div,splits'},timeout:20000,headers:{'User-Agent':'StockIntelligenceCapstone/2.0','Accept':'application/json'}});break;
    }catch(e){if(attempt===2||![429,502,503,504].includes(e.response?.status))throw new Error('Yahoo Finance request failed'+(e.response?.status?` (HTTP ${e.response.status})`:'')+'. Try again later.');await new Promise(r=>setTimeout(r,1000*(attempt+1)));}
    if(response.data?.chart?.error)throw new Error(response.data.chart.error.description||'Yahoo Finance rejected the symbol.');
    const r=response.data?.chart?.result?.[0];if(!r?.meta)throw new Error('Yahoo Finance returned no chart data.');if(cache.size>128)cache.delete(cache.keys().next().value);cache.set(key,{at:Date.now(),data:r});return r;
  })();active.set(key,job);try{return await job;}finally{active.delete(key);}
}
function parseBars(r,now=new Date()){
  const zone=r.meta.exchangeTimezoneName||'America/New_York',today=dateKey(now,zone),q=r.indicators?.quote?.[0];
  if(!q||!Array.isArray(r.timestamp))throw new Error('Yahoo Finance returned invalid daily bars.');
  const rows=[];
  for(let i=0;i<r.timestamp.length;i++){
    const date=dateKey(new Date(r.timestamp[i]*1000),zone),close=number(q.close?.[i]),open=number(q.open?.[i]),high=number(q.high?.[i]),low=number(q.low?.[i]);
    const hour=Number(new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'2-digit',hourCycle:'h23'}).format(now));
    const completeToday=date===today&&zone==='America/New_York'&&hour>=18&&Number(r.meta.currentTradingPeriod?.regular?.end)*1000<now.getTime();
    if(date>today||(date===today&&!completeToday)||[close,open,high,low].some(v=>v===null||v<=0)||high<low||high<Math.max(open,close)-1e-6||low>Math.min(open,close)+1e-6)continue;
    rows.push({datetime:date,open,high,low,close,volume:number(q.volume?.[i])});
  }
  return [...new Map(rows.map(row=>[row.datetime,row])).values()].sort((a,b)=>a.datetime.localeCompare(b.datetime));
}
async function getDailySeries(value,outputsize=30){const symbol=safeSymbol(value),size=Math.max(1,Math.min(10000,Math.floor(Number(outputsize)||30))),start=Math.floor((Date.now()-(size*1.8+40)*86400000)/1000);const r=await chart(symbol,{period1:Math.max(0,start),period2:Math.floor(Date.now()/1000),interval:'1d'}),values=parseBars(r).slice(-size);if(!values.length)throw new Error('No completed bars returned for '+symbol+'.');return {symbol,meta:r.meta,values};}
async function upsertDailyBars(value,bars){const symbol=safeSymbol(value),c=await pool.getConnection();let processed=0;
  try{await c.beginTransaction();for(const b of bars){if(!/^\d{4}-\d{2}-\d{2}$/.test(b.datetime)||!Number.isFinite(b.close)||b.close<=0)continue;
    await c.execute(`INSERT INTO stock_prices(symbol,date,open,high,low,close,volume,source) VALUES(?,?,?,?,?,?,?,'yahoo_finance') ON CONFLICT(symbol,date) DO UPDATE SET open=excluded.open,high=excluded.high,low=excluded.low,close=excluded.close,volume=excluded.volume,source=excluded.source,updated_at=CURRENT_TIMESTAMP`,[symbol,b.datetime,b.open,b.high,b.low,b.close,b.volume]);processed++;}
    await c.execute('INSERT INTO companies(symbol,company) VALUES(?,?) ON CONFLICT(symbol) DO NOTHING',[symbol,symbol]);await c.commit();return processed;
  }catch(e){await c.rollback();throw e;}finally{c.release();}
}
async function syncDailyMarketData(value,outputsize=30){const symbol=safeSymbol(value);const [count]=await pool.execute('SELECT COUNT(*) count FROM stock_prices WHERE symbol=?',[symbol]);const series=await getDailySeries(symbol,count[0].count?outputsize:2500);return {symbol,processed:await upsertDailyBars(symbol,series.values),latestDate:series.values.at(-1).datetime,source:'yahoo_finance'};}
async function getLiveQuote(value){
  const symbol=safeSymbol(value),r=await chart(symbol,{range:'5d',interval:'1d'}),m=r.meta,price=number(m.regularMarketPrice);
  if(price===null||price<=0)throw new Error('Yahoo Finance returned no valid quote.');
  const observedAt=new Date((m.regularMarketTime||Date.now()/1000)*1000),zone=m.exchangeTimezoneName||'America/New_York',quoteDate=dateKey(observedAt,zone),q=r.indicators?.quote?.[0];
  const prior=(r.timestamp||[]).map((t,i)=>({date:dateKey(new Date(t*1000),zone),close:number(q?.close?.[i])})).filter(v=>v.date<quoteDate&&v.close>0).at(-1)?.close;
  const previous=number(m.previousClose)??prior??number(m.chartPreviousClose);
  return {symbol,name:m.longName||m.shortName||symbol,exchange:m.exchangeName,currency:m.currency,price,previousClose:previous,change:previous?price-previous:null,percentChange:previous?100*(price/previous-1):null,open:null,high:number(m.regularMarketDayHigh),low:number(m.regularMarketDayLow),volume:number(m.regularMarketVolume),isMarketOpen:null,observedAt,source:'yahoo_finance'};
}
async function saveLiveQuote(q){await pool.execute('INSERT INTO live_quotes(symbol,observed_at,price,open,high,low,volume,source) VALUES(?,?,?,?,?,?,?,?)',[q.symbol,q.observedAt,q.price,q.open,q.high,q.low,q.volume,q.source]);return q;}
async function fetchAndSaveLiveQuote(s){return saveLiveQuote(await getLiveQuote(s));}
async function getLatestStoredQuote(s){const [rows]=await pool.execute('SELECT * FROM live_quotes WHERE symbol=? ORDER BY observed_at DESC,id DESC LIMIT 1',[safeSymbol(s)]);return rows[0]||null;}
module.exports={getLiveQuote,saveLiveQuote,fetchAndSaveLiveQuote,getLatestStoredQuote,getDailySeries,upsertDailyBars,syncDailyMarketData,parseBars,safeSymbol};
