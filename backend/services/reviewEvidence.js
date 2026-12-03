const {pool}=require('../database/db');
async function snapshot(){
 const diagnostics=await require('./modelBDiagnostics').report(),integrity=await require('./priceIntegrity').report();
 const [counts]=await pool.query('SELECT COUNT(*) priceRows,COUNT(DISTINCT symbol) stocks,MAX(date) latestPriceDate FROM stock_prices');
 const [workflow]=await pool.query("SELECT symbol,status,error,last_forecast FROM stock_workflow WHERE status='completed' ORDER BY updated_at DESC LIMIT 1");
 const [evaluated]=await pool.query("SELECT p.*,o.date outcome_date FROM predictions p LEFT JOIN prediction_outcomes o ON o.prediction_id=p.id WHERE p.actual_return_pct IS NOT NULL AND p.horizon='next_trading_day' ORDER BY p.evaluated_at DESC,p.id DESC LIMIT 1");
 const skipped=diagnostics.stocks.find(stock=>stock.issues.some(issue=>issue.blocking));
 const daily=await require('./projectInsights').results({horizonDays:1,cohort:'market'}),weekly=await require('./projectInsights').results({horizonDays:5,cohort:'market'});
 return {generatedAt:new Date().toISOString(),storage:counts[0],modelB:{total:diagnostics.total,ready:diagnostics.ready,categories:diagnostics.categories},successful:workflow[0]||null,skipped:skipped?{symbol:skipped.symbol,issues:skipped.issues}:null,evaluated:evaluated[0]||null,integrity:{complete:integrity.complete,issues:integrity.issues,supportedYears:integrity.supportedYears},daily:{matchedOutcomes:daily.matchedOutcomes,dates:daily.uniqueDates,scores:daily.scores,wins:daily.wins},weekly:{matchedOutcomes:weekly.matchedOutcomes,dates:weekly.uniqueDates,scores:weekly.scores,wins:weekly.wins},limits:['Operational completion does not demonstrate predictive accuracy.','Historical news availability remains retrospective/unverified.','Five-session outcomes require every expected session price.','Research resume reuses frozen inputs and completed stock/seed results.']};
}
module.exports={snapshot};
