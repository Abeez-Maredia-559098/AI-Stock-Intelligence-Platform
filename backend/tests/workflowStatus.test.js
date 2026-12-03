const test=require('node:test'),assert=require('node:assert/strict');
const {legacyNewsHistoryOnly,isNewsHistoryShortage}=require('../services/workflowStatus');
test('news-history shortages are blocked while real or mixed failures stay failed',()=>{
 const shortage='Model B is collecting real news: at least 100 eligible sessions with prior news within seven days are required; found 96. No missing news is fabricated.';
 const details='market (1 sessions): waiting for the recording window | market_osint (1 sessions): '+shortage;
 assert.equal(isNewsHistoryShortage(shortage),true);
 assert.equal(legacyNewsHistoryOnly(details),true);
 assert.equal(legacyNewsHistoryOnly(details+' | market (5 sessions): TensorFlow load failed'),false);
 assert.equal(legacyNewsHistoryOnly('market (1 sessions): waiting for the recording window'),false);
 assert.equal(isNewsHistoryShortage('Model B training failed: missing weights'),false);
});
