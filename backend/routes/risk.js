const express =
  require("express");


const router =
  express.Router();


const {
  analyzeUnusualActivity,
  getRiskHistory
} =
  require(
    "../services/unusualActivityService"
  );


const workspace=require('../services/riskWorkspace');
router.post('/workspace/report',async(req,res,next)=>{try{res.json(await workspace.report(String(req.body.symbol||'').toUpperCase(),req.body.holdings||[]));}catch(e){next(e);}});
router.get('/workspace/alerts',async(req,res,next)=>{try{res.json(await workspace.alerts());}catch(e){next(e);}});
router.put('/workspace/config',async(req,res,next)=>{try{const config=await workspace.saveConfig(req.body);await workspace.checkAlerts();res.json(config);}catch(e){next(e);}});
router.post('/workspace/alerts/read',async(req,res,next)=>{try{res.json(await workspace.markRead());}catch(e){next(e);}});

// ==========================================================
// ANALYZE CURRENT ACTIVITY
//
// POST /api/risk/AAPL/analyze
// ==========================================================

router.post(
  "/:symbol/analyze",

  async (
    req,
    res,
    next
  ) => {

    try {

      const symbol =
        String(
          req.params.symbol ||
          ""
        )
          .trim()
          .toUpperCase();


      if (!symbol) {

        return res
          .status(400)
          .json({
            success: false,
            error:
              "Symbol is required."
          });

      }


      const result =
        await analyzeUnusualActivity(
          symbol
        );


      return res.json({
        success: true,
        result
      });

    }

    catch (error) {

      next(
        error
      );

    }

  }
);


// ==========================================================
// RISK HISTORY
//
// GET /api/risk/AAPL/history
// ==========================================================

router.get(
  "/:symbol/history",

  async (
    req,
    res,
    next
  ) => {

    try {

      const symbol =
        String(
          req.params.symbol ||
          ""
        )
          .trim()
          .toUpperCase();


      const limit =
        Number(
          req.query.limit ||
          50
        );


      const history =
        await getRiskHistory(
          symbol,
          limit
        );


      return res.json({

        success: true,

        symbol,

        count:
          history.length,

        history

      });

    }

    catch (error) {

      next(
        error
      );

    }

  }
);


module.exports =
  router;