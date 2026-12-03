const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { createRequire } = require('module');
const { DatabaseSync } = require('node:sqlite');
const args = process.argv.slice(2);
const get = (name, fallback) => { const i = args.indexOf('--' + name); return i < 0 ? fallback : args[i + 1]; };
const backend = path.resolve(get('backend', path.join(__dirname, '..')));
createRequire(path.join(backend, 'package.json'))('dotenv').config({ path: path.join(backend, '.env'), quiet: true });
const folder = path.resolve(get('out', path.join(backend, 'sp500-ablation')));
const from = get('from', '2025-10-15'), to = get('to', '2026-09-30');
const python = path.resolve(get('python', path.join(backend, '.finbert-test-venv/Scripts/python.exe')));
const progressFile = path.join(folder, 'progress.json'), lockFile = path.join(folder, 'run.lock');
let stopped = false, child = null, ownsLock = false;
process.on('SIGINT', () => { stopped = true; if (child) child.kill(); console.log('Stopping; rerun the same command to resume.'); });
function save(job) { job.updatedAt = new Date().toISOString(); fs.writeFileSync(progressFile + '.tmp', JSON.stringify(job, null, 2)); fs.renameSync(progressFile + '.tmp', progressFile); }
function run(command, commandArgs) {
  return new Promise((resolve, reject) => {
    let tail = ''; child = spawn(command, commandArgs, { cwd: backend, windowsHide: true, env: { ...process.env, NODE_PATH: path.join(backend, 'node_modules') }, stdio: ['ignore', 'pipe', 'pipe'] });
    for (const [stream, output] of [[child.stdout, process.stdout], [child.stderr, process.stderr]]) stream.on('data', chunk => { output.write(chunk); tail = (tail + chunk.toString()).slice(-8000); });
    child.on('error', reject); child.on('close', code => { child = null; if (code === 0) resolve(); else { const e = new Error('Stage failed; inspect console output.'); e.tail = tail; reject(e); } });
  });
}
function summarize(job) {
  const lines = ['symbol,status,version,mae,rmse,direction_accuracy,zero_return_mae,zero_return_rmse'];
  for (const stock of job.stocks) {
    if (stock.status !== 'completed') { lines.push(`${stock.symbol},${stock.status},,,,,,`); continue; }
    const r = JSON.parse(fs.readFileSync(stock.results, 'utf8'));
    for (const [name, model] of Object.entries(r.versions)) lines.push([stock.symbol,stock.status,name,model.metrics.mae,model.metrics.rmse,model.metrics.directionalAccuracy,r.zeroReturn.mae,r.zeroReturn.rmse].join(','));
  }
  fs.writeFileSync(path.join(folder, 'summary.csv'), lines.join('\n') + '\n');
}
async function main() {
  if (![from,to].every(s => /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(s).toISOString().slice(0,10) === s) || from > to) throw new Error('Invalid date range');
  for (const file of [python, path.join(backend,'scripts/fetchSecHistory.js'), path.join(backend,'scripts/scoreFinnhubFinbert.py')]) if (!fs.existsSync(file)) throw new Error('Required file missing: ' + file);
  fs.mkdirSync(folder, { recursive: true });
  try { fs.writeFileSync(lockFile, String(process.pid), { flag: 'wx' }); ownsLock = true; } catch { throw new Error('Run already locked. After an abnormal exit, verify no runner remains before removing ' + lockFile); }
  let job;
  if (fs.existsSync(progressFile)) {
    job = JSON.parse(fs.readFileSync(progressFile,'utf8'));
    if (job.version !== 1 || job.from !== from || job.to !== to) throw new Error('Dates differ from existing job; use a new output folder.');
  } else {
    const source = new DatabaseSync(path.resolve(backend,process.env.SQLITE_PATH || 'storage/stock-intelligence.sqlite'), { readOnly: true });
    try {
      const symbols = get('symbols', null);
      const stocks = symbols ? symbols.split(',').map(symbol => ({symbol:symbol.trim().toUpperCase()})) : source.prepare('SELECT symbol FROM sp500_members ORDER BY symbol').all();
      if (!stocks.length || stocks.some(s => !/^[A-Z0-9.-]{1,15}$/.test(s.symbol)) || new Set(stocks.map(s=>s.symbol)).size !== stocks.length) throw new Error('Invalid or empty universe; import the S&P 500 list first.');
      const snapshot = path.join(folder,'market-snapshot.sqlite');
      if (fs.existsSync(snapshot)) throw new Error('Snapshot already exists without progress; use a new output folder.');
      source.prepare('VACUUM INTO ?').run(snapshot);
      job = {version:1,from,to,snapshot,startedAt:new Date().toISOString(),stocks:stocks.map(s=>({...s,status:'pending'}))}; save(job);
    } finally { source.close(); }
  }
  process.env.SQLITE_PATH = job.snapshot;
  const data = path.join(folder,'data'), scored = path.join(folder,'scored');
  fs.mkdirSync(data,{recursive:true}); fs.mkdirSync(scored,{recursive:true});
  console.log('Stocks in saved universe: ' + job.stocks.length);
  for (const stock of job.stocks) {
    if (stopped) break;
    if (stock.status === 'completed' || (['failed','insufficient_coverage'].includes(stock.status) && !args.includes('--retry-failed'))) continue;
    stock.status='running'; delete stock.error; save(job);
    const raw = path.join(data,`${stock.symbol}_${from}_${to}.json`), sec = path.join(data,stock.symbol+'-sec.report'), news = path.join(scored,stock.symbol+'-finbert.json');
    try {
      if (!args.includes('--offline')) {
        stock.stage='news'; save(job);
        if (!fs.existsSync(raw)) await run(process.execPath,[path.join(__dirname,'downloadFinnhubHistory.js'),'--backend',backend,'--symbol',stock.symbol,'--from',from,'--to',to,'--out',data]);
        stock.stage='sec'; save(job);
        if (!fs.existsSync(sec)) await run(process.execPath,[path.join(backend,'scripts/fetchSecHistory.js'),'--backend',backend,'--symbol',stock.symbol,'--from',from,'--to',to,'--out',sec]);
        stock.stage='sentiment'; save(job);
        if (!fs.existsSync(news)) await run(python,[path.join(backend,'scripts/scoreFinnhubFinbert.py'),'--input',raw,'--out',scored]);
      }
      if (!fs.existsSync(news) || !fs.existsSync(sec)) throw new Error('Scored news or SEC snapshot missing.');
      const snapshot = JSON.parse(fs.readFileSync(news,'utf8'));
      if (!snapshot.dailyFeatures?.length) { const e = new Error('No daily news features'); e.coverage = true; throw e; }
      stock.stage='comparison'; stock.attempt=(stock.attempt||0)+1; save(job);
      const resultFolder=path.join(folder,'runs',stock.symbol+'-'+stock.attempt);
      await run(process.execPath,[path.join(__dirname,'compareFinbertAblation.js'),'--backend',backend,'--news',news,'--sec',sec,'--out',resultFolder]);
      stock.results=path.join(resultFolder,'results.json'); stock.status='completed';
      // Remove only the disposable database created in this attempt; retain models, results and the shared source snapshot.
      if (!args.includes('--keep-databases')) for (const suffix of ['','-wal','-shm']) { const file=path.join(resultFolder,'research.sqlite'+suffix); if (fs.existsSync(file)) fs.unlinkSync(file); }
    } catch (e) {
      stock.status=stopped?'pending':(e.coverage || /usable news-covered sessions/.test(e.tail||'')?'insufficient_coverage':'failed');
      stock.error=e.message;
      if (/HTTP (429|401|403)/.test(e.tail||'')) { stopped=true; stock.error='Provider rate limit or access restriction; resume after resolving it with --retry-failed.'; }
    }
    save(job); summarize(job);
    console.log(`${stock.symbol}: ${stock.status}; completed ${job.stocks.filter(s=>s.status==='completed').length}/${job.stocks.length}`);
  }
  summarize(job); console.log('Progress: '+progressFile); console.log('Comparison table: '+path.join(folder,'summary.csv'));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>{if(ownsLock)fs.unlinkSync(lockFile);});
