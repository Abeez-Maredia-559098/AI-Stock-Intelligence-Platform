const {buildTimeline} = require('./conditionTimeline');
const fs = require('fs');
const path = require('path');
const monitor = require('./crashMonitor');
const HORIZON = 63;

function category(record) {
  if (record.warning) return record.event ? 'detected' : 'false_alarm';
  return record.event ? 'missed' : 'quiet';
}

function buildStudy(prices, vix) {
  const features = monitor.features(prices, vix);
  const validation = monitor.validate(monitor.outcomes(prices, features));
  const byDate = new Map(features.map(f => [f.date, f]));
  const cases = validation.records.map(record => {
    const snapshot = byDate.get(record.date);
    const future = prices.slice(snapshot.index + 1, snapshot.index + HORIZON + 1);
    if (future.length !== HORIZON) throw Error('Incomplete validation window');
    const lowest = future.reduce((low, p) => p.close < low.close ? p : low);
    const hit = future.find(p => p.close / snapshot.close <= .9);
    if (Boolean(hit) !== record.event) throw Error('Outcome disagrees with validation');
    return {date: record.date, through: record.targetThrough, category: category(record),
      band: record.band, warning: record.warning, event: record.event,
      close: snapshot.close, score: snapshot.score, signals: snapshot.signals,
      lowestDate: lowest.date, lowestReturnPct: (lowest.close / snapshot.close - 1) * 100,
      firstHitDate: hit?.date || null, sessionsToHit: hit ? future.indexOf(hit) + 1 : null,
      endReturnPct: (future.at(-1).close / snapshot.close - 1) * 100};
  });
  const counts = {detected: 0, false_alarm: 0, missed: 0, quiet: 0};
  cases.forEach(c => counts[c.category]++);
  return {prices, features, cases, counts, validation};
}

function overview(study) {
  return {success: true, horizon: HORIZON, from: study.validation.from,
    through: study.validation.through, count: study.cases.length, counts: study.counts,
    cases: study.cases, definition: 'A close at least 10% below the sampled start close within the next 63 trading sessions. Only Elevated counts as a warning in this test.'};
}

function detail(study, date) {
  const selected = study.cases.find(c => c.date === date);
  if (!selected) {const error = new Error('Select a date from the validation case list'); error.status = 400; throw error;}
  const index = study.prices.findIndex(p => p.date === date);
  const start = Math.max(0, index - 63);
  const featuresByDate = new Map(study.features.map(f => [f.date, f]));
  const rows = study.prices.slice(start, index + HORIZON + 1).map((p, offset) => ({
    date: p.date, close: p.close, relativeSession: start + offset - index,
    returnPct: (p.close / selected.close - 1) * 100,
    complete: featuresByDate.get(p.date)?.complete || false,
    band: featuresByDate.get(p.date)?.complete ? featuresByDate.get(p.date).band : "Incomplete",
    score: featuresByDate.get(p.date)?.score ?? null,
    signals: featuresByDate.get(p.date)?.signals || []
  }));
  return {success: true, selected, rows, startIndex: index - start, horizon: HORIZON,
    timeline: buildTimeline(rows, selected.firstHitDate)};
}

let cache = null, cacheKey = '';
function getStudy() {
  const dir = path.join(__dirname, '..', 'crash-data');
  const priceFile = path.join(dir, 'sp500.csv'), vixFile = path.join(dir, 'vix.csv');
  const key = [fs.statSync(priceFile).mtimeMs, fs.statSync(vixFile).mtimeMs].join('|');
  if (key !== cacheKey) {
    cache = buildStudy(monitor.csv(fs.readFileSync(priceFile, 'utf8'), 'index'),
      monitor.csv(fs.readFileSync(vixFile, 'utf8'), 'VIX'));
    cacheKey = key;
  }
  return cache;
}
module.exports = {category, buildStudy, overview, detail, getStudy};
