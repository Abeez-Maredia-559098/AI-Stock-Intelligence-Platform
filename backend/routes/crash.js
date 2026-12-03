const report = require('../services/crashResearchReport');
const cases = require('../services/crashCases');
const express = require('express');
const router = express.Router();
const service = require('../services/crashMonitor');
const replay = require('../services/crashReplay');
router.get('/', (req, res, next) => {try {res.json({success: true, ...service.status()});} catch (e) {next(e);}});
router.get('/cases', (req, res, next) => {
  try { const study = cases.getStudy(); res.json(req.query.date !== undefined ? cases.detail(study, req.query.date) : cases.overview(study)); }
  catch (e) { if (e.status === 400) return res.status(400).json({error: e.message}); next(e); }
});
router.get('/report', (req, res, next) => {
  try {
    const format = req.query.format || 'html';
    if (!['html','json'].includes(format)) return res.status(400).json({error: 'Format must be html or json'});
    const snapshot = report.collectReport(req.query.date);
    res.set('Cache-Control', 'no-store');
    res.attachment('sp500-research-' + snapshot.indexAsOf + '.' + format);
    if (format === 'json') res.type('application/json').send(JSON.stringify(snapshot, null, 2));
    else res.type('text/html').send(report.renderHtml(snapshot));
  } catch (e) { if (e.status === 400) return res.status(400).json({error: e.message}); next(e); }
});
router.get('/replay', (req, res, next) => {
  try {res.json({success: true, ...replay.getReplay(req.query.peak, req.query.view || 'trough')});}
  catch (e) {if (e.status === 400) return res.status(400).json({error: e.message}); next(e);}
});
router.post('/sync', async (req, res, next) => {try {res.json(await service.sync());} catch (e) {next(e);}});
module.exports = router;
