const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const tf = require('../ml/tensorflow');
const { loadHistory, loadNewsMap, loadSecMap, buildFeatureRows, OSINT_ALIGNMENT_POLICY } = require('../ml/trainModel');

const { createSeededModel } = require('./seededBacktestModel');
const { RIDGE_ALPHA, fitRidge, predictRidge } = require('./ridgeBacktestModel');
const SEEDS = [11, 29, 47, 71, 101];

function optionsFor(input = {}) {
  const mode = input.mode || 'standard';
  if (!['standard','ablation','sec_windows'].includes(mode)) throw new Error('Invalid experiment mode.');
  let symbols = [...new Set((Array.isArray(input.symbols) ? input.symbols : String(input.symbols || 'AAPL').split(',')).map(s => String(s).trim().toUpperCase()).filter(Boolean))];
  const allStocks=input.allStocks===true;
  if(allStocks){
    const {DatabaseSync}=require('node:sqlite'),{databasePath}=require('../database/db');
    const db=new DatabaseSync(databasePath,{readOnly:true});
    try{symbols=db.prepare('SELECT symbol FROM sp500_members ORDER BY symbol').all().map(row=>row.symbol);}finally{db.close();}
    if(!symbols.length)throw new Error('Import the S&P 500 stock list before testing all stocks.');
  }
  if(!symbols.length||(!allStocks&&symbols.length>5)||symbols.some(s=>!/^[A-Z0-9.^-]{1,15}$/.test(s)))throw new Error('Choose all imported stocks or enter one to five valid symbols.');
  const integer = (name, fallback, min, max) => {
    const n = Number(input[name] ?? fallback);
    if (!Number.isInteger(n) || n < min || n > max) throw new Error(`${name} must be an integer from ${min} to ${max}.`);
    return n;
  };
  const from = input.from || null, to = input.to || null;
  if (Boolean(from) !== Boolean(to)) throw new Error('Provide both coverage dates, or leave both blank.');
  for (const d of [from, to].filter(Boolean)) {
    if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d) || !Number.isFinite(Date.parse(d)) || new Date(d).toISOString().slice(0,10) !== d) throw new Error('Invalid coverage date.');
  }
  if (from && from >= to) throw new Error('Coverage start must be before coverage end.');
  return { mode, symbols, allStocks, from, to, testSessions: integer('testSessions', 63, 21, 252), epochs: integer('epochs', 30, 1, 100), retrainEvery: 21, minTrain: 252, maxRows: 2500, minNewsPercent: 80, seeds: [...SEEDS], ridgeAlpha: RIDGE_ALPHA };
}

function normalize(train, test) {
  const means = train[0].features.map((_, i) => train.reduce((s, r) => s + r.features[i], 0) / train.length);
  const stds = means.map((mean, i) => Math.sqrt(train.reduce((s, r) => s + (r.features[i] - mean) ** 2, 0) / train.length) || 1);
  const apply = rows => rows.map(r => r.features.map((v, i) => (v - means[i]) / stds[i]));
  return { train: apply(train), test: apply(test) };
}

function metrics(rows, key) {
  const valid = rows.filter(r => Number.isFinite(r[key]) && Number.isFinite(r.actual));
  if (!valid.length) return { count: 0, mae: null, rmse: null, directionalAccuracy: null };
  return {
    count: valid.length,
    mae: valid.reduce((s, r) => s + Math.abs(r[key] - r.actual), 0) / valid.length,
    rmse: Math.sqrt(valid.reduce((s, r) => s + (r[key] - r.actual) ** 2, 0) / valid.length),
    directionalAccuracy: valid.filter(r => Math.sign(r[key]) === Math.sign(r.actual)).length / valid.length * 100
  };
}
function summarize(rows) {
  const result = Object.fromEntries(['market', 'market_osint', 'ridge_market', 'ridge_osint', 'unchanged'].map(k => [k, metrics(rows, k)]));
  result.always_up = { count: rows.length, mae: null, rmse: null, directionalAccuracy: rows.length ? rows.filter(r => r.actual > 0).length / rows.length * 100 : null };
  return result;
}

// Training labels must have become observable strictly before the first test input date.
function trainingBefore(rows, firstTestDate) {
  return rows.filter(r => r.targetDate < firstTestDate);
}
function coverage(rows) {
  const populated = rows.filter(r => r.features[8] > 0 && r.newsDateUsed);
  return {
    rows: rows.length, newsRows: populated.length,
    newsPercent: rows.length ? populated.length / rows.length * 100 : 0,
    distinctNewsDays: new Set(populated.map(r => r.newsDateUsed)).size,
    staleNewsRows: populated.filter(r => (Date.parse(r.date) - Date.parse(r.newsDateUsed)) / 86400000 > 7).length
  };
}

