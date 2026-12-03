const express =
  require("express");

const router =
  express.Router();

const {

  evaluatePendingPredictions,

  getPredictionHistory,

  getPredictionPerformance

} =
require(
  "../services/predictionEvaluationService"
);


router.post(
  "/evaluate",

  async (
    req,
    res,
    next
  ) => {

    try {

      const result =
        await evaluatePendingPredictions();


      res.json({

        success: true,

        ...result

      });

    }

    catch (error) {

      next(error);

    }

  }
);


router.get(
  "/:symbol/performance",

  async (
    req,
    res,
    next
  ) => {

    try {

      const symbol =
        req.params.symbol
          .trim()
          .toUpperCase();


      const variant =
        req.query.variant ===
        "market_osint"
          ?
          "market_osint"
          :
          "market";


      res.json({

        success: true,

        performance:
          await getPredictionPerformance(
            symbol,
            variant
          )

      });

    }

    catch (error) {

      next(error);

    }

  }
);


router.get(
  "/:symbol",

  async (
    req,
    res,
    next
  ) => {

    try {

      const symbol =
        req.params.symbol
          .trim()
          .toUpperCase();


      res.json({

        success: true,

        symbol,

        predictions:
          await getPredictionHistory(
            symbol
          )

      });

    }

    catch (error) {

      next(error);

    }

  }
);


router.get('/:symbol/reliability', async (req,res,next) => {
  const symbol=String(req.params.symbol).trim().toUpperCase();
  if(!/^[A-Z0-9.^-]{1,15}$/.test(symbol)) return res.status(400).json({error:'Invalid stock symbol.'});
  try { res.json({success:true,reliability:await require('../services/predictionReliability').getReliability(symbol)}); } catch(error) { next(error); }
});

module.exports =
  router;