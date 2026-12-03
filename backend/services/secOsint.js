const fs=require('fs'),path=require('path');
const {client,ROOT}=require('./secClient');
const {invalid}=require('./portfolioValidation');
const canonical=value=>String(value||'').trim().toUpperCase().replace(/[.\-]/g,'');
const safeSymbol=value=>{const s=String(value||'').trim().toUpperCase();if(!/^[A-Z0-9][A-Z0-9.-]{0,14}$/.test(s))throw invalid('Invalid SEC stock symbol.');return s;};
const cikKey=value=>{if(!/^\d{1,10}$/.test(String(value))||Number(value)<=0)throw Error('Invalid SEC CIK.');return String(value).padStart(10,'0');};
function tickerRows(data){
 const rows=Array.isArray(data?.data)&&Array.isArray(data?.fields)?data.data.map(row=>Object.fromEntries(data.fields.map((key,i)=>[key,row[i]]))):Object.values(data||{});
 if(!rows.length||rows.some(r=>!r||!r.ticker||!(r.cik_str||r.cik)))throw Error('Invalid SEC ticker map.');
 return rows.map(r=>({ticker:String(r.ticker).toUpperCase(),cik:cikKey(r.cik_str||r.cik),company:r.title||r.name||null}));
}
function matchTicker(symbol,rows){
 let found=rows.filter(r=>r.ticker===symbol);let method='exact_ticker';
 if(!found.length){found=rows.filter(r=>canonical(r.ticker)===canonical(symbol));method='ticker_punctuation';}
 if(new Set(found.map(r=>r.cik)).size>1)throw Object.assign(Error('Ambiguous SEC CIK for '+symbol+'; review the mapping.'),{needsMapping:true});
 return found.length?{...found[0],method}:null;
}
function validDay(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;}
function filingRows(columns){
 if(!columns||!Array.isArray(columns.accessionNumber)||!Array.isArray(columns.form)||!Array.isArray(columns.filingDate)||columns.form.length!==columns.accessionNumber.length||columns.filingDate.length!==columns.form.length)throw Error('Invalid SEC filing arrays.');
 return columns.accessionNumber.map((accession,i)=>{
  const form=columns.form[i],filingDate=columns.filingDate[i],accepted=columns.acceptanceDateTime?.[i]||null;
  if(!/^\d{10}-\d{2}-\d{6}$/.test(accession)||!validDay(filingDate)||typeof form!=='string'||!form.trim())throw Error('Invalid SEC filing row.');
  let acceptanceDay=null;if(accepted){if(!/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(accepted)||!Number.isFinite(Date.parse(accepted)))throw Error('Invalid SEC acceptance timestamp.');acceptanceDay=new Date(accepted).toISOString().slice(0,10);}
  return {accession,form,filingDate,accepted,date:acceptanceDay&&acceptanceDay>filingDate?acceptanceDay:filingDate,primaryDocument:columns.primaryDocument?.[i]||null};
 });
}
function mergeFilings(groups){const unique=new Map();for(const row of groups.flat()){const prior=unique.get(row.accession);if(prior&&(prior.form!==row.form||prior.filingDate!==row.filingDate||prior.accepted&&row.accepted&&prior.accepted!==row.accepted))throw Error('Conflicting duplicate SEC accession.');if(!prior||!prior.accepted&&row.accepted)unique.set(row.accession,row);}return [...unique.values()].sort((a,b)=>a.date.localeCompare(b.date)||a.accession.localeCompare(b.accession));}
function aggregateRows(rows){const map=new Map();for(const row of rows){if(!map.has(row.date))map.set(row.date,{filingCount:0,form8kCount:0,form10qCount:0,form10kCount:0});const r=map.get(row.date);r.filingCount++;if(/^8-K(?:\/A)?$/.test(row.form))r.form8kCount++;if(/^10-Q(?:\/A)?$/.test(row.form))r.form10qCount++;if(/^10-K(?:\/A)?$/.test(row.form))r.form10kCount++;}return map;}
function aggregateFilings(data){return aggregateRows(filingRows(data?.filings?.recent));}
function createCollector({http=client,db,root=ROOT,overridesFile=path.join(root,'cik-overrides.json')}={}){
 const pending=new Map();
 const database=()=>db||require('../database/db').pool;
 async function resolve(symbol){
  let overrides={};try{overrides=JSON.parse(fs.readFileSync(overridesFile,'utf8'));}catch(e){if(e.code!=='ENOENT')throw Error('Cannot read reviewed SEC CIK overrides.');}
  const override=overrides[symbol];if(override){if(!override.company||!override.reason||!override.source)throw Error('SEC override requires company, reason and verification source.');return {cik:cikKey(override.cik),company:override.company,method:'reviewed_override',source:override.source};}
  const primary=await http.get('https://www.sec.gov/files/company_tickers.json',{ttl:86400000,validate:tickerRows});let result=matchTicker(symbol,tickerRows(primary));
  if(!result){const secondary=await http.get('https://www.sec.gov/files/company_tickers_exchange.json',{ttl:86400000,validate:tickerRows});result=matchTicker(symbol,tickerRows(secondary));}
  if(!result)throw Object.assign(Error('SEC CIK unresolved for '+symbol+'. Verify the legal issuer and add a reviewed CIK override; no name guessing was used.'),{needsMapping:true});
  return result;
 }
 async function fetchCompanySubmissions(value){
  const symbol=safeSymbol(value),mapping=await resolve(symbol),cik=mapping.cik;
  const url='https://data.sec.gov/submissions/CIK'+cik+'.json';
  const validate=data=>{if(cikKey(data?.cik)!==cik||!data.name||!Array.isArray(data.tickers)||!Array.isArray(data.filings?.files))throw Error('SEC issuer metadata is invalid.');filingRows(data.filings.recent);};
  const data=await http.get(url,{ttl:6*3600000,validate});
  const nameKey=v=>String(v).toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(mapping.method==='reviewed_override'?nameKey(data.name)!==nameKey(mapping.company):!data.tickers.some(t=>canonical(t)===canonical(symbol)))throw Object.assign(Error('SEC issuer verification failed for '+symbol+'; review CIK mapping.'),{needsMapping:true});
  if(data.filings.files.length>100)throw Error('SEC archive manifest requires review.');
  const groups=[filingRows(data.filings.recent)],sources=[url];
  for(const file of data.filings.files){
   if(!new RegExp('^CIK'+cik+'-submissions-\\d+\\.json$').test(file.name))throw Error('SEC archive filename does not match issuer.');
   const archiveUrl='https://data.sec.gov/submissions/'+file.name;
   const archive=await http.get(archiveUrl,{ttl:7*86400000,validate:filingRows});groups.push(filingRows(archive));sources.push(archiveUrl);
  }
  const rows=mergeFilings(groups);return {symbol,cik,data,rows,sources,mapping};
 }
 async function saveSecDaily(symbol,map,connection=database()){let count=0;for(const [date,row] of map){await connection.execute("INSERT INTO sec_daily(symbol,date,filing_count,form_8k_count,form_10q_count,form_10k_count,source) VALUES(?,?,?,?,?,?,'sec_edgar') ON CONFLICT(symbol,date) DO UPDATE SET filing_count=excluded.filing_count,form_8k_count=excluded.form_8k_count,form_10q_count=excluded.form_10q_count,form_10k_count=excluded.form_10k_count,source=excluded.source,updated_at=CURRENT_TIMESTAMP",[symbol,date,row.filingCount,row.form8kCount,row.form10qCount,row.form10kCount]);count++;}return count;}
 async function syncSecFilings(value){
  const symbol=safeSymbol(value);if(pending.has(symbol))return pending.get(symbol);
  const job=(async()=>{
   const result=await fetchCompanySubmissions(symbol),map=aggregateRows(result.rows),connection=await database().getConnection();
   try{await connection.beginTransaction();
    const [existing]=await connection.execute('SELECT COUNT(*) n FROM sec_daily WHERE symbol=?',[symbol]);if(existing[0].n>0&&!result.rows.length)throw Error('SEC unexpectedly returned an empty history; existing data retained.');
    const [sources]=await connection.execute('SELECT DISTINCT source FROM sec_daily WHERE symbol=?',[symbol]);if(sources.some(r=>r.source!=='sec_edgar'))throw Error('Refusing to replace mixed SEC data sources.');
    await connection.execute('DELETE FROM sec_filing_ledger WHERE symbol=?',[symbol]);
    for(let i=0;i<result.rows.length;i++){if(i%100===0)await new Promise(r=>setImmediate(r));const row=result.rows[i];await connection.execute('INSERT INTO sec_filing_ledger(symbol,cik,accession,form,filing_date,accepted_at,availability_date,primary_document,fetched_at) VALUES(?,?,?,?,?,?,?,?,?)',[symbol,result.cik,row.accession,row.form,row.filingDate,row.accepted,row.date,row.primaryDocument,new Date().toISOString()]);}
    await connection.execute("DELETE FROM sec_daily WHERE symbol=? AND source='sec_edgar'",[symbol]);await saveSecDaily(symbol,map,connection);
    await connection.execute('INSERT INTO sec_issuer_mappings(symbol,cik,company,method,verified_at,sources) VALUES(?,?,?,?,?,?) ON CONFLICT(symbol) DO UPDATE SET cik=excluded.cik,company=excluded.company,method=excluded.method,verified_at=excluded.verified_at,sources=excluded.sources',[symbol,result.cik,result.data.name,result.mapping.method,new Date().toISOString(),JSON.stringify(result.sources)]);
    await connection.commit();
   }catch(e){await connection.rollback();throw e;}finally{connection.release();}
   return {symbol,cik:result.cik,company:result.data.name,filings:result.rows.length,filingDays:map.size,archives:result.sources.length-1,allArchivesFetched:true,firstDate:result.rows[0]?.date||null,lastDate:result.rows.at(-1)?.date||null,mapping:result.mapping.method,missingAcceptanceTimes:result.rows.filter(r=>!r.accepted).length};
  })();pending.set(symbol,job);try{return await job;}finally{pending.delete(symbol);}
 }
 return {findCik:async symbol=>(await resolve(safeSymbol(symbol))).cik,fetchCompanySubmissions,syncSecFilings,saveSecDaily};
}
module.exports={...createCollector(),createCollector,matchTicker,tickerRows,filingRows,mergeFilings,aggregateFilings,aggregateRows};