async function fitPredict(train, test, epochs, seed = 11) {
  const normalized = normalize(train, test);
  let xs, ys, xt, prediction, model;
  try {
    xs = tf.tensor2d(normalized.train); ys = tf.tensor2d(train.map(r => [r.target])); xt = tf.tensor2d(normalized.test);
    model = createSeededModel(train[0].features.length, seed);
    await model.fit(xs, ys, { epochs, batchSize: 32, shuffle: false, verbose: 0, yieldEvery: 'batch' });
    prediction = model.predict(xt);
    const values = Array.from(await prediction.data());
    if (values.length !== test.length || values.some(v => !Number.isFinite(v))) throw new Error('Model produced invalid predictions.');
    return values;
  } finally {
    prediction?.dispose(); xs?.dispose(); ys?.dispose(); xt?.dispose();
    if (model) { model.dispose(); model.optimizer?.dispose(); }
  }
}

async function backtestStock(symbol, options, progress = () => {}, snapshot = null) {
  // Keep earlier rows only for rolling-feature warmup, never as training samples.
  const loaded = snapshot ? snapshot.history : await loadHistory(symbol, options.to ? null : options.maxRows);
  const history = loaded.filter(r => !options.to || r.date <= options.to).slice(-options.maxRows);
  if (history.some((r, i) => !r.date || r.close <= 0 || (i && r.date <= history[i - 1].date))) throw new Error('Market history contains invalid prices or duplicate/unordered dates.');
  let news = new Map(), sec = new Map(), osintError = null;
  if (snapshot) { news = snapshot.news; sec = snapshot.sec; osintError = snapshot.osintError; }
  else { try { news = await loadNewsMap(symbol); sec = await loadSecMap(symbol); } catch (e) { osintError = `OSINT unavailable: ${e.message}`; } }
  const targets = new Map(history.slice(0, -1).map((r, i) => [r.date, history[i + 1].date]));
  const features = buildFeatureRows(history, { includeOsint: true, newsMap: news, secMap: sec })
    .filter(r => Number.isFinite(r.target) && targets.has(r.date) && (!options.from || r.date >= options.from))
    .map(r => ({ ...r, targetDate: targets.get(r.date) }));
  const start = features.length - options.testSessions;
  if (start < options.minTrain + 1) throw new Error(`Need at least ${options.minTrain + options.testSessions + 1} usable labeled rows within the selected period; found ${features.length}. Reduce test sessions or extend news coverage and the date range.`);
  const records = [], folds = [];
  for (let offset = start; offset < features.length; offset += options.retrainEvery) {
    const test = features.slice(offset, offset + options.retrainEvery);
    const train = trainingBefore(features.slice(0, offset), test[0].date);
    if (train.length < options.minTrain) throw new Error('Insufficient strictly earlier training labels.');
    const trainCoverage = coverage(train), testCoverage = coverage(test);
    const fold = { number: folds.length + 1, trainSamples: train.length, trainFrom: train[0].date, trainThrough: train.at(-1).targetDate, testFrom: test[0].date, targetFrom: test[0].targetDate, targetThrough: test.at(-1).targetDate, trainCoverage, testCoverage };
    progress(`${symbol}: period ${fold.number}, Model A`);
    const a = await fitPredict(train.map(r => ({ ...r, features: r.features.slice(0, 7) })), test.map(r => ({ ...r, features: r.features.slice(0, 7) })), options.epochs, (options.seed ?? 11) + (fold.number - 1) * 100000);
    const ridgeTrain = train.map(r => ({ ...r, features: r.features.slice(0,7) }));
    const ridgeTest = test.map(r => ({ ...r, features: r.features.slice(0,7) }));
    const ridgeA = fitRidge(ridgeTrain);
    const ridgeAPredictions = predictRidge(ridgeA, ridgeTest);
    let ridgeB = null, ridgeBPredictions = null;
    let b = null;
    // Do not claim a meaningful OSINT comparison when the training period has no news.
    fold.modelBReason = osintError || (trainCoverage.distinctNewsDays < 10 ? 'Fewer than 10 distinct prior news dates in this training period.' :
      trainCoverage.newsPercent < (options.minNewsPercent ?? 80) ? 'Fewer than 80% of training rows have news.' :
      trainCoverage.staleNewsRows > 0 ? 'Training includes news older than 7 days. Fill the gap or choose a covered period.' : null);
    fold.ridgeBReason = fold.modelBReason;
    if (!fold.ridgeBReason) { ridgeB = fitRidge(train); ridgeBPredictions = predictRidge(ridgeB, test); }
    fold.ridgeModels = { market: ridgeA, market_osint: ridgeB };
    if (!fold.modelBReason) {
      progress(`${symbol}: period ${fold.number}, Model B`);
      try { b = await fitPredict(train, test, options.epochs, (options.seed ?? 11) + (fold.number - 1) * 100000); } catch (e) { fold.modelBReason = e.message; }
    }
    test.forEach((r, i) => records.push({ symbol, fold: fold.number, asOfDate: r.date, targetDate: r.targetDate, currentClose: r.close, actual: r.target, market: a[i], market_osint: b ? b[i] : null, ridge_market: ridgeAPredictions[i], ridge_osint: ridgeBPredictions ? ridgeBPredictions[i] : null, unchanged: 0, newsDateUsed: r.newsDateUsed, secDateUsed: r.secDateUsed }));
    folds.push(fold);
  }
  const paired = records.filter(r => Number.isFinite(r.market_osint));
  return { symbol, targetFrom: records[0].targetDate, targetThrough: records.at(-1).targetDate, metrics: summarize(records), pairedMetrics: summarize(paired), pairedCount: paired.length, folds, records };
}

