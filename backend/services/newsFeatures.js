const {publish,run,status,SOURCE}=require('./modelBNews');
async function syncNews(value){
 const symbol=String(value||'').trim().toUpperCase();
 if(!/^[A-Z0-9.-]{1,15}$/.test(symbol))throw new Error('Invalid stock symbol');
 const importedRows=await publish([symbol]);
 const current=status();
 if(!current.running)run().catch(error=>console.warn('News collection: '+error.message));
 return {symbol,source:SOURCE,importedRows,queued:true,message:'Finnhub/FinBERT collection runs in the background. Only closed availability dates are published; sufficient coverage is required for Model B.'};
}
module.exports={syncNews};
