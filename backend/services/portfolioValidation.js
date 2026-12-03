const MAX_TRADE_SHARES=1_000_000_000;
function invalid(message){return Object.assign(new Error(message),{status:400});}
function validateTrade(input){
 const action=String(input?.action||'').trim().toUpperCase();
 const symbol=String(input?.symbol||'').trim().toUpperCase();
 const raw=input?.shares??input?.quantity;
 const shares=typeof raw==='number'||typeof raw==='string'&&raw.trim()!==''?Number(raw):NaN;
 if(!['BUY','SELL'].includes(action))throw invalid('Choose BUY or SELL.');
 if(!/^[A-Z][A-Z0-9.-]{0,14}$/.test(symbol))throw invalid('Enter a valid stock symbol of 1–15 characters, such as AAPL or BRK.B.');
 if(!Number.isFinite(shares)||shares<=0||shares>MAX_TRADE_SHARES)throw invalid('Enter shares greater than 0 and no more than 1,000,000,000 per simulated trade.');
 return {action,symbol,shares};
}
module.exports={validateTrade,MAX_TRADE_SHARES,invalid};
