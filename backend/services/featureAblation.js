const secWindows = require('./secEventWindows');
const crypto = require('crypto');
const tf = require('../ml/tensorflow');
const { loadHistory, loadNewsMap, loadSecMap, buildFeatureRows, MARKET_FEATURE_NAMES, OSINT_FEATURE_NAMES, OSINT_ALIGNMENT_POLICY } = require('../ml/trainModel');
const { fitPredict, trainingBefore, coverage, metrics } = require('./backtesting');
const { fitRidge, predictRidge, RIDGE_ALPHA } = require('./ridgeBacktestModel');
const SEEDS = [11, 29, 47, 71, 101];
const GROUPS = ['market', 'news', 'sec', 'both'];
const FAMILIES = ['neural', 'ridge'];
const NAMES = [...MARKET_FEATURE_NAMES, ...OSINT_FEATURE_NAMES];
const COLUMNS = {
  market: MARKET_FEATURE_NAMES.map(name => NAMES.indexOf(name)),
  news: ['news_sentiment','news_article_count_log','news_positive_ratio','news_negative_ratio'].map(name => NAMES.indexOf(name)),
  sec: ['sec_filing_count_log','sec_8k_count','sec_10q_count','sec_10k_count'].map(name => NAMES.indexOf(name))
};
if (Object.values(COLUMNS).flat().some(i => i < 0)) throw new Error('Feature contract changed; review ablation feature groups.');
function indices(group) {
  if (!GROUPS.includes(group)) throw new Error('Unknown feature group.');
  return [...COLUMNS.market, ...(['news','both'].includes(group) ? COLUMNS.news : []), ...(['sec','both'].includes(group) ? COLUMNS.sec : [])];
}
function select(rows, group) { const columns = indices(group); return rows.map(r => ({ ...r, features: columns.map(i => r.features[i]) })); }
function varies(rows, columns) { return rows.length > 1 && columns.some(i => rows.some(r => Math.abs(r.features[i] - rows[0].features[i]) > 1e-10)); }
function secCoverage(rows) {
  const present = rows.filter(r => r.secDateUsed);
  const ages = present.map(r => (Date.parse(r.date) - Date.parse(r.secDateUsed)) / 86400000);
  return { rows: rows.length, priorDateRows: rows.filter(r => r.secWindowCovered ?? Boolean(r.secDateUsed)).length, priorDatePercent: rows.length ? rows.filter(r => r.secWindowCovered ?? Boolean(r.secDateUsed)).length / rows.length * 100 : 0,
    distinctDates: new Set(present.map(r => r.secDateUsed)).size, varyingInputs: varies(rows, COLUMNS.sec), maxAgeDays: ages.length ? Math.max(...ages) : null };
}
function eligibility(train, test, errors = {}) {
  const trainNews = coverage(train), testNews = coverage(test), trainSec = secCoverage(train), testSec = secCoverage(test);
  const newsReason = errors.news || (trainNews.distinctNewsDays < 10 ? 'Fewer than 10 distinct training news dates.' :
    trainNews.newsPercent < 80 || testNews.newsPercent < 80 ? 'News available on fewer than 80% of training or test rows.' :
    trainNews.staleNewsRows || testNews.staleNewsRows ? 'Training or test news exceeds seven calendar days old.' :
    !varies(train, COLUMNS.news) ? 'News inputs are constant in training; their contribution cannot be assessed.' : null);
  const windowMode = train.some(r => r.secEventPolicy);
  const secReason = errors.sec || (windowMode && [...train,...test].some(r => !r.secWindowCovered) ? 'SEC snapshot does not cover every full 30-day lookback. Fetch the missing date range.' : null) || (!trainSec.priorDateRows ? 'No prior SEC data in training; missing data is not evidence of no filings.' :
    !testSec.priorDateRows ? 'No prior SEC data in testing.' :
    !trainSec.varyingInputs ? 'SEC inputs are constant in training; their contribution cannot be assessed.' : null);
  return { reasons: { market: null, news: newsReason, sec: secReason, both: newsReason || secReason }, trainNews, testNews, trainSec, testSec };
}
function prepare(snapshot, options) {
  const history = snapshot.history.filter(r => !options.to || r.date <= options.to).slice(-options.maxRows);
  if (history.some((r,i) => !r.date || r.close <= 0 || (i && r.date <= history[i-1].date))) throw new Error('Invalid or unordered market history.');
  const targets = new Map(history.slice(0,-1).map((r,i) => [r.date,history[i+1].date]));
  let rows = buildFeatureRows(history, { includeOsint: true, newsMap: snapshot.news, secMap: snapshot.sec })
    .filter(r => Number.isFinite(r.target) && targets.has(r.date) && (!options.from || r.date >= options.from))
    .map(r => ({ ...r, targetDate: targets.get(r.date) }));
  if (options.mode === 'sec_windows') rows = secWindows.apply(rows, snapshot.secWindowData);
  const start = rows.length - options.testSessions;
  if (start < options.minTrain + 1) throw new Error(`Not enough labeled rows in this period: ${rows.length}. Extend coverage or reduce test sessions.`);
  const folds = [];
  for (let i = start; i < rows.length; i += options.retrainEvery) {
    const test = rows.slice(i,i+options.retrainEvery), train = trainingBefore(rows.slice(0,i),test[0].date);
    if (train.length < options.minTrain) throw new Error('Insufficient strictly earlier training labels.');
    folds.push({ train, test, audit: { number: folds.length+1, trainSamples: train.length, trainFrom: train[0].date, trainThrough: train.at(-1).targetDate,
      testInputFrom: test[0].date, targetFrom: test[0].targetDate, targetThrough: test.at(-1).targetDate, ...eligibility(train,test,snapshot.errors) } });
  }
  return folds;
}
const stats = values => {
  if (!values.length) return { mean: null, sd: null, min: null, max: null };
  const mean = values.reduce((s,v) => s+v,0)/values.length;
  return { mean, sd: Math.sqrt(values.reduce((s,v) => s+(v-mean)**2,0)/values.length), min: Math.min(...values), max: Math.max(...values) };
};
function repeatSummary(runs, symbols) {
  return { completedSeeds: runs.length, stocks: symbols.map(symbol => {
    const stocks = runs.map(run => run.stocks.find(s => s.symbol === symbol));
    const comparisons = [];
    for (const family of FAMILIES) for (const group of GROUPS) {
      const method = `${family}_${group}`, baseline = `${family}_market`;
      const eligible = stocks.map(s => (s?.records || []).filter(r => Number.isFinite(r[method]) && Number.isFinite(r[baseline])));
      const key = r => `${r.asOfDate}|${r.targetDate}`;
      let common = new Set((eligible[0] || []).map(key));
      for (const rows of eligible.slice(1)) { const keys = new Set(rows.map(key)); common = new Set([...common].filter(k => keys.has(k))); }
      const perSeed = eligible.map((rows,i) => {
        const matched = rows.filter(r => common.has(key(r)));
        return { seed: runs[i].seed, model: metrics(matched,method), market: metrics(matched,baseline), unchanged: metrics(matched,'unchanged'),
          alwaysUp: matched.length ? matched.filter(r => r.actual > 0).length/matched.length*100 : null };
      });
      const summaries = {};
      for (const metric of ['mae','rmse','directionalAccuracy']) {
        summaries[metric] = { model: stats(perSeed.map(r => r.model[metric]).filter(Number.isFinite)), market: stats(perSeed.map(r => r.market[metric]).filter(Number.isFinite)),
          delta: stats(perSeed.filter(r => Number.isFinite(r.model[metric]) && Number.isFinite(r.market[metric])).map(r => r.model[metric]-r.market[metric])),
          unchanged: stats(perSeed.map(r => r.unchanged[metric]).filter(Number.isFinite)) };
      }
      const reasons = [...new Set(stocks.flatMap(s => (s?.folds || []).map(f => f.methodReasons?.[method]).filter(Boolean)))];
      comparisons.push({ family, group, count: common.size, excludedBySeed: eligible.map((r,i) => ({ seed: runs[i].seed, count: r.length-common.size })),
        reasons, summaries, alwaysUp: stats(perSeed.map(r => r.alwaysUp).filter(Number.isFinite)), perSeed });
    }
    return { symbol, comparisons };
  }) };
}
async function runAblation(options, progress = () => {}, checkpoint = () => {}, control = {}) {
  const snapshots={},prepared={},failures=[],hashes={};
  for(const symbol of options.symbols){
    const load=async()=>{
      try{
        const history=await loadHistory(symbol,options.to?null:options.maxRows);
        const errors={};let news=new Map(),sec=new Map(),secWindowData=null;
        try{news=await loadNewsMap(symbol);}catch(error){errors.news='News load failed: '+error.message;}
        try{if(options.mode==='sec_windows')secWindowData=secWindows.loadSnapshot(symbol);else sec=await loadSecMap(symbol);}catch(error){errors.sec='SEC load failed: '+error.message;}
        const snapshot={history,news,sec,errors,secWindowData};
        return {snapshot,folds:prepare(snapshot,options)};
      }catch(error){return {error:error.message};}
    };
    const loaded=control.store?await control.store.get('input',symbol,load):{value:await load()};
    hashes[symbol]=loaded.sha256||null;
    if(loaded.value.error)failures.push({symbol,error:loaded.value.error});
    else{snapshots[symbol]=loaded.value.snapshot;prepared[symbol]=loaded.value.folds;}
    progress('Preparing frozen inputs: '+symbol);
  }
  const report = { kind: 'feature_ablation', backtestVersion: options.mode === 'sec_windows' ? 'sec_event_windows_v1' : 'feature_ablation_v1', secEventPolicy: options.mode === 'sec_windows' ? secWindows.POLICY : null, options, seeds: SEEDS, failures,
    featureGroups: Object.fromEntries(GROUPS.map(g => [g,indices(g).map(i => options.mode === 'sec_windows' && i >= 11 ? secWindows.NAMES[i-11] : NAMES[i])])),
    datasetHash: crypto.createHash('sha256').update(JSON.stringify(control.store?hashes:snapshots,(_,v) => v instanceof Map ? [...v] : v)).digest('hex'),
    osintAlignmentPolicy: OSINT_ALIGNMENT_POLICY, runtime: { node: process.version, tensorflow: tf.version.tfjs },
    limitations: ['Retrospective development experiment on already inspected periods; not an untouched confirmation test.',
      'Same dates and target returns across feature groups; normalization uses training rows only. Pairwise summaries use outcomes present in every completed seed.',
      'Adding inputs changes neural-network initialization dimensions even with the same seed. Comparisons are descriptive, not causal estimates.',
      options.mode === 'sec_windows' ? 'SEC counts cover strictly prior 7-day filing/8-K windows and 30-day 10-Q/10-K windows. Zero is meaningful only with full fetched lookback coverage. This version changes both the SEC dataset and representation; differences from older reports cannot isolate the window effect.' : 'SEC uses the existing latest-prior-date carry-forward rule. Old filings may be carried for long periods; age is reported and source completeness is unverified.',
      'Missing or constant SEC data skips SEC and combined groups; it does not count as evidence that filings add no value.',
      'Repeated seeds do not create independent test outcomes. SD across seeds is not a confidence interval.'], seedRuns: [], summary: null };
  // Ridge is deterministic: compute each fold/group once, reuse across seeds.
  const ridgeCache = new Map();
  for (const seed of SEEDS) {
    const run = { seed, stocks: [], failures: [] };
    for (const [symbol,folds] of Object.entries(prepared)) {
      const calculate=async()=>{
      const records = [], audits = [];
      for (const {train,test,audit} of folds) {
        const predictions = {}, methodReasons = {}, ridgeModels = {};
        for (const group of GROUPS) {
          for (const family of FAMILIES) methodReasons[`${family}_${group}`] = audit.reasons[group];
          if (audit.reasons[group]) continue;
          const xTrain = select(train,group), xTest = select(test,group);
          progress(`${symbol}: seed ${seed}, period ${audit.number}, ${group}`);
          try { predictions[`neural_${group}`] = await fitPredict(xTrain,xTest,options.epochs,seed+(audit.number-1)*100000); }
          catch(e) { methodReasons[`neural_${group}`] = e.message; }
          const cacheKey = `${symbol}|${audit.number}|${group}`;
          if (!ridgeCache.has(cacheKey)) {
            try { const model = fitRidge(xTrain,RIDGE_ALPHA); ridgeCache.set(cacheKey,{ model, predictions: predictRidge(model,xTest) }); }
            catch(e) { ridgeCache.set(cacheKey,{ error: e.message }); }
          }
          const ridge = ridgeCache.get(cacheKey);
          if (ridge.error) methodReasons[`ridge_${group}`] = ridge.error;
          else { predictions[`ridge_${group}`] = ridge.predictions; ridgeModels[group] = ridge.model; }
        }
        test.forEach((r,i) => records.push({ symbol, fold: audit.number, asOfDate: r.date, targetDate: r.targetDate, actual: r.target, currentClose: r.close,
          unchanged: 0, newsDateUsed: r.newsDateUsed, secDateUsed: r.secDateUsed,
          ...Object.fromEntries(FAMILIES.flatMap(f => GROUPS.map(g => { const key = `${f}_${g}`; return [key,predictions[key]?.[i] ?? null]; }))) }));
        audits.push({ ...audit, methodReasons, ridgeModels });
      }
      return {symbol,records,folds:audits};
      };
      const completed=control.store?await control.store.get('result',seed+'-'+symbol,calculate):{value:await calculate()};
      run.stocks.push(completed.value);
      report.progress={seed,completedStocks:run.stocks.length,totalStocks:Object.keys(prepared).length,completedSeeds:report.seedRuns.length};
      checkpoint(report);
    }
    report.seedRuns.push(run); report.summary = repeatSummary(report.seedRuns,options.symbols); checkpoint(report);
  }
  return report;
}
module.exports = { runAblation, repeatSummary, select, indices, eligibility, prepare, secCoverage };
