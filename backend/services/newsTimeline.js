const {pool}=require('../database/db');
const {invalid}=require('./portfolioValidation');
async function timeline(value,id){
 const symbol=String(value||'').toUpperCase();if(!/^[A-Z][A-Z0-9.-]{0,14}$/.test(symbol))throw invalid('Choose a valid stock.');
 const [forecasts]=await pool.execute("SELECT p.id,p.as_of_date,p.horizon,p.predicted_return_pct,p.created_at,p.actual_return_pct,a.model_metadata FROM predictions p LEFT JOIN forecast_archive a ON a.prediction_id=p.id WHERE p.symbol=? AND p.variant='market_osint' ORDER BY p.as_of_date DESC,p.id DESC LIMIT 60",[symbol]);
 if(id&&!forecasts.some(f=>String(f.id)===String(id)))throw invalid('Choose a forecast in the latest 60 Model B records.');
 const selected=forecasts.find(f=>String(f.id)===String(id))||forecasts[0];
 const choices=forecasts.map(({model_metadata,...f})=>f);
 if(!selected)return {symbol,forecasts:[],selected:null};
 let metadata={};try{metadata=JSON.parse(selected.model_metadata||'{}');}catch{}
 const frozen=metadata.forecastInputs;
 const [live]=await pool.execute('SELECT * FROM news_daily WHERE symbol=? AND date<? AND article_count>0 ORDER BY date DESC LIMIT 1',[symbol,selected.as_of_date]);
 const date=frozen?.newsDateUsed||live[0]?.date||null;
 let articles=[],ledgerNote='No headline ledger is available.';
 if(date){const fs=require('fs'),path=require('path'),file=path.join(__dirname,'../storage/news-research/news-research.sqlite');if(fs.existsSync(file)){
  let db;try{db=new (require('node:sqlite').DatabaseSync)(file,{readOnly:true});db.exec('PRAGMA busy_timeout=1000');
   const method='headline_finbert_4556d13015211d73dccd3fdd39d39232506f3e43';
   const candidates=db.prepare(`SELECT a.headline,o.url,o.source,o.published_at,o.first_seen,s.scored_at,s.sentiment,s.label FROM articles a JOIN observations o ON o.article_id=a.id AND o.provider='finnhub' JOIN scores s ON s.text_hash=a.text_hash AND s.method=? WHERE a.symbol=? AND o.first_seen<? AND s.scored_at<? ORDER BY o.first_seen DESC`).all(method,symbol,selected.created_at.replace(' ','T').replace(/Z?$/,'Z'),selected.created_at.replace(' ','T').replace(/Z?$/,'Z'));
   const day=v=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(v));
   articles=candidates.filter(a=>{const first=Date.parse(a.first_seen),scored=Date.parse(a.scored_at),published=Date.parse(a.published_at);if(!Number.isFinite(first)||!Number.isFinite(scored)||!Number.isFinite(published))return false;const age=(Date.parse(day(a.first_seen))-Date.parse(day(a.published_at)))/86400000;return age>=0&&age<=7&&day(new Date(Math.max(first,scored)))===date;}).slice(0,50);
   ledgerNote='Up to 50 matching Finnhub ledger headlines whose retrieval/scoring availability falls on this feature date. This is supporting evidence, not proof that a headline caused the prediction.';
  }catch{ledgerNote='Headline ledger could not be read; aggregate inputs remain available.';}finally{db?.close();}
 }}
 const {model_metadata,...forecast}=selected;
 return {symbol,forecasts:choices,selected:forecast,verified:!!frozen,inputs:frozen||null,availablePriorAggregate:!frozen?live[0]||null:null,articles,ledgerNote,note:frozen?'These feature values and dates were archived with the original forecast. Sentiment is a model estimate, not a stock-rise probability.':'This older forecast has no frozen input snapshot. The displayed prior aggregate is reconstructed from the current live table and cannot establish the exact inputs originally used.'};
}
module.exports={timeline};
