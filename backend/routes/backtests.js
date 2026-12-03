const router = require('express').Router();
const { startJob, resumeJob, readJob, listJobs } = require('../services/backtesting');
const { getModelBenchmark } = require('../services/modelBenchmark');
const svrTrial = require('../services/svrForwardTrial');
router.get('/svr-trial/export', (req,res,next) => { try { res.attachment('svr-forward-trial.json').json(svrTrial.export()); } catch(e) { next(e); } });
router.get('/svr-trial', (req,res,next) => { try { res.json(svrTrial.get(req.query.symbol)); } catch(e) { next(e); } });
router.post('/svr-trial/sync-all', (req,res,next) => {
 try {
  const sync=require('../services/svrMarketSync');
  if(sync.status().running||svrTrial.get().busy)return res.status(409).json({error:'Wait for the current sync or trial check to finish.'});
  sync.run().catch(()=>console.error('All-stock trial price sync stopped; saved progress retained.'));
  res.status(202).json(svrTrial.get(req.query.symbol));
 } catch(e){next(e);}
});
router.post('/svr-trial/check', (req,res,next) => {
  try {
    const current=svrTrial.get();
    if(current.busy) return res.status(409).json({error:'A trial check is already running. Wait for its status to refresh.'});
    if(!current.enabled) return res.status(400).json({error:'Start the trial before checking market data.'});
    // Reply immediately; Python fitting and database checks continue in the background.
    svrTrial.run().catch(error=>console.error('SVR trial check failed:',error.message));
    res.status(202).json(svrTrial.get());
  } catch(e) { next(e); }
});
router.post('/svr-trial/settings', (req,res,next) => {
  try {
    if(typeof req.body.enabled !== 'boolean') return res.status(400).json({error:'enabled must be true or false.'});
    const result=svrTrial.configure(req.body.enabled);
    if(req.body.enabled&&!svrTrial.weekly.get().startedAt)svrTrial.weekly.configure(true);
    res.json(result);
  } catch(e) { next(e); }
});
const weekly=svrTrial.weekly;
router.get('/svr-trial-weekly', (req,res,next)=>{try{res.json(weekly.get(req.query.symbol));}catch(e){next(e);}});
router.get('/svr-trial-weekly/export',(req,res,next)=>{try{res.attachment('svr-five-session-trial.json').json(weekly.export());}catch(e){next(e);}});
router.post('/svr-trial-weekly/settings',(req,res,next)=>{try{if(typeof req.body.enabled!=='boolean')return res.status(400).json({error:'enabled must be true or false'});res.json(weekly.configure(req.body.enabled));}catch(e){next(e);}});
router.post('/svr-trial-weekly/check',(req,res,next)=>{try{const state=weekly.get();if(state.busy)return res.status(409).json({error:'A five-session check is running.'});if(!state.enabled)return res.status(400).json({error:'Start the five-session trial first.'});weekly.run().catch(e=>console.warn(e.message));res.status(202).json(weekly.get());}catch(e){next(e);}});
router.post('/svr-trial-weekly/sync-all',(req,res,next)=>{try{const sync=require('../services/svrMarketSync');if(sync.status().running||svrTrial.get().busy||weekly.get().busy)return res.status(409).json({error:'Wait for the current sync or trial check.'});sync.run().catch(e=>console.warn(e.message));res.status(202).json(weekly.get(req.query.symbol));}catch(e){next(e);}});
router.get('/model-benchmark', (req, res, next) => {
  try { res.json(getModelBenchmark(req.query.symbol || 'AAPL', req.query.phase || 'development')); }
  catch (e) { next(e); }
});
router.get('/', (req, res, next) => { try { res.json({ runs: listJobs() }); } catch (e) { next(e); } });
router.post('/', (req, res, next) => { try { res.status(202).json(startJob(req.body)); } catch (e) { if (!e.status) e.status = 400; next(e); } });
router.get('/arima-benchmark/export', (req,res,next) => { try { res.attachment('arima-research-benchmark.json').json(require('../services/arimaBenchmark').exportReport()); } catch(e) { next(e); } });
router.get('/arima-benchmark', (req,res,next) => { try { res.json(require('../services/arimaBenchmark').getReport(req.query.symbol || 'AAPL')); } catch(e) { next(e); } });
router.post('/:id/resume',(req,res,next)=>{try{res.status(202).json(resumeJob(req.params.id));}catch(error){next(error);}});
router.get('/:id', (req, res, next) => { try { const job = readJob(req.params.id); if (!job) return res.status(404).json({ error: 'Backtest not found.' }); res.json(job); } catch (e) { next(e); } });
module.exports = router;
