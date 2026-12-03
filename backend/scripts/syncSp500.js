require('dotenv').config();
const fs=require('fs'),path=require('path');
const {pool}=require('../database/db');
const {importUniverse,listStocks}=require('../services/sp500');
const {getDailySeries,upsertDailyBars}=require('../services/yahooFinance');
const args=process.argv.slice(2),get=(key,fallback)=>args.find(a=>a.startsWith('--'+key+'='))?.split('=').slice(1).join('=')||fallback;
const file=path.resolve(get('resume',path.join(__dirname,'../storage/sp500-progress.json'))),lock=file+'.lock';
let ownsLock=false,stop=false;
process.on('SIGINT',()=>{stop=true;console.log('Stopping after this stock; progress will be saved.');});
function save(job){job.updatedAt=new Date().toISOString();fs.writeFileSync(file+'.tmp',JSON.stringify(job,null,2));fs.renameSync(file+'.tmp',file);}
async function main(){fs.mkdirSync(path.dirname(file),{recursive:true});try{fs.writeFileSync(lock,String(process.pid),{flag:'wx'});ownsLock=true;}catch{throw new Error('Another download may be running. Lock: '+lock+' (after an abnormal exit, verify no download process remains before removing it).');}
 let job;
 if(args.some(a=>a.startsWith('--resume='))){job=JSON.parse(fs.readFileSync(file,'utf8'));if(job.version!==1||!Array.isArray(job.stocks)||!Number.isInteger(job.rows)||job.rows<1||job.rows>10000)throw new Error('Invalid progress file.');}
 else{if(fs.existsSync(file))throw new Error('Progress already exists. Use --resume="'+file+'" or --resume="'+file+'" --refresh');console.log(await importUniverse());const stocks=(await listStocks()).filter(s=>s.sp500);job={version:1,startedAt:new Date().toISOString(),rows:Number(get('rows',2500)),stocks:stocks.map(s=>({symbol:s.symbol,status:'pending'}))};if(!Number.isInteger(job.rows)||job.rows<1||job.rows>10000)throw new Error('--rows must be 1 to 10000.');save(job);}
 if(args.includes('--update-universe')){console.log(await importUniverse());const current=(await listStocks()).filter(s=>s.sp500);const old=new Map(job.stocks.map(s=>[s.symbol,s]));const symbols=new Set(current.map(s=>s.symbol));job.removedStocks=[...(job.removedStocks||[]),...job.stocks.filter(s=>!symbols.has(s.symbol))];job.stocks=current.map(s=>old.get(s.symbol)||{symbol:s.symbol,status:'pending'});job.universeUpdatedAt=new Date().toISOString();save(job);}
 if(args.includes('--refresh')){for(const s of job.stocks)s.status='pending';save(job);}
 const delay=Number(get('delay',3000));if(!Number.isFinite(delay)||delay<1500)throw new Error('--delay must be at least 1500 milliseconds.');
 for(const stock of job.stocks){if(stop)break;if(stock.status==='completed')continue;stock.status='running';save(job);try{
 const [coverage]=await pool.execute('SELECT COUNT(*) count FROM stock_prices WHERE symbol=?',[stock.symbol]);
 // Keep imported historical rows intact; add missing dates and refresh the recent overlap only.
 const series=await getDailySeries(stock.symbol,coverage[0].count>=job.rows?30:job.rows);
 const [dates]=await pool.execute('SELECT date FROM stock_prices WHERE symbol=?',[stock.symbol]);const existing=new Set(dates.map(r=>r.date)),recent=new Set(series.values.slice(-5).map(r=>r.datetime));
 const bars=series.values.filter(r=>!existing.has(r.datetime)||recent.has(r.datetime));
 stock.processed=await upsertDailyBars(stock.symbol,bars);stock.latestDate=series.values.at(-1).datetime;stock.status='completed';delete stock.error;
 }catch(e){stock.status='failed';stock.error=e.message;}
 save(job);const completed=job.stocks.filter(s=>s.status==='completed').length;console.log(`${completed}/${job.stocks.length} ${stock.symbol}: ${stock.status}${stock.error?' '+stock.error:''}`);
 if(stock.error?.includes('429')){console.log('Yahoo throttled requests. Progress saved; resume later.');break;}
 await new Promise(r=>setTimeout(r,delay));}
 console.log('Progress: '+file);console.log('Resume: node scripts/syncSp500.js --resume="'+file+'"');
}
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(async()=>{if(ownsLock)fs.unlinkSync(lock);await pool.end();});
