const express =
  require("express");


const router =
  express.Router();


const {
  analyzePortfolio,
  simulatePortfolio
} =
  require(
    "../services/portfolioService"
  );


// ==========================================================
// ANALYZE PORTFOLIO
// POST /api/portfolio/analyze
// ==========================================================

router.post(
  "/analyze",

  async (
    req,
    res,
    next
  ) => {

    try {

      const holdings =
        req.body?.holdings;


      if (
        !Array.isArray(
          holdings
        )
      ) {

        return res
          .status(400)
          .json(
            {
              success:
                false,

              error:
                "holdings must be an array."
            }
          );

      }


      const result =
        await analyzePortfolio(
          holdings
        );


      return res.json(
        {
          success:
            true,

          result
        }
      );

    }

    catch (error) {

      next(
        error
      );

    }

  }
);


// ==========================================================
// SIMULATE TRADE
// POST /api/portfolio/simulate
// ==========================================================

router.post(
  "/simulate",

  async (
    req,
    res,
    next
  ) => {

    try {

      const holdings =
        req.body?.holdings;


      const trade =
        req.body?.trade;


      if (
        !Array.isArray(
          holdings
        )
      ) {

        return res
          .status(400)
          .json(
            {
              success:
                false,

              error:
                "holdings must be an array."
            }
          );

      }


      if (
        !trade ||
        typeof trade !==
        "object"
      ) {

        return res
          .status(400)
          .json(
            {
              success:
                false,

              error:
                "trade is required."
            }
          );

      }


      const result =
        await simulatePortfolio(
          holdings,
          trade
        );


      return res.json(
        {
          success:
            true,

          result
        }
      );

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