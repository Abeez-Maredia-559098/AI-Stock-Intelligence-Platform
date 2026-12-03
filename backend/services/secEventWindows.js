const fs = require('fs');
const path = require('path');
const POLICY = 'sec_events_previous_7_30_calendar_days_v1';
const NAMES = ['sec_filings_7d_log','sec_8k_7d_count','sec_10q_30d_count','sec_10k_30d_count'];
const DAY=86400000;
function date(d) { return typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10)===d; }
function loadSnapshot(symbol) {
  if(!/^[A-Z0-9.^-]{1,15}$/.test(symbol))throw new Error('Invalid SEC snapshot symbol.');
  const data=JSON.parse(fs.readFileSync(path.join(__dirname,'..','sec-history',`${symbol}.report`),'utf8'));
  validate(data,symbol);return data;
}
function validate(data,symbol=data?.symbol) {
  if(data?.schema!=='sec_event_snapshot_v1'||data.symbol!==symbol||data.allArchivesFetched!==true||!date(data.from)||!date(data.to)||data.from>data.to||!Array.isArray(data.filings))throw new Error('SEC snapshot is invalid or incomplete. Run fetchSecHistory.js.');
  const seen=new Set();
  for(const row of data.filings){if(!date(row.date)||row.date<data.from||row.date>data.to||typeof row.form!=='string'||!row.accession||seen.has(row.accession))throw new Error('Invalid or duplicate SEC snapshot filing.');seen.add(row.accession);}
}
function apply(rows,snapshot) {
  if(snapshot)validate(snapshot);
  const filings=snapshot?[...snapshot.filings].sort((a,b)=>a.date.localeCompare(b.date)):[];
  return rows.map(row=>{
    const time=Date.parse(row.date),start7=new Date(time-7*DAY).toISOString().slice(0,10),start30=new Date(time-30*DAY).toISOString().slice(0,10);
    // No zero-valued absence is treated as known unless the full lookback was fetched.
    const covered=Boolean(snapshot && snapshot.from<=start30 && snapshot.to>=new Date(time-DAY).toISOString().slice(0,10));
    const prior=covered?filings.filter(f=>f.date>=start30&&f.date<row.date):[];
    const recent=prior.filter(f=>f.date>=start7);
    const isForm=(r,f)=>r.form===f||r.form===f+'/A';
    const sec=[Math.log1p(recent.length),recent.filter(r=>isForm(r,'8-K')).length,prior.filter(r=>isForm(r,'10-Q')).length,prior.filter(r=>isForm(r,'10-K')).length];
    return {...row,features:[...row.features.slice(0,11),...sec],secWindowCovered:covered,secDateUsed:prior.at(-1)?.date||null,secEventPolicy:POLICY};
  });
}
module.exports={POLICY,NAMES,loadSnapshot,validate,apply};
