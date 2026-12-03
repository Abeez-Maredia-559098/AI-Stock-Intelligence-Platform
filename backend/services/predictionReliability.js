const { pool } = require('../database/db');
const WINDOW = 60, MIN_OBSERVATIONS = 30;
const numeric = v => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null;
function summarize(rows) {
  const seen = new Set(); let invalid = 0;
  const usable = rows.filter(r => { const key = String(r.as_of_date); if (seen.has(key)) return false; seen.add(key); if (numeric(r.predicted_return_pct) === null || numeric(r.actual_return_pct) === null) { invalid++; return false; } return true; }).slice(0, WINDOW);
  const count = usable.length;
  if (!count) return { count: 0, invalid, status: 'No evaluated observations', mae: null, rmse: null, directionalAccuracy: null, baselineMae: null, baselineRmse: null, deltaMae: null, from: null, through: null };
  const mean = fn => usable.reduce((s,r) => s + fn(r),0)/count;
  const mae = mean(r => Math.abs(Number(r.predicted_return_pct)-Number(r.actual_return_pct)));
  const baselineMae = mean(r => Math.abs(Number(r.actual_return_pct)));
  return {count, invalid, status: count < MIN_OBSERVATIONS ? 'Limited observations' : 'Descriptive evidence available', mae, rmse: Math.sqrt(mean(r => (Number(r.predicted_return_pct)-Number(r.actual_return_pct))**2)), directionalAccuracy: 100*mean(r => Number(Math.sign(Number(r.predicted_return_pct))===Math.sign(Number(r.actual_return_pct)))), baselineMae, baselineRmse: Math.sqrt(mean(r=>Number(r.actual_return_pct)**2)), deltaMae: mae-baselineMae, from: usable.at(-1).as_of_date, through: usable[0].as_of_date};
}
async function getReliability(symbol) {
  if (!/^[A-Z0-9.^-]{1,15}$/.test(symbol)) throw new Error('Invalid stock symbol.');
  const [dates] = await pool.execute(`SELECT (SELECT MAX(date) FROM stock_prices WHERE symbol=?) marketDate, (SELECT MAX(date) FROM news_daily WHERE symbol=? AND article_count>0) newsDate, (SELECT MAX(date) FROM sec_daily WHERE symbol=?) secStoredDate`,[symbol,symbol,symbol]);
  const models = [];
  for(const variant of ['market','market_osint']) {
    const [rows] = await pool.execute(`SELECT id,as_of_date,predicted_return_pct,actual_return_pct FROM predictions WHERE symbol=? AND variant=? AND horizon='next_trading_day' AND evaluated_at IS NOT NULL AND actual_return_pct IS NOT NULL ORDER BY as_of_date DESC,id DESC`,[symbol,variant]);
    const [pending] = await pool.execute(`SELECT COUNT(DISTINCT as_of_date) count FROM predictions WHERE symbol=? AND variant=? AND horizon='next_trading_day' AND (evaluated_at IS NULL OR actual_return_pct IS NULL)`,[symbol,variant]);
    models.push({variant,pending:Number(pending[0].count),...summarize(rows)});
  }
  return {symbol,checkedAt:new Date().toISOString(),window:WINDOW,minObservations:MIN_OBSERVATIONS,dates:dates[0],models};
}
module.exports = {getReliability,summarize};
