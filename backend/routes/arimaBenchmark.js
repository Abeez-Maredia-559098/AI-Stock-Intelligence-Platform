const express=require('express');
const report=require('../research/arima-benchmark.json');
const router=express.Router();
router.get('/',(req,res)=>{
  const symbol=String(req.query.symbol||'').trim().toUpperCase();
  if(symbol && !/^[A-Z0-9.-]{1,15}$/.test(symbol))return res.status(400).json({error:'Invalid stock symbol.'});
  const {stocks,...summary}=report;
  res.json({...summary,stock:stocks.find(s=>s.symbol===symbol)||null});
});
module.exports=router;
