const {randomUUID}=require('crypto');
const {pool}=require('../database/db');
const {invalid,validateTrade}=require('./portfolioValidation');
const number=(v,min=0,max=1e12)=>{if(v===null||v===''||typeof v==='boolean'||!Number.isFinite(Number(v))||Number(v)<min||Number(v)>max)throw invalid('Enter a valid number between '+min+' and '+max+'.');return Number(v);};
const now=()=>new Date().toISOString();
function holdings(input){
 if(!Array.isArray(input)||input.length>100)throw invalid('Use at most 100 holdings.');
 const seen=new Set();return input.map(h=>{const symbol=String(h.symbol||'').trim().toUpperCase();if(!/^[A-Z][A-Z0-9.-]{0,14}$/.test(symbol)||seen.has(symbol))throw invalid('Use valid, unique stock symbols. Combine duplicate holdings first.');seen.add(symbol);return {symbol,shares:number(h.shares,0.000001,1e9),avgPrice:number(h.avgPrice,0,1e9)};});
}
async function transaction(fn){const c=await pool.getConnection();try{await c.beginTransaction();const value=await fn(c);await c.commit();return value;}catch(e){await c.rollback();throw e;}finally{c.release();}}
async function get(c,id){const [rows]=await c.execute('SELECT * FROM portfolio_books WHERE id=?',[id]);if(!rows.length)throw Object.assign(Error('Portfolio not found.'),{status:404});return {...rows[0],holdings:JSON.parse(rows[0].holdings)};}
async function prices(c,items){
 if(!items.length){const [rows]=await c.execute('SELECT MAX(date) date FROM stock_prices');return {date:rows[0].date||new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),prices:{}};}
 const symbols=items.map(h=>h.symbol),marks=symbols.map(()=>'?').join(',');
 const [dates]=await c.execute(`SELECT date FROM stock_prices WHERE symbol IN (${marks}) AND close>0 GROUP BY date HAVING COUNT(DISTINCT symbol)=? ORDER BY date DESC LIMIT 1`,[...symbols,symbols.length]);
 if(!dates.length)throw invalid('No common stored price date for all holdings. Sync their prices first.');
 const [rows]=await c.execute(`SELECT symbol,close FROM stock_prices WHERE symbol IN (${marks}) AND date=?`,[...symbols,dates[0].date]);
 return {date:dates[0].date,prices:Object.fromEntries(rows.map(r=>[r.symbol,r.close]))};
}
async function snapshot(c,book,{flow=0,reset=false,quote=null}={}){
 quote=quote||await prices(c,book.holdings);
 const equity=book.cash+book.holdings.reduce((s,h)=>s+h.shares*quote.prices[h.symbol],0);
 if(!Number.isFinite(equity)||equity<0||equity>1e15)throw invalid('Portfolio value is outside the supported range.');
 const [prior]=await c.execute('SELECT * FROM portfolio_valuations WHERE book_id=? ORDER BY id DESC LIMIT 1',[book.id]);
 // Cash-only accounts have no market exposure; keep their last valuation date.
 const date=!book.holdings.length&&prior.length?prior[0].market_date:quote.date;
 if(prior.length&&date<prior[0].market_date)throw invalid('Prices would move history backwards. Sync all holdings first.');
 if(prior.length&&!flow&&!reset&&date===prior[0].market_date&&Math.abs(equity-prior[0].equity)<1e-8&&JSON.stringify(book.holdings)===prior[0].holdings)return;
 await c.execute('INSERT INTO portfolio_valuations(book_id,market_date,equity,cash,external_flow,reset_basis,holdings,created_at) VALUES(?,?,?,?,?,?,?,?)',[book.id,date,equity,book.cash,flow,reset?1:0,JSON.stringify(book.holdings),now()]);
}
function performance(rows){let factor=1,previous=null;return rows.map(r=>{if(r.reset_basis||!previous||previous.equity<=0)factor=1;else factor*=(r.equity-r.external_flow)/previous.equity;previous=r;return {...r,returnPct:(factor-1)*100};});}
async function list(kind='saved'){if(!['saved','paper'].includes(kind))throw invalid('Invalid portfolio type.');const [rows]=await pool.execute('SELECT * FROM portfolio_books WHERE kind=? ORDER BY updated_at DESC',[kind]);return rows.map(r=>({...r,holdings:JSON.parse(r.holdings)}));}
async function detail(id){const book=await get(pool,id),[rows]=await pool.execute('SELECT * FROM portfolio_valuations WHERE book_id=? ORDER BY id',[id]),[events]=await pool.execute('SELECT * FROM portfolio_events WHERE book_id=? ORDER BY id DESC LIMIT 200',[id]);return {...book,history:performance(rows),events,note:'Prospective snapshots at common stored closing prices, not live execution or reconstructed historical holdings. Returns exclude external cash flows. Editing saved holdings starts a new performance segment. Dividends, splits, taxes and interest are not automatically accounted for.'};}
async function create(input){
 const kind=input.kind||'saved',name=String(input.name||'').trim();if(!['saved','paper'].includes(kind)||!name||name.length>80)throw invalid('Choose a name of 1–80 characters.');
 const book={id:randomUUID(),kind,name,cash:number(input.cash??0),holdings:kind==='paper'?[]:holdings(input.holdings),revision:1};
 await transaction(async c=>{await c.execute('INSERT INTO portfolio_books(id,name,kind,holdings,cash,created_at,updated_at) VALUES(?,?,?,?,?,?,?)',[book.id,name,kind,JSON.stringify(book.holdings),book.cash,now(),now()]);await snapshot(c,book,{reset:true});});return detail(book.id);
}
async function update(id,input){await transaction(async c=>{const book=await get(c,id);if(book.kind!=='saved')throw invalid('Use paper trade or cash controls to change a paper account.');if(number(input.revision,1)!==book.revision)throw Object.assign(Error('Portfolio changed. Reload before saving.'),{status:409});const name=String(input.name||'').trim();if(!name||name.length>80)throw invalid('Choose a name of 1–80 characters.');const next={...book,name,holdings:holdings(input.holdings)};await c.execute('UPDATE portfolio_books SET name=?,holdings=?,revision=revision+1,updated_at=? WHERE id=?',[name,JSON.stringify(next.holdings),now(),id]);await snapshot(c,next,{reset:JSON.stringify(next.holdings)!==JSON.stringify(book.holdings)});});return detail(id);}
async function capture(id){await transaction(async c=>snapshot(c,await get(c,id)));return detail(id);}
async function act(id,input){
 if(!/^[a-zA-Z0-9-]{8,80}$/.test(input.requestId||''))throw invalid('Missing request identifier.');
 await transaction(async c=>{
  const [prior]=await c.execute('SELECT book_id FROM portfolio_events WHERE request_id=?',[input.requestId]);if(prior.length){if(prior[0].book_id!==id)throw invalid('Request identifier already used.');return;}
  const book=await get(c,id);if(number(input.revision,1)!==book.revision)throw Object.assign(Error('Account changed. Reload before submitting.'),{status:409});
  const kind=String(input.kind||'').toUpperCase();let symbol=null,shares=null,price=null,fee=0,amount=null,flow=0,quote;
  if(['DEPOSIT','WITHDRAW'].includes(kind)){
   amount=number(input.amount,0.01);flow=kind==='DEPOSIT'?amount:-amount;if(book.cash+flow<0)throw invalid('Not enough cash to withdraw.');
   await snapshot(c,book);book.cash+=flow;
  }else{
   if(book.kind!=='paper')throw invalid('Trades are available in paper accounts only.');
   const trade=validateTrade({...input,action:kind});symbol=trade.symbol;shares=trade.shares;fee=number(input.fee??0,0,1e6);
   const combined=book.holdings.some(h=>h.symbol===symbol)?book.holdings:[...book.holdings,{symbol,shares:0}];quote=await prices(c,combined);price=quote.prices[symbol];
   if((Date.now()-Date.parse(quote.date+'T00:00:00Z'))/86400000>7)throw invalid('Stored execution prices are over seven days old. Sync prices before trading.');
   await snapshot(c,book,{quote});const position=book.holdings.find(h=>h.symbol===symbol),value=shares*price;
   if(kind==='BUY'){if(value+fee>book.cash+1e-8)throw invalid('Not enough simulated cash, including the fee.');if(!position&&book.holdings.length>=100)throw invalid('Use at most 100 positions.');if(position){position.avgPrice=(position.avgPrice*position.shares+value+fee)/(position.shares+shares);position.shares+=shares;}else book.holdings.push({symbol,shares,avgPrice:(value+fee)/shares});book.cash-=value+fee;}
   else{if(!position||shares>position.shares+1e-9)throw invalid('Not enough shares to sell. Short selling is not supported.');if(value-fee+book.cash<0)throw invalid('Not enough cash to cover the fee.');position.shares-=shares;book.holdings=book.holdings.filter(h=>h.shares>1e-9);book.cash+=value-fee;}
  }
  await c.execute('UPDATE portfolio_books SET cash=?,holdings=?,revision=revision+1,updated_at=? WHERE id=?',[book.cash,JSON.stringify(book.holdings),now(),id]);
  await snapshot(c,book,{flow,quote});
  await c.execute('INSERT INTO portfolio_events(book_id,request_id,kind,symbol,shares,price,fee,amount,market_date,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)',[id,input.requestId,kind,symbol,shares,price,fee,amount,quote?.date||null,now()]);
 });return detail(id);
}
let capturing=false;
async function captureAll(){if(capturing)return;capturing=true;try{const [books]=await pool.query('SELECT id FROM portfolio_books');for(const book of books){await new Promise(resolve=>setImmediate(resolve));try{await capture(book.id);}catch(e){console.warn('Portfolio snapshot '+book.id+': '+e.message);}}}finally{capturing=false;}}
function start(){setTimeout(()=>captureAll().catch(e=>console.warn('Portfolio snapshots: '+e.message)),20000).unref();setInterval(()=>captureAll().catch(e=>console.warn('Portfolio snapshots: '+e.message)),60*60*1000).unref();}
module.exports={list,detail,create,update,capture,act,performance,start,captureAll};
