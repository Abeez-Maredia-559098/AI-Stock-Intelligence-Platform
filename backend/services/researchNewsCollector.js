const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const backend = path.resolve(__dirname, '..');
const folder = path.join(backend, 'storage', 'news-research');
let active = false;
function enabled() { return process.env.ENABLE_RESEARCH_NEWS !== 'false'; }
function status() {
  let report = null;
  try { report = JSON.parse(fs.readFileSync(path.join(folder, 'status.json'), 'utf8')); } catch {}
  return { enabled: enabled(), running: active, intervalHours: 24, symbols: process.env.RESEARCH_NEWS_SYMBOLS || 'AAPL,MSFT,ACGL', folder, report };
}
async function collect(force = false) {
  if (active || !enabled() || require('./newsJobControl').blocked('live') || require('./modelBHistory').status().running) return;
  const report = status().report;
  const retryMs = report?.status === 'ok' ? 24 * 3600000 : 3600000;
  const symbols = process.env.RESEARCH_NEWS_SYMBOLS || 'AAPL,MSFT,ACGL';
  const unchangedSymbols = !report?.symbols || Array.isArray(report?.symbols) && report.symbols.join(',') === symbols.split(',').map(s => s.trim().toUpperCase()).join(',');
  if (!force && unchangedSymbols && report?.completedAt && Date.now() - Date.parse(report.completedAt) < retryMs) return;
  const python = process.env.RESEARCH_NEWS_PYTHON || path.join(backend, '.finbert-test-venv', 'Scripts', 'python.exe');
  const finviz = process.env.RESEARCH_FINVIZ_PYTHON || path.join(backend, '.finviz-test-venv', 'Scripts', 'python.exe');
  fs.mkdirSync(folder, { recursive: true });
  const lock = path.join(folder, 'collector.lock');
  try {
    try { fs.writeFileSync(lock, String(process.pid), { flag: 'wx' }); }
    catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const pid = Number(fs.readFileSync(lock, 'utf8'));
      if (!Number.isInteger(pid) || pid <= 0) { console.warn('Research news lock is invalid; inspect collector.lock before removing it.'); return; }
      try { process.kill(pid, 0); return; }
      catch (probe) { if (probe.code !== 'ESRCH') return; }
      fs.unlinkSync(lock);
      fs.writeFileSync(lock, String(process.pid), { flag: 'wx' });
    }
  } catch { console.warn('Research news collector could not acquire its lock.'); return; }
  active = true;
  let lockOwner = String(process.pid);
  const release = () => {
    active = false;
    try { if (fs.readFileSync(lock, 'utf8') === lockOwner) fs.unlinkSync(lock); } catch {}
  };
  if (!fs.existsSync(python)) {
    fs.writeFileSync(path.join(folder, 'status.json'), JSON.stringify({ completedAt: new Date().toISOString(), status: 'partial', scoringError: 'FinBERT Python environment missing.', researchOnly: true }));
    release(); return;
  }
  await new Promise(resolve => {
    const child = spawn(python, [path.join(backend, 'scripts', 'collectResearchNews.py'), '--out', folder, '--symbols', process.env.RESEARCH_NEWS_SYMBOLS || 'AAPL,MSFT,ACGL', '--finviz-python', finviz], { cwd: backend, env: process.env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    if (child.pid) { lockOwner = String(child.pid); fs.writeFileSync(lock, lockOwner); }
    const log = fs.createWriteStream(path.join(folder, 'collector.log'), { flags: 'a' });
    log.on('error', () => {});
    child.stdout.pipe(log, { end: false });
    // Provider failures are sanitized by Python; do not log raw stderr containing secrets.
    child.stderr.on('data', () => {});
    const timeout = setTimeout(() => child.kill(), 30 * 60000);
    child.on('error', () => console.warn('Research news Python process failed to launch.'));
    child.on('close', code => {
      clearTimeout(timeout); log.end(); release();
      if (code !== 0) {
        fs.writeFileSync(path.join(folder, 'status.json'), JSON.stringify({ completedAt: new Date().toISOString(), status: 'partial', scoringError: 'Collector stopped before completion. Stored articles are preserved.', researchOnly: true }));
      }
      resolve();
    });
  });
}
function start() {
  if (!enabled()) return;
  const tick = () => collect().catch(() => console.warn('Research news collection failed; backend remains available.'));
  setTimeout(tick, 1500).unref();
  setInterval(tick, 15 * 60000).unref();
  console.log('Research news collection enabled: startup and every 24 hours; failed checks retry after one hour.');
}
module.exports = { start, collect, status };
