const NEWS_HISTORY_STATUS='insufficient_model_b_news_history';
function isNewsHistoryShortage(message){
 return /^Model B is collecting real news: at least 100 eligible sessions with prior news within seven days are required; found \d+\. No missing news is fabricated\.$/.test(message)||/^\d+-session Model B skipped: \d+ populated news dates; at least 10 required\.$/.test(message);
}
function legacyNewsHistoryOnly(details){
 const parts=String(details||'').split(' | ');let shortage=false;
 return parts.length>0&&parts.every(part=>{
  if(/^market(?:_osint)? \([15] sessions\): waiting for the recording window$/.test(part))return true;
  const message=part.replace(/^market_osint \([15] sessions\): /,'');
  if(isNewsHistoryShortage(message)){shortage=true;return true;}return false;
 })&&shortage;
}
module.exports={NEWS_HISTORY_STATUS,isNewsHistoryShortage,legacyNewsHistoryOnly};
