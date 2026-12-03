// One stock/model per process: TensorFlow memory is released when the worker exits.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
require('dotenv').config({ path: path.join(ROOT, '.env') });

function validSymbol(symbol) {
  return typeof symbol === 'string' && /^[A-Z0-9^][A-Z0-9.^-]{0,19}$/.test(symbol) && !symbol.includes('..');
}

async function assess(symbol, variant, config) {
  if (!validSymbol(symbol)) return { eligible: false, reason: 'Unsupported ticker characters.' };
  if (config.mode === 'predict') {
    const dir = path.join(ROOT, 'models', `${symbol}-${variant}`);
    if (!['metadata.json', 'weights.json'].every(file => fs.existsSync(path.join(dir, file)))) {
      return { eligible: false, reason: 'No saved model. Run train-predict first.' };
    }
    return { eligible: true, note: 'Prediction will validate saved feature definitions and available history.' };
  }
  const m = require('../ml/trainModel');
  const history = await m.loadHistory(symbol, config.maxRows);
  if (history.length < 100) return { eligible: false, reason: `Only ${history.length} price rows; need at least 100.` };
  const includeOsint = variant === 'market_osint';
  const newsMap = includeOsint ? await m.loadNewsMap(symbol) : new Map();
  const secMap = includeOsint ? await m.loadSecMap(symbol) : new Map();
  const rows = m.buildFeatureRows(history, { includeOsint, newsMap, secMap }).filter(r => Number.isFinite(r.target));
  if (rows.length < 50) return { eligible: false, reason: `Only ${rows.length} usable labeled rows; need 50.` };
  const train = rows.slice(0, Math.floor(rows.length * 0.8));
  const newsDates = new Set(train.filter(r => r.newsDateUsed && Number(newsMap.get(r.newsDateUsed)?.articleCount) > 0).map(r => r.newsDateUsed));
  const detail = { historyRows: history.length, latestMarketDate: history.at(-1).date,
    trainingRows: train.length, testRows: rows.length - train.length, trainingNewsDays: newsDates.size };
  if (includeOsint) {
    const totalNewsDays = [...newsMap.values()].filter(r => Number(r.articleCount) > 0).length;
    if (totalNewsDays < config.minNewsDays) return { ...detail, eligible: false, reason: `Only ${totalNewsDays} populated news days; need ${config.minNewsDays}.` };
    if (newsDates.size < config.minNewsTrainDays) return { ...detail, eligible: false,
      reason: `Only ${newsDates.size} distinct news dates used in training; need ${config.minNewsTrainDays}. Backfill historical news first.` };
  }
  return { ...detail, eligible: true };
}

// Checkpoint acknowledgements prevent the worker from moving on before progress is saved.
function send(message) {
  if (!process.send) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => { process.off('message', onAck); reject(new Error('Parent did not acknowledge checkpoint.')); }, 30000);
    function onAck(reply) { if (reply?.type === 'ack') { clearTimeout(timeout); process.off('message', onAck); resolve(); } }
    process.on('message', onAck);
    process.send(message, error => { if (error) { clearTimeout(timeout); process.off('message', onAck); reject(error); } });
  });
}

async function execute(job, config, runDir) {
  if (!validSymbol(job.symbol) || !['market', 'market_osint'].includes(job.variant)) throw new Error('Invalid batch job.');
  process.env.MODEL_EPOCHS = String(config.epochs);
  process.env.MODEL_MAX_ROWS = String(config.maxRows);
  process.env.OSINT_MIN_NEWS_DAYS = String(config.minNewsDays);
  const eligibility = await assess(job.symbol, job.variant, job.trained ? { ...config, mode: 'predict' } : config);
  if (!eligibility.eligible) { await send({ type: 'result', status: 'skipped', eligibility }); return; }
  const { trainModel } = require('../ml/trainModel');
  const { predictNextDay } = require('../ml/predict');
  if (config.mode !== 'predict' && !job.trained) {
    const dir = path.join(ROOT, 'models', `${job.symbol}-${job.variant}`);
    const backup = path.join(runDir, 'backups', `${job.symbol}-${job.variant}`);
    fs.mkdirSync(backup, { recursive: true });
    const files = ['metadata.json', 'weights.json'];
    const existed = files.map(file => fs.existsSync(path.join(dir, file)));
    // Preserve a record of the files that existed when this attempt began.
    for (let i = 0; i < files.length; i++) if (existed[i]) fs.copyFileSync(path.join(dir, files[i]), path.join(backup, files[i]));
    let training;
    try { training = await trainModel(job.symbol, { includeOsint: job.variant === 'market_osint' }); }
    catch (error) {
      // Restore only this model's two files; never delete a model directory.
      for (let i = 0; i < files.length; i++) {
        const target = path.join(dir, files[i]);
        if (existed[i]) fs.copyFileSync(path.join(backup, files[i]), target);
        else if (fs.existsSync(target)) fs.unlinkSync(target);
      }
      throw error;
    }
    await send({ type: 'trained', training });
  }
  let prediction = null;
  if (config.mode !== 'train') prediction = await predictNextDay(job.symbol, job.variant);
  await send({ type: 'result', status: 'success', eligibility, prediction });
}

if (require.main === module) {
  // Ctrl+C is coordinated by the parent; finish the in-flight job first.
  process.on('SIGINT', () => {});
  process.once('message', async ({ job, config, runDir }) => {
    let failed = false;
    try { await execute(job, config, runDir); }
    catch (error) {
      failed = true;
      console.error(error.stack || error.message);
      try { await send({ type: 'result', status: 'failed', error: error.message }); } catch (_) { /* Parent may have stopped. */ }
    } finally {
      try { await require('../database/db').pool.end(); } catch (_) { /* Connection may already be closed. */ }
      process.exit(failed ? 1 : 0);
    }
  });
}
module.exports = { assess, validSymbol, execute };
