// NYSE full-day closures. Early-close days remain trading sessions.
// Sources and supported range are explicit: unknown years are never guessed.
const calendar={
 '2025':['01-01','01-09','01-20','02-17','04-18','05-26','06-19','07-04','09-01','11-27','12-25'],
 '2026':['01-01','01-19','02-16','04-03','05-25','06-19','07-03','09-07','11-26','12-25'],
 '2027':['01-01','01-18','02-15','03-26','05-31','06-18','07-05','09-06','11-25','12-24'],
 '2028':['01-17','02-21','04-14','05-29','06-19','07-04','09-04','11-23','12-25']
};
const SOURCES=[
 'https://ir.theice.com/press/news-details/2024/NYSE-Group-Announces-2025-2026-and-2027-Holiday-and-Early-Closings-Calendar/default.aspx',
 'https://ir.theice.com/press/news-details/2025/NYSE-Group-Announces-2026-2027-and-2028-Holiday-and-Early-Closings-Calendar/default.aspx',
 'https://ir.theice.com/press/news-details/2024/The-New-York-Stock-Exchange-Will-Close-Markets-on-January-9-to-Honor-the-Passing-of-Former-President-Jimmy-Carter-on-National-Day-of-Mourning/default.aspx'
];
function isSession(date){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw Error('Invalid market date.');
 const year=date.slice(0,4);if(!calendar[year])throw Error('Trading calendar unavailable for '+year+'; update the verified NYSE calendar.');
 return ![0,6].includes(new Date(date+'T12:00:00Z').getUTCDay())&&!calendar[year].includes(date.slice(5));
}
function following(asOfDate,count=5){
 if(!isSession(asOfDate))throw Error('Forecast date is not a scheduled trading session.');
 const result=[],date=new Date(asOfDate+'T12:00:00Z');
 while(result.length<count){date.setUTCDate(date.getUTCDate()+1);const key=date.toISOString().slice(0,10);if(isSession(key))result.push(key);}
 return result;
}
function checkHorizon(asOfDate,rows,through,days=5){
 try{
  const expected=following(asOfDate,days),targetDate=expected.at(-1),byDate=new Map(rows.map(row=>[row.date,row]));
  const missing=expected.filter(date=>date<=through&&!(Number.isFinite(Number(byDate.get(date)?.close))&&Number(byDate.get(date)?.close)>0));
  return {status:missing.length?'missing_sessions':targetDate>through?'pending':'ready',expected,targetDate,missing,policy:'nyse_verified_2025_2028_v1'};
 }catch(error){return {status:'calendar_unavailable',expected:[],targetDate:null,missing:[],reason:error.message};}
}
function recentIntegrity(rows,limit=30){
 const latest=rows.at(-1)?.date;if(!latest)return {status:'no_prices',missing:[],reason:'No stored prices.'};
 let start=rows[Math.max(0,rows.length-limit)]?.date;
 if(start<'2025-01-01')start='2025-01-01';
 const actual=new Set(rows.map(row=>row.date)),missing=[];
 try{for(let date=new Date(start+'T12:00:00Z');date.toISOString().slice(0,10)<=latest;date.setUTCDate(date.getUTCDate()+1)){const key=date.toISOString().slice(0,10);if(isSession(key)&&!actual.has(key))missing.push(key);}return {status:missing.length?'missing_sessions':'complete',from:start,to:latest,missing};}
 catch(error){return {status:'calendar_unavailable',missing,reason:error.message};}
}
module.exports={isSession,following,checkHorizon,recentIntegrity,SOURCES,checkedAt:'2026-10-17',supportedYears:[2025,2026,2027,2028]};