async function runBacktest(options, progress = () => {}, snapshots = null, control = {}) {
  const stocks = [], failures = [];
  for (const symbol of options.symbols) {
    const compute=async()=>{try{if(snapshots?.[symbol]?.error)throw Error(snapshots[symbol].error);return {value:await backtestStock(symbol,options,progress,snapshots?.[symbol])};}catch(error){return {error:error.message};}};
    const saved=control.store?await control.store.get('result',options.seed+'-'+symbol,compute):{value:await compute()};
    if(saved.value.error)failures.push({symbol,error:saved.value.error});else stocks.push(saved.value.value);
    control.onStock?.({seed:options.seed,completedStocks:stocks.length+failures.length,totalStocks:options.symbols.length});
  }
  const paired = stocks.flatMap(s => s.records.filter(r => Number.isFinite(r.market_osint)));
  return { kind: 'historical_simulation', method: 'Expanding training window; retrain every 21 sessions; next-session returns', options,
    osintAlignmentPolicy: OSINT_ALIGNMENT_POLICY,
    generatedAt: new Date().toISOString(),
    backtestVersion: 'ridge_comparison_v4',
    directionRule: 'Three classes: sign(return) = down, flat, up',
    limitations: ['Historical simulation using currently stored data, not forecasts saved before the outcome.', 'Historical revisions, missing market sessions and original publication availability are not verified.', 'Initialization and dropout are seeded; results may differ across TensorFlow versions or hardware.', 'Aggregate results weight each matched stock/session equally; current stock selection may introduce survivorship bias.'],
    stocks, failures, pairedMetrics: summarize(paired), pairedCount: paired.length };
}

function repeatSummary(runs) {
  const key = r => `${r.symbol}|${r.asOfDate}|${r.targetDate}`;
  const paired = runs.map(run => run.stocks.flatMap(s => s.records.filter(r => Number.isFinite(r.market) && Number.isFinite(r.market_osint))));
  let common = new Set((paired[0] || []).map(key));
  for (const rows of paired.slice(1)) { const present = new Set(rows.map(key)); common = new Set([...common].filter(k => present.has(k))); }
  const perSeed = runs.map((run, i) => ({ seed: run.options.seed, metrics: summarize(paired[i].filter(r => common.has(key(r)))) }));
  const stats = values => {
    if (!values.length) return { mean: null, sd: null, min: null, max: null };
    const mean = values.reduce((s, v) => s + v, 0) / values.length;
    return { mean, sd: Math.sqrt(values.reduce((s,v) => s + (v-mean)**2,0)/values.length), min: Math.min(...values), max: Math.max(...values) };
  };
  const methods = {};
  for (const method of ['market','market_osint','ridge_market','ridge_osint','unchanged','always_up']) {
    methods[method] = {};
    for (const metric of ['mae','rmse','directionalAccuracy']) methods[method][metric] = stats(perSeed.map(r => r.metrics[method][metric]).filter(Number.isFinite));
  }
  return { completedSeeds: runs.length, uniqueMatchedSessions: common.size, perSeed, methods,
    excludedPairsBySeed: paired.map((r,i) => ({ seed: runs[i].options.seed, excluded: r.length-common.size })) };
}

