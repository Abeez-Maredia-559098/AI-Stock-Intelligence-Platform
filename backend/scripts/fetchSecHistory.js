const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
function validDate(d) { return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10) === d; }
function rowsFrom(columns) {
  if (!columns || !Array.isArray(columns.accessionNumber) || !Array.isArray(columns.form) || !Array.isArray(columns.filingDate) || columns.form.length !== columns.accessionNumber.length || columns.filingDate.length !== columns.accessionNumber.length) throw new Error('Invalid SEC column arrays.');
  return columns.accessionNumber.map((accession,i) => {
    const filingDate=columns.filingDate[i], accepted=columns.acceptanceDateTime?.[i] || null;
    const acceptanceDate = accepted ? String(accepted).slice(0,10) : filingDate;
    if (!validDate(filingDate) || !validDate(acceptanceDate) || !/^\d{10}-\d{2}-\d{6}$/.test(accession) || !columns.form[i]) throw new Error('Invalid filing row; snapshot not saved.');
    // Conservative date-only availability. Same-day records are excluded by features.
    return { accession, filingDate, acceptanceDateTime: accepted, date: acceptanceDate > filingDate ? acceptanceDate : filingDate, form: columns.form[i] };
  });
}
async function main(args) {
  const option=(key,fallback)=>{const i=args.indexOf(key);return i<0?fallback:args[i+1];};
  const symbol=String(option('--symbol','MSFT')).toUpperCase(),from=option('--from','2023-12-01'),to=option('--to','2025-09-30');
  if(!/^[A-Z0-9.^-]{1,15}$/.test(symbol)||!validDate(from)||!validDate(to)||from>to)throw new Error('Invalid symbol or date range.');
  const backend=path.resolve(option('--backend',process.cwd())),out=path.resolve(option('--out',path.join(backend,'sec-history',`${symbol}.report`)));
  const req=createRequire(path.join(backend,'package.json'));req('dotenv').config({path:path.join(backend,'.env'),quiet:true});
  // Use the live collector's verified mapping, archive validation and HTTP cache.
  // fetchCompanySubmissions does not open or update the live database.
  const {fetchCompanySubmissions}=req(path.join(backend,'services/secOsint.js'));
  const fetched=await fetchCompanySubmissions(symbol);
  const cik=fetched.cik,data=fetched.data,sources=fetched.sources;
  const filings=fetched.rows.filter(r=>r.date>=from&&r.date<=to).map(r=>({accession:r.accession,filingDate:r.filingDate,acceptanceDateTime:r.accepted,date:r.date,form:r.form}));
  const snapshot={schema:'sec_event_snapshot_v1',symbol,cik,company:data.name,from,to,fetchedAt:new Date().toISOString(),allArchivesFetched:true,sources,filings,
    availabilityPolicy:'later_of_filing_and_acceptance_date_strict_prior_v1'};
  if(!filings.length)throw new Error('No filings in range; snapshot not saved.');
  fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out+'.tmp',JSON.stringify(snapshot,null,2));fs.renameSync(out+'.tmp',out);
  console.log(JSON.stringify({symbol,company:data.name,from,to,filings:filings.length,filingDays:new Set(filings.map(r=>r.date)).size,sources:sources.length,forms:Object.fromEntries(['8-K','10-Q','10-K'].map(f=>[f,filings.filter(r=>r.form===f||r.form===f+'/A').length])),output:out,databaseChanged:false},null,2));
}
module.exports={rowsFrom,validDate};
if(require.main===module)main(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1;});
