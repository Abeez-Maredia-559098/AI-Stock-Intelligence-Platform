const axios=require('axios');
const {pool}=require('../database/db');
const SOURCE='https://en.wikipedia.org/wiki/List_of_S%26P_500_companies';
function cellText(html){return html.replace(/<sup\b[\s\S]*?<\/sup>/gi,'').replace(/<[^>]*>/g,' ').replace(/&#(x[0-9a-f]+|[0-9]+);/gi,(_,n)=>{const code=n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):Number(n);return code<=0x10ffff?String.fromCodePoint(code):'';}).replace(/&(amp|nbsp|quot|apos|lt|gt);/gi,(_,n)=>({amp:'&',nbsp:' ',quot:'"',apos:"'",lt:'<',gt:'>'}[n.toLowerCase()])).replace(/\s+/g,' ').trim();}
function parseConstituents(html){
 const table=String(html).replace(/<!--[\s\S]*?-->/g,'').match(/<table\b[^>]*\bid\s*=\s*["']constituents["'][^>]*>([\s\S]*?)<\/table>/i);
 if(!table)throw new Error('Wikipedia constituents table not found; existing membership unchanged.');
 const rows=[...table[1].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(r=>[...r[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c=>cellText(c[1])));
 const header=rows.shift()||[],required=['Symbol','Security','GICS Sector','GICS Sub-Industry'];
 const indices=required.map(name=>header.indexOf(name));if(indices.some(i=>i<0))throw new Error('Wikipedia columns changed; existing membership unchanged.');
 return rows.filter(r=>r.length).map(r=>({symbol:(r[indices[0]]||'').toUpperCase(),company:r[indices[1]],sector:r[indices[2]],industry:r[indices[3]]}));
}
async function importUniverse(){
 let response;try{response=await axios.get(SOURCE,{timeout:30000,responseType:'text',maxContentLength:5000000,headers:{'User-Agent':'StockIntelligenceCapstone/2.0 (educational constituent importer)','Accept':'text/html'}});}catch(e){throw new Error('Wikipedia request failed'+(e.response?.status?' (HTTP '+e.response.status+')':'')+'; existing membership unchanged. Try again later.');}
 const companies=parseConstituents(response.data);
 if(companies.length<450||companies.length>550||companies.some(c=>!c.company||!c.sector||!c.industry||!/^[A-Z0-9.-]{1,15}$/.test(c.symbol))||new Set(companies.map(c=>c.symbol)).size!==companies.length)throw new Error('Company list failed validation; existing membership unchanged.');
 const c=await pool.getConnection();try{await c.beginTransaction();await c.execute('CREATE TABLE IF NOT EXISTS sp500_members(symbol TEXT PRIMARY KEY,source TEXT,imported_at TEXT DEFAULT CURRENT_TIMESTAMP)');await c.execute('DELETE FROM sp500_members');for(const r of companies){await c.execute('INSERT INTO companies(symbol,company,sector,sub_industry) VALUES(?,?,?,?) ON CONFLICT(symbol) DO UPDATE SET company=excluded.company,sector=excluded.sector,sub_industry=excluded.sub_industry,updated_at=CURRENT_TIMESTAMP',[r.symbol,r.company,r.sector||null,r.industry||null]);await c.execute('INSERT INTO sp500_members(symbol,source) VALUES(?,?)',[r.symbol,SOURCE]);}await c.commit();}catch(e){await c.rollback();throw e;}finally{c.release();}return {count:companies.length,source:SOURCE};
}
async function listStocks(){await pool.execute('CREATE TABLE IF NOT EXISTS sp500_members(symbol TEXT PRIMARY KEY,source TEXT,imported_at TEXT DEFAULT CURRENT_TIMESTAMP)');const [rows]=await pool.query(`SELECT c.symbol,c.company,c.sector,p.close AS price,p.date,COALESCE(h.rows,0) AS storedRows,CASE WHEN m.symbol IS NULL THEN 0 ELSE 1 END AS sp500 FROM companies c LEFT JOIN (SELECT symbol,MAX(date) latest_date,COUNT(*) rows FROM stock_prices GROUP BY symbol) h ON h.symbol=c.symbol LEFT JOIN stock_prices p ON p.symbol=c.symbol AND p.date=h.latest_date LEFT JOIN sp500_members m ON m.symbol=c.symbol ORDER BY c.symbol`);return rows;}
module.exports={importUniverse,listStocks,SOURCE,parseConstituents};
