const {pool}=require('../database/db');
const TYPES={daily_drop:'Daily decline of at least 3%',drawdown:'At least 10% below the recent peak',volatility:'21-session volatility at least 50% above the prior 21 sessions'};
const DEFAULT={watchlist:[],enabled:false,types:Object.keys(TYPES)};
const pct=(a,b)=>100*(a-b)/b;
function volatility(values){if(values.length!==21)return null;const mean=values.reduce((a,b)=>a+b,0)/21;return Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0)/20)*Math.sqrt(252);}
function metrics(rows){
 const prices=rows.filter(r=>Number.isFinite(r.close)&&r.close>0);if(!prices.length)return null;
 const last=prices.at(-1),prior=prices.at(-2),window=prices.slice(-252);const peak=Math.max(...window.map(r=>r.close));
 const returns=prices.slice(1).map((r,i)=>pct(r.close,prices[i].close));
 const vol=volatility(returns.slice(-21)),previousVol=volatility(returns.slice(-42,-21));
 const change=prior?pct(last.close,prior.close):null,drawdown=pct(last.close,peak);
 const signals=[];if(change!==null&&change<=-3)signals.push('daily_drop');if(drawdown<=-10)signals.push('drawdown');if(vol!==null&&previousVol>0&&vol/previousVol>=1.5)signals.push('volatility');
 return {date:last.date,close:last.close,previousDate:prior?.date||null,change,drawdown,peak,peakDate:window.filter(r=>r.close===peak).at(-1).date,peakSessions:window.length,volatility:vol,previousVolatility:previousVol,volatilityChange:previousVol>0&&vol!==null?pct(vol,previousVol):null,signals,returnCount:returns.length};
}
let cached=null,expires=0,pending=null;
async function dataset(){
 if(cached&&Date.now()<expires)return cached;if(pending)return pending;
 pending=(async()=>{
 const [companies]=await pool.query('SELECT c.symbol,c.company,c.sector FROM companies c JOIN sp500_members m ON m.symbol=c.symbol ORDER BY c.symbol');
 const [prices]=await pool.query('SELECT symbol,date,close FROM (SELECT p.symbol,p.date,p.close,ROW_NUMBER() OVER(PARTITION BY p.symbol ORDER BY p.date DESC) rn FROM stock_prices p JOIN sp500_members m ON m.symbol=p.symbol) WHERE rn<=253 ORDER BY symbol,date');
 const rows=new Map(companies.map(c=>[c.symbol,[]]));let latestDate=null;
 for(const r of prices){rows.get(r.symbol)?.push(r);if(!latestDate||r.date>latestDate)latestDate=r.date;}
 const values=new Map(companies.map(c=>[c.symbol,{...c,metrics:metrics(rows.get(c.symbol)),previous:metrics(rows.get(c.symbol).slice(0,-1))}]));
 cached={companies,rows,values,latestDate};expires=Date.now()+45000;return cached;
 })();try{return await pending;}finally{pending=null;}
}
async function config(){const [rows]=await pool.query('SELECT config FROM risk_workspace_config WHERE id=1');return rows.length?JSON.parse(rows[0].config):{...DEFAULT,watchlist:[],types:[...DEFAULT.types]};}
async function saveConfig(input){
 const data=await dataset();if(!input||typeof input.enabled!=='boolean'||!Array.isArray(input.watchlist)||input.watchlist.length>100||!Array.isArray(input.types)||input.types.some(t=>!Object.hasOwn(TYPES,t))||input.watchlist.some(s=>!data.values.has(s))){const e=new Error('Choose up to 100 imported stocks and valid alert types.');e.status=400;throw e;}
 const value={enabled:input.enabled,watchlist:[...new Set(input.watchlist)],types:[...new Set(input.types)]};await pool.execute('INSERT INTO risk_workspace_config VALUES(1,?) ON CONFLICT(id) DO UPDATE SET config=excluded.config',[JSON.stringify(value)]);return value;
}
let checking=false;
async function checkAlerts(){
 if(checking)return;checking=true;
 try{const settings=await config(),data=await dataset();
 for(const symbol of settings.watchlist){const m=data.values.get(symbol)?.metrics;if(!m||m.date!==data.latestDate)continue;
 for(const kind of Object.keys(TYPES)){
  const active=m.signals.includes(kind),[old]=await pool.execute('SELECT active,as_of_date FROM risk_workspace_alert_state WHERE symbol=? AND kind=?',[symbol,kind]);
  if(old[0]?.as_of_date>m.date)continue;
  if(active&&!old[0]?.active&&settings.enabled&&settings.types.includes(kind))await pool.execute('INSERT OR IGNORE INTO risk_workspace_alerts(symbol,kind,as_of_date,message,created_at) VALUES(?,?,?,?,?)',[symbol,kind,m.date,`${symbol}: ${TYPES[kind]} at the ${m.date} stored close.`,new Date().toISOString()]);
  await pool.execute('INSERT INTO risk_workspace_alert_state VALUES(?,?,?,?) ON CONFLICT(symbol,kind) DO UPDATE SET active=excluded.active,as_of_date=excluded.as_of_date',[symbol,kind,active?1:0,m.date]);
 }
 }
 }finally{checking=false;}
}
async function alerts(){const [items]=await pool.query('SELECT * FROM risk_workspace_alerts ORDER BY id DESC LIMIT 100');const [count]=await pool.query('SELECT COUNT(*) count FROM risk_workspace_alerts WHERE read_at IS NULL');return {items,unread:count[0].count};}
async function markRead(){await pool.execute('UPDATE risk_workspace_alerts SET read_at=? WHERE read_at IS NULL',[new Date().toISOString()]);return alerts();}
async function report(symbol,holdings=[]){
 const data=await dataset(),selected=data.values.get(symbol);if(!selected){const e=new Error('Select an imported stock.');e.status=400;throw e;}
 if(!Array.isArray(holdings)||holdings.length>100||holdings.some(h=>!h||typeof h.symbol!=='string'||!Number.isFinite(Number(h.shares))||Number(h.shares)<0)){const e=new Error('Portfolio must have up to 100 stocks with non-negative share quantities.');e.status=400;throw e;}
 const m=selected.metrics,peers=[];
 if(m?.previousDate&&selected.sector)for(const company of data.companies.filter(c=>c.sector===selected.sector&&c.symbol!==symbol)){
  const rows=data.rows.get(company.symbol),last=rows.find(r=>r.date===m.date),prior=rows.find(r=>r.date===m.previousDate);if(last?.close>0&&prior?.close>0)peers.push(pct(last.close,prior.close));
 }
 const sectorReturn=peers.length?peers.reduce((a,b)=>a+b,0)/peers.length:null;
 const positions=holdings.filter(h=>Number(h.shares)>0).map(h=>{const item=data.values.get(h.symbol.toUpperCase());return {symbol:h.symbol.toUpperCase(),shares:Number(h.shares),value:item?.metrics?item.metrics.close*Number(h.shares):null,date:item?.metrics?.date||null,signals:item?.metrics?.signals||[],fresh:!!item?.metrics&&item.metrics.date===data.latestDate};});
 const knownValue=positions.reduce((v,p)=>v+(p.value||0),0),exposedValue=positions.filter(p=>p.fresh&&p.signals.length).reduce((v,p)=>v+p.value,0);
 const settings=await config();await checkAlerts();
 const watchlist=settings.watchlist.map(s=>{const item=data.values.get(s),m=item?.metrics,previous=item?.previous;return {...item,fresh:!!m&&m.date===data.latestDate,changeStatus:!m?'No stored prices':m.date!==data.latestDate?'Older price date':m.signals.some(s=>!previous?.signals.includes(s))?'New / worsening signal':m.signals.length?'Signals remain active':previous?.signals.length?'Signals cleared':'No active signals'};});
 return {symbol,company:selected.company,sector:selected.sector,latestMarketDate:data.latestDate,selected:m,sectorComparison:{return:sectorReturn,peers:peers.length,relativeReturn:sectorReturn!==null&&m?.change!==null?m.change-sectorReturn:null,from:m?.previousDate,to:m?.date,method:'Equal-weight mean return of other current constituents in the same sector on exactly matching stored dates; not an official sector index'},portfolio:{positions,knownValue,exposedValue,exposedPercent:positions.some(p=>p.value===null||!p.fresh)?null:knownValue?100*exposedValue/knownValue:null,unpriced:positions.filter(p=>p.value===null).length,olderPrices:positions.filter(p=>p.value!==null&&!p.fresh).length},watchlist,config:settings,alertTypes:TYPES,alerts:await alerts()};
}
function start(){const tick=()=>checkAlerts().catch(e=>console.warn('Watchlist risk alerts: '+e.message));setTimeout(tick,6000).unref();setInterval(tick,15*60000).unref();}
module.exports={metrics,volatility,report,config,saveConfig,alerts,markRead,checkAlerts,start};
