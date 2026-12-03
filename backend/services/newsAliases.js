const fs=require('fs'),path=require('path');
const {atomicJson}=require('./atomicJson');
const file=path.join(__dirname,'../storage/news-research/ticker-aliases.json');
const symbol=value=>typeof value==='string'&&/^[A-Z0-9.-]{1,15}$/.test(value);
function validate(input){
 if(!symbol(input?.symbol)||!symbol(input?.providerSymbol)||input.reviewed!==true||!['company','reason','source'].every(key=>typeof input[key]==='string'&&input[key].trim().length>=3&&input[key].length<=500))throw Object.assign(Error('Provide stock and provider tickers, company, evidence source, reason, and confirm the same issuer was verified.'),{status:400});
 return {symbol:input.symbol,providerSymbol:input.providerSymbol,company:input.company.trim(),reason:input.reason.trim(),source:input.source.trim(),reviewed:true,reviewedAt:new Date().toISOString()};
}
function read(){try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch(error){if(error.code==='ENOENT')return {};throw error;}}
async function save(input){const entry=validate(input),{pool}=require('../database/db');const [rows]=await pool.execute('SELECT symbol FROM sp500_members WHERE symbol=?',[entry.symbol]);if(!rows.length)throw Object.assign(Error('Choose an imported stock.'),{status:400});const aliases=read();aliases[entry.symbol]=entry;fs.mkdirSync(path.dirname(file),{recursive:true});atomicJson(file,aliases);return entry;}
module.exports={read,save,validate};
