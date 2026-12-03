const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const folder=fs.mkdtempSync(path.join(__dirname,'tmp-sec-collector-'));process.env.SQLITE_PATH=path.join(folder,'fixture.sqlite');
const {pool}=require('../database/db');
const {createCollector,matchTicker,tickerRows,filingRows,mergeFilings}=require('../services/secOsint');
const columns=(ids,forms,dates)=>({accessionNumber:ids,form:forms,filingDate:dates});
test('SEC verified mapping, full archives, accession deduplication and atomic failure preservation',async()=>{
 try{
  const mapping=tickerRows({0:{ticker:'BRK-B',cik_str:1,title:'Issuer'}});assert.equal(matchTicker('BRK.B',mapping).cik,'0000000001');
  assert.throws(()=>matchTicker('BRK.B',[...mapping,{ticker:'BRKB',cik:'0000000002'}]),/Ambiguous/);
  const recent={...columns(['0000000001-26-000001'],['8-K'],['2026-01-01']),acceptanceDateTime:['2026-01-02T00:10:00Z']};
  const archive=columns(['0000000001-26-000001','0000000001-25-000001'],['8-K','10-K'],['2026-01-01','2025-01-01']);
  assert.equal(filingRows(recent)[0].date,'2026-01-02');assert.equal(mergeFilings([filingRows(recent),filingRows(archive)]).length,2);
  let broken=false;const urls=[];
  const http={get:async(url,options)=>{urls.push(url);let data;if(url.endsWith('company_tickers.json'))data={0:{ticker:'AAA',cik_str:1,title:'Issuer'}};else if(url.endsWith('company_tickers_exchange.json'))data={fields:['cik','name','ticker','exchange'],data:[[2,'Other','BBB','NYSE']]};else if(url.endsWith('-001.json')){if(broken)throw Error('Archive download failed');data=archive;}else data={cik:1,name:'Issuer',tickers:['AAA'],filings:{recent,files:[{name:'CIK0000000001-submissions-001.json'}]}};options.validate(data);return data;}};
  const collector=createCollector({http,db:pool,root:folder});const result=await collector.syncSecFilings('AAA');
  assert.equal(result.filings,2);assert.equal(result.archives,1);assert.ok(result.allArchivesFetched);assert.ok(urls.some(u=>u.endsWith('-001.json')));
  const [ledger]=await pool.query('SELECT * FROM sec_filing_ledger');assert.equal(ledger.length,2);
  const [before]=await pool.query('SELECT * FROM sec_daily ORDER BY date');assert.equal(before.length,2);
  broken=true;await assert.rejects(collector.syncSecFilings('AAA'),/Archive/);const [after]=await pool.query('SELECT * FROM sec_daily ORDER BY date');assert.deepEqual(after,before);
  await assert.rejects(collector.findCik('UNKNOWN'),e=>e.needsMapping===true);
  fs.writeFileSync(path.join(folder,'cik-overrides.json'),JSON.stringify({OLD:{cik:1,company:'Issuer',reason:'Reviewed renamed ticker',source:'https://www.sec.gov/'}}));broken=false;
  assert.equal((await collector.syncSecFilings('OLD')).mapping,'reviewed_override');
  fs.writeFileSync(path.join(folder,'cik-overrides.json'),JSON.stringify({OLD:{cik:1,company:'Wrong issuer',reason:'Review',source:'https://www.sec.gov/'}}));await assert.rejects(collector.syncSecFilings('OLD'),e=>e.needsMapping===true);
 }finally{await pool.end();fs.rmSync(folder,{recursive:true,force:true});}
});
