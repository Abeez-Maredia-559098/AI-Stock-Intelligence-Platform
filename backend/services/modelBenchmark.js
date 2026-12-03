const report = require('../research/market-model-benchmark.json');

function getModelBenchmark(symbol = 'AAPL', phase = 'development') {
  if (!/^[A-Z0-9][A-Z0-9.-]{0,14}$/.test(symbol) || !['development', 'confirmation'].includes(phase)) {
    const error = new Error('Choose a valid stock and development or confirmation.');
    error.status = 400;
    throw error;
  }
  if (!report.symbols.includes(symbol)) return {
    available: false, symbol, phase, symbols: report.symbols, rows: [],
    message: `The 20-approach comparison has not yet been recorded for ${symbol}. No scores are available for this stock.`
  };
  const scores = report.results[phase];
  const rows = report.models.map(model => ({ model, ...scores[model].stocks[symbol] }))
    .sort((a, b) => a.mae - b.mae);
  const selected = report.models.filter(model => !report.baselines.includes(model))
    .reduce((best, model) => report.results.development[model].stocks[symbol].mae < report.results.development[best].stocks[symbol].mae ? model : best);
  return {
    available: true, symbols: report.symbols, symbol, phase, rows,
    selectedOnDevelopment: selected,
    overallSelectedOnDevelopment: report.selectedOnDevelopment,
    alwaysUp: report.alwaysUp[phase][symbol],
    period: report.periods[phase], featureNames: report.featureNames,
    baselines: report.baselines, seeds: report.seeds, versions: report.versions,
    inputSha256: report.inputSha256,
    methodology: report.methodology
  };
}
module.exports = { getModelBenchmark };