async function runExperiment(options, progress = () => {}, checkpoint = () => {}, control = {}) {
  if (['ablation','sec_windows'].includes(options.mode)) return require('./featureAblation').runAblation(options, progress, checkpoint, control);
  // Read once: background imports cannot change the data between seeds.
  const snapshots = {};
  for(const symbol of options.symbols){
    const compute=async()=>{try{
      const history=await loadHistory(symbol,options.to?null:options.maxRows);let news=new Map(),sec=new Map(),osintError=null;
      try{news=await loadNewsMap(symbol);sec=await loadSecMap(symbol);}catch(error){osintError='OSINT unavailable: '+error.message;}
      return {history,news,sec,osintError};
    }catch(error){return {error:error.message};}};
    snapshots[symbol]=control.store?(await control.store.get('input',symbol,compute)).value:await compute();
    progress('Preparing frozen inputs: '+symbol);
  }
  const datasetHash = crypto.createHash('sha256').update(JSON.stringify(snapshots, (_, value) => value instanceof Map ? [...value] : value)).digest('hex');
  const experiment = { kind: 'seed_repeatability', backtestVersion: 'ridge_comparison_v4', options, seeds: [...SEEDS], datasetHash,
    runtime: { node: process.version, tensorflow: tf.version.tfjs, backend: tf.getBackend() },
    seedPolicy: 'Fixed seeds 11,29,47,71,101; fold offset 100000; seeded GlorotNormal kernels; zero biases; distinct deterministic dropout mask per training batch; no shuffling.',
    seedRuns: [], summary: null };
  for (const seed of SEEDS) {
    const run = await runBacktest({ ...options, seed }, message => progress(`Seed ${seed} (${experiment.seedRuns.length+1}/5): ${message}`), snapshots, {...control,onStock:value=>{experiment.progress={...value,completedSeeds:experiment.seedRuns.length};checkpoint(experiment);}});
    experiment.seedRuns.push(run); experiment.summary = repeatSummary(experiment.seedRuns); checkpoint(experiment);
  }
  return experiment;
}

const directory = path.join(__dirname, '..', 'backtest-runs');
let active = null;
function save(job) {
  fs.mkdirSync(directory, { recursive: true });
  const target = path.join(directory, `${job.id}.report`), temp = `${target}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(job)); fs.renameSync(temp, target);
}
function readJob(id) {
  if (!/^[a-f0-9-]{36}$/.test(id)) return null;
  const file = path.join(directory, `${id}.report`);
  if (!fs.existsSync(file)) return null;
  const job = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (job.status === 'running' && active?.id !== id) { job.status = 'interrupted'; job.message = 'Backend restarted during this run. Start a new run.'; }
  return job;
}
function listJobs() {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory).filter(f => f.endsWith('.report')).map(f => readJob(f.slice(0, -7))).filter(Boolean)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, 20).map(({ result, ...summary }) => summary);
}
function launchWorker(job){
  const {fork}=require('child_process');active=job;
  const child=fork(path.join(__dirname,'../scripts/backtestWorker.js'),[],{windowsHide:true,silent:true,env:process.env});
  child.stdout.resume();child.stderr.resume();let failed=false;
  const fail=error=>{if(failed)return;failed=true;const stored=readJob(job.id)||job;if(stored.status==='running'){stored.status='failed';stored.message=error.message;stored.finishedAt=new Date().toISOString();save(stored);}if(active?.id===job.id)active=null;};
  child.once('error',fail);child.once('exit',code=>{if(code!==0)fail(Error('Research worker stopped; completed checkpoints are retained. Resume this run.'));else if(readJob(job.id)?.status==='running')fail(Error('Research worker exited early; resume from saved checkpoints.'));if(active?.id===job.id)active=null;});
  child.send(job,error=>{if(error)fail(error);});
}
function resumeJob(id){
  if(active){const error=Error('Wait for the active research run to finish.');error.status=409;throw error;}
  const job=readJob(id);if(!job){const error=Error('Research run not found.');error.status=404;throw error;}
  if(!['interrupted','failed'].includes(job.status)){const error=Error('Only interrupted or failed runs can be resumed.');error.status=409;throw error;}
  const folder=path.join(directory,id+'.checkpoints');
  if(!fs.existsSync(path.join(folder,'manifest.json'))){const error=Error('This older run has no resumable checkpoints. Start a new run; its results remain saved.');error.status=400;throw error;}
  require('./researchCheckpoint').createStore(folder,job.options);
  job.status='running';job.message='Resuming frozen inputs and completed stock/seed checkpoints';job.resumedAt=new Date().toISOString();job.finishedAt=null;save(job);launchWorker(job);return job;
}
function startJob(input) {
  if (active) { const error = new Error('A backtest is already running. Wait for it to finish.'); error.status = 409; throw error; }
  const options = optionsFor(input);
  const job = { id: crypto.randomUUID(), status: 'running', startedAt: new Date().toISOString(), options, message: 'Starting historical test' };
  save(job); active = job;
  launchWorker(job);
  return job;
}
module.exports = { optionsFor, normalize, metrics, summarize, trainingBefore, coverage, fitPredict, runExperiment, repeatSummary, backtestStock, runBacktest, startJob, resumeJob, readJob, listJobs };
