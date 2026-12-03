const fs = require('fs');
const path = require('path');
const monitor = require('./crashMonitor');

function buildReplay(prices, vix, peakDate, view = 'trough') {
  if (!['trough', 'recovery'].includes(view)) {
    const error = new Error('View must be trough or recovery'); error.status = 400; throw error;
  }
  const features = monitor.features(prices, vix);
  const episodes = monitor.episodes(prices, features);
  const episode = episodes.find(e => e.peakDate === peakDate);
  if (!episode) { const error = new Error('Select a peak date from the crash episode list'); error.status = 400; throw error; }
  const peakIndex = prices.findIndex(p => p.date === episode.peakDate);
  const endDate = view === 'recovery' ? episode.recoveryDate : episode.troughDate;
  const endIndex = endDate ? prices.findIndex(p => p.date === endDate) : prices.length - 1;
  const start = Math.max(199, peakIndex - 126);
  const end = Math.min(prices.length - 1, endIndex + (view === 'trough' ? 63 : 0));
  const lookup = new Map(features.map(f => [f.index, f]));
  let highest = -Infinity;
  const rows = [];
  // Compute the running peak from the start of the dataset, not the visible window.
  for (let i = 0; i <= end; i++) {
    highest = Math.max(highest, prices[i].close);
    if (i < start) continue;
    const f = lookup.get(i);
    rows.push({date: prices[i].date, close: prices[i].close,
      sma200: f.close / (1 + f.signals[0].value / 100),
      drawdown: (prices[i].close / highest - 1) * 100,
      vix: f.signals[3].value, score: f.score, complete: f.complete,
      band: f.complete ? f.band : 'Incomplete', signals: f.signals});
  }
  return {episode, view, rows, from: rows[0].date, through: rows.at(-1).date,
    note: 'Retrospective replay. Episode dates were selected after the event. Signals at each date use only prices through that date; missing VIX remains unavailable.'};
}

function getReplay(peakDate, view) {
  const dir = path.join(__dirname, '..', 'crash-data');
  return buildReplay(monitor.csv(fs.readFileSync(path.join(dir, 'sp500.csv'), 'utf8'), 'S&P 500'),
    monitor.csv(fs.readFileSync(path.join(dir, 'vix.csv'), 'utf8'), 'VIX'), peakDate, view);
}
module.exports = {buildReplay, getReplay};
