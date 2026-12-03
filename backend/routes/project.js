const router=require('express').Router(),insights=require('../services/projectInsights'),backups=require('../services/databaseBackups');
router.get('/research-readiness',(req,res,next)=>{try{res.json(require('../services/researchReadiness').status(req.query.symbol));}catch(e){next(e);}});
router.post('/research-readiness',async(req,res,next)=>{try{const service=require('../services/researchReadiness');if(req.body.action==='refresh')return res.status(202).json(service.refresh());if(req.body.action==='acknowledge')return res.json(service.acknowledge());if(req.body.action==='backfill')return res.status(202).json(service.backfill(req.body));res.status(400).json({error:'Choose refresh, acknowledge or backfill.'});}catch(e){next(e);}});
router.get('/news-count-experiment',(req,res,next)=>{try{res.json(require('../services/newsCountExperiment').status(req.query.symbol));}catch(e){next(e);}});
router.post('/news-count-experiment',async(req,res,next)=>{try{const batch=require('../services/newsCountExperiment');if(req.body.action==='pause')return res.json(batch.pause());if(req.body.action!=='run')return res.status(400).json({error:'Choose run or pause.'});res.status(202).json(await batch.launch({periodIds:req.body.periodIds}));}catch(e){next(e);}});
router.get('/data-coverage',async(req,res,next)=>{try{res.json(await require('../services/dataCoverage').report());}catch(e){next(e);}});
router.get('/performance-overview',async(req,res,next)=>{try{res.json(await require('../services/performanceOverview').report());}catch(e){next(e);}});
router.get('/news-jobs',(req,res)=>res.json(require('../services/newsJobControl').status()));
router.post('/news-jobs',async(req,res,next)=>{try{res.json(await require('../services/newsJobControl').action(req.body));}catch(e){next(e);}});
router.post('/news-aliases',async(req,res,next)=>{try{res.json(await require('../services/newsAliases').save(req.body));}catch(e){next(e);}});
router.get('/model-b/diagnostics',async(req,res,next)=>{try{res.json(await require('../services/modelBDiagnostics').report(req.query.refresh==='true'));}catch(error){next(error);}});
router.post('/model-b/retry',async(req,res,next)=>{try{res.status(202).json(await require('../services/modelBDiagnostics').retry(req.body));}catch(error){next(error);}});
router.get('/price-integrity',async(req,res,next)=>{try{res.json(await require('../services/priceIntegrity').report());}catch(error){next(error);}});
router.get('/review/evidence',async(req,res,next)=>{try{res.json(await require('../services/reviewEvidence').snapshot());}catch(error){next(error);}});
router.get('/review/presentation',(req,res)=>res.download(require('path').join(__dirname,'../review/Project-review.pptx'),'Stock-intelligence-review.pptx'));
router.get('/coverage/:symbol',async(req,res,next)=>{try{res.json(await insights.coverage(req.params.symbol));}catch(error){next(error);}});
router.get('/results',async(req,res,next)=>{try{res.json(await insights.results(req.query));}catch(error){if(!error.status)error.status=400;next(error);}});
router.get('/results/export',async(req,res,next)=>{try{res.attachment('matched-forecast-results.json').json(await insights.results(req.query));}catch(error){next(error);}});
router.get('/backups',(req,res)=>res.json(backups.status()));
router.post('/backups',(req,res)=>{backups.run().catch(error=>console.warn(error.message));res.status(202).json(backups.status());});
router.post('/workflow/retry',async(req,res,next)=>{try{require('../services/allStockWorkflow').retryFailed();res.status(202).json(await require('../services/allStockWorkflow').status());}catch(error){next(error);}});
router.get('/demo/guide',(req,res)=>res.download(require('path').join(__dirname,'../PROFESSOR_DEMO.md'),'Stock-intelligence-demo.md'));
router.get('/demo/:symbol',async(req,res,next)=>{
 try{
  const symbol=req.params.symbol;
  const [coverage,daily,weekly,workflow]=await Promise.all([insights.coverage(symbol),insights.results({symbol,horizonDays:1,cohort:'all'}),insights.results({symbol,horizonDays:5,cohort:'all'}),require('../services/allStockWorkflow').status()]);
  res.attachment('project-demo-'+coverage.symbol+'.json').json({exportedAt:new Date().toISOString(),coverage,results:{daily,weekly},workflow,backup:backups.status(),methodology:'Yahoo completed closes; fixed-seed neural models; Finnhub headlines scored with pinned FinBERT; strictly prior-date news/SEC; immutable forecasts; matched zero-return comparisons. Historical OSINT availability is unverified; forward results are separate from historical benchmarks.'});
 }catch(error){next(error);}
});
module.exports=router;
