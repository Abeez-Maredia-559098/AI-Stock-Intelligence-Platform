const fs=require('node:fs'),path=require('node:path');
const file=path.join(__dirname,'../research/arima-benchmark/results.json');
function exportReport(){const report=JSON.parse(fs.readFileSync(file,'utf8'));if(report.version!==1||report.role!=='research_benchmark')throw new Error('Invalid recorded ARIMA research report');return report;}
function getReport(input){const symbol=String(input).trim().toUpperCase();if(!/^[A-Z0-9.-]{1,15}$/.test(symbol)){const e=new Error('Invalid stock symbol');e.status=400;throw e;}const {stocks,...report}=exportReport();return {...report,stock:stocks[symbol]||{symbol,status:'not_tested',error:'This stock is not in the recorded research snapshot.'}};}
module.exports={getReport,exportReport};
