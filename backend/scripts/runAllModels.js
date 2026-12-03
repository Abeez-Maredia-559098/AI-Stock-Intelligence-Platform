const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { fork } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
require('dotenv').config({ path: path.join(ROOT, '.env') });
const { assess, validSymbol } = require('./batchModelWorker');

function options(argv) {
  const result = {};
  for (let i = 0; i < argv.length; i++) {
    const match = /^--([a-z-]+)(?:=(.*))?$/.exec(argv[i]);
    if (!match) throw new Error(`Invalid argument: ${argv[i]}`);
    const key = match[1];
    if (!['mode', 'variant', 'symbols', 'limit', 'epochs', 'max-rows', 'min-news-train-days', 'resume', 'dry-run', 'help'].includes(key)) throw new Error(`Unknown option --${key}`);
    if (['dry-run', 'help'].includes(key)) result[key] = true;
    else {
      const value = match[2] ?? argv[++i];
      if (!value || value.startsWith('--')) throw new Error(`Missing value for --${key}`);
      result[key] = value;
    }
  }
  return result;
}
function integer(value, fallback, min, max, name) {
  const n = Number(value ?? fallback);
  if (!Number.isInteger(n) || n < min || n > max) throw new Error(`${name} must be an integer from ${min} to ${max}.`);
  return n;
}
function configFrom(args) {
  const mode = args.mode || 'train-predict', variant = args.variant || 'market';
  if (!['train-predict', 'train', 'predict'].includes(mode)) throw new Error('Mode must be train-predict, train, or predict.');
  if (!['market', 'market_osint', 'both'].includes(variant)) throw new Error('Variant must be market, market_osint, or both.');
  return { mode, variants: variant === 'both' ? ['market', 'market_osint'] : [variant],
    epochs: integer(args.epochs, process.env.MODEL_EPOCHS || 30, 1, 500, 'epochs'),
    maxRows: integer(args['max-rows'], process.env.MODEL_MAX_ROWS || 2500, 250, 10000, 'max-rows'),
    minNewsDays: integer(undefined, process.env.OSINT_MIN_NEWS_DAYS || 10, 1, 10000, 'OSINT_MIN_NEWS_DAYS'),
    minNewsTrainDays: integer(args['min-news-train-days'], 10, 1, 10000, 'min-news-train-days') };
}
function save(file, value) {
  const temp = file + '.tmp';
  fs.writeFileSync(temp, JSON.stringify(value, null, 2));
  fs.renameSync(temp, file);
}
function acquireLock(file) {
  if (fs.existsSync(file)) {
    const old = JSON.parse(fs.readFileSync(file, 'utf8'));
    let running = true;
    try { process.kill(old.pid, 0); } catch (e) { if (e.code === 'ESRCH') running = false; else throw new Error('Cannot verify batch lock owner. Check that no batch is running.'); }
    if (running) throw new Error(`Another batch may be running (PID ${old.pid}). Stop it before starting this batch.`);
    fs.unlinkSync(file);
  }
  fs.writeFileSync(file, JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }), { flag: 'wx' });
}
async function runWorker(job, config, runDir, checkpoint) {
  return new Promise((resolve, reject) => {
    const log = fs.openSync(path.join(runDir, `${job.symbol}-${job.variant}.log`), 'a');
    let child;
    try { child = fork(path.join(__dirname, 'batchModelWorker.js'), [], { cwd: ROOT, stdio: ['ignore', log, log, 'ipc'] }); }
    catch (error) { fs.closeSync(log); job.status = 'failed'; job.error = error.message; checkpoint(); resolve(); return; }
    fs.closeSync(log);
    child.on('message', message => {
      try {
        if (message.type === 'trained') { job.trained = true; job.training = message.training; }
        if (message.type === 'result') Object.assign(job, { status: message.status, eligibility: message.eligibility, prediction: message.prediction, error: message.error });
        checkpoint();
        if (child.connected) child.send({ type: 'ack' });
      } catch (error) { job.status = 'failed'; job.error = `Checkpoint failed: ${error.message}`; child.kill('SIGKILL'); }
    });
    child.on('error', error => { job.status = 'failed'; job.error = error.message; });
    child.on('close', (code, signal) => {
      if (!['success', 'skipped', 'failed'].includes(job.status)) { job.status = 'failed'; job.error = `Worker stopped (exit ${code}, signal ${signal || 'none'}).`; }
      job.finishedAt = new Date().toISOString();
      try { checkpoint(); resolve(); } catch (error) { reject(error); }
    });
    child.send({ job, config, runDir }, error => {
      if (error) { job.status = 'failed'; job.error = error.message; }
    });
  });
}
async function main() {
  const args = options(process.argv.slice(2));
  if (args.help) {
    console.log('node scripts/runAllModels.js [--dry-run] [--variant market|market_osint|both] [--mode train-predict|train|predict] [--symbols AAPL,MSFT] [--limit 3] [--epochs 30] [--max-rows 2500] [--min-news-train-days 10]\nResume: node scripts/runAllModels.js --resume "batch-runs/RUN-ID/progress.json"');
    return;
  }
  const base = path.join(ROOT, 'batch-runs');
  let state, file;
  const { pool } = require('../database/db');
  try {
    await pool.query('SELECT 1');
    if (args.resume) {
      if (Object.keys(args).some(k => k !== 'resume')) throw new Error('--resume must be used alone; it reuses the saved run settings.');
      file = path.resolve(ROOT, args.resume);
      state = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (state.version !== 1 || !Array.isArray(state.jobs) || !state.config) throw new Error('Invalid batch progress file.');
      const c = state.config;
      state.config = configFrom({mode:c.mode,variant:c.variants?.length===2?'both':c.variants?.[0],epochs:c.epochs,'max-rows':c.maxRows,'min-news-train-days':c.minNewsTrainDays});
      state.config.minNewsDays = integer(c.minNewsDays, 10, 1, 10000, 'minNewsDays');
      if (state.jobs.some(j => !validSymbol(j.symbol) || !state.config.variants.includes(j.variant))) throw new Error('Invalid jobs in progress file.');
    } else {
      const config = configFrom(args);
      let symbols;
      if (args.symbols) {
        symbols = [...new Set(args.symbols.split(',').map(s=>s.trim().toUpperCase()))];
        if (symbols.some(s => !validSymbol(s))) throw new Error('Invalid symbol list.');
      } else {
        const [rows] = await pool.query('SELECT DISTINCT symbol FROM stock_prices ORDER BY symbol ASC');
        symbols = rows.map(r => String(r.symbol).trim().toUpperCase()).filter(validSymbol);
        symbols = [...new Set(symbols)];
      }
      if (args.limit) symbols = symbols.slice(0, integer(args.limit, 3, 1, 100000, 'limit'));
      if (!symbols.length) throw new Error('No stock symbols found. Import historical prices first.');
      state = { version:1, createdAt:new Date().toISOString(), config, jobs:symbols.flatMap(symbol=>config.variants.map(variant=>({symbol,variant,status:'pending',trained:false}))) };
      if (args['dry-run']) {
        let eligible=0;
        for (const job of state.jobs) {
          try { const result=await assess(job.symbol,job.variant,config); eligible+=Number(result.eligible); console.log(JSON.stringify({...job,...result})); }
          catch(error) { console.log(JSON.stringify({...job,eligible:false,error:error.message})); process.exitCode=1; }
        }
        console.log(`Eligible: ${eligible}/${state.jobs.length}. Dry run: no models, predictions, or batch files changed.`);
        return;
      }
      const id = new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomBytes(3).toString('hex');
      file = path.join(base, id, 'progress.json');
    }
  } finally { await pool.end(); }
  fs.mkdirSync(base, {recursive:true});
  const lock=path.join(base,'active.lock');
  acquireLock(lock);
  let stop=false;
  const requestStop=()=>{stop=true;console.log('\nStop requested. Finishing the current stock/model, then saving progress.');};
  process.on('SIGINT',requestStop); process.on('SIGTERM',requestStop);
  try {
    const runDir=path.dirname(file);fs.mkdirSync(runDir,{recursive:true});
    const checkpoint=()=>{state.updatedAt=new Date().toISOString();save(file,state);};
    checkpoint(); console.log(`Progress: ${file}\nJobs: ${state.jobs.length}. Processing sequentially.`);
    for (let i=0;i<state.jobs.length;i++) {
      if(stop)break;
      const job=state.jobs[i];if(['success','skipped'].includes(job.status))continue;
      job.status='running';job.error=null;job.startedAt=new Date().toISOString();checkpoint();
      console.log(`[${i+1}/${state.jobs.length}] ${job.symbol} ${job.variant}`);
      await runWorker(job,state.config,runDir,checkpoint);
      console.log(`  ${job.status}: ${job.error||job.eligibility?.reason||'completed'}`);
    }
    state.summary=state.jobs.reduce((s,j)=>{s[j.status]=(s[j.status]||0)+1;return s;},{});
    state.stopped=stop;checkpoint();console.log(JSON.stringify(state.summary,null,2));
    console.log(`Full results and per-stock logs: ${runDir}\nResume interrupted/failed jobs: node scripts/runAllModels.js --resume "${file}"`);
    if(stop)process.exitCode=130;else if(state.summary.failed)process.exitCode=1;
  } finally { process.off('SIGINT',requestStop);process.off('SIGTERM',requestStop);fs.unlinkSync(lock); }
}
if(require.main===module)main().catch(error=>{console.error(`Batch stopped: ${error.message}`);process.exitCode=1;});
module.exports={options,configFrom,integer,save,runWorker};
