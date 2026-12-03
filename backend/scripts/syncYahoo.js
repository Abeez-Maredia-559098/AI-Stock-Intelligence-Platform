require('dotenv').config({quiet:true});
const {syncDailyMarketData}=require('../services/yahooFinance');
const {pool}=require('../database/db');
const args=process.argv.slice(2),count=Number(args.find(a=>a.startsWith('--rows='))?.split('=')[1]||2500),symbols=args.filter(a=>!a.startsWith('--'));
(async()=>{for(const s of symbols.length?symbols:['AAPL','MSFT']){console.log(await syncDailyMarketData(s,count));await new Promise(r=>setTimeout(r,1500));}})().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>pool.end());
