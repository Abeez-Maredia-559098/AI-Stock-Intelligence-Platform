const express =
  require("express");

const {
  pool
} = require("../database/db");

const {
  syncNews
} = require("../services/newsFeatures");

const {
  syncSecFilings
} = require("../services/secOsint");

const {
  syncMacroSnapshot,
  getLatestMacroSnapshot
} = require("../services/fredMacro");


const router =
  express.Router();
router.get('/sec-collection/status',(req,res,next)=>{try{res.json(require('../services/secCollection').status());}catch(e){next(e);}});
router.post('/sec-collection/run',(req,res,next)=>{try{res.status(202).json(require('../services/secCollection').launch(req.body?.mode||'resume'));}catch(e){next(e);}});
router.post('/sec-collection/pause',(req,res,next)=>{try{res.json(require('../services/secCollection').pause());}catch(e){next(e);}});


// ==================================================
// Macro must come BEFORE /:symbol routes
// ==================================================


// --------------------------------------------------
// POST /api/osint/macro/sync
// --------------------------------------------------

router.post(
  "/macro/sync",

  async (
    req,
    res,
    next
  ) => {

    try {

      const result =
        await syncMacroSnapshot();


      res.json({

        success: true,

        macro:
          result

      });

    }

    catch (error) {

      next(error);

    }

  }
);


// --------------------------------------------------
// GET /api/osint/macro/latest
// --------------------------------------------------

router.get(
  "/macro/latest",

  async (
    req,
    res,
    next
  ) => {

    try {

      res.json({

        success: true,

        macro:
          await getLatestMacroSnapshot()

      });

    }

    catch (error) {

      next(error);

    }

  }
);


// --------------------------------------------------
// POST /api/osint/AAPL/news/sync
// --------------------------------------------------

router.post(
  "/:symbol/news/sync",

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

        result:
          await syncNews(
            symbol
          )

      });

    }

    catch (error) {

      next(error);

    }

  }
);


// --------------------------------------------------
// POST /api/osint/AAPL/sec/sync
// --------------------------------------------------

router.post(
  "/:symbol/sec/sync",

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

        result:
          await syncSecFilings(
            symbol
          )

      });

    }

    catch (error) {

      next(error);

    }

  }
);


// --------------------------------------------------
// POST /api/osint/AAPL/sync-all
// --------------------------------------------------

router.post(
  "/:symbol/sync-all",

  async (
    req,
    res
  ) => {

    const symbol =
      req.params.symbol
        .trim()
        .toUpperCase();


    const [

      news,

      sec,

      macro

    ] =
      await Promise.allSettled([

        syncNews(
          symbol
        ),

        syncSecFilings(
          symbol
        ),

        syncMacroSnapshot()

      ]);


    res.json({

      success: true,

      symbol,

      news:
        news.status ===
        "fulfilled"
          ?
          news.value
          :
          {
            error:
              news.reason
                ?.message
          },

      sec:
        sec.status ===
        "fulfilled"
          ?
          sec.value
          :
          {
            error:
              sec.reason
                ?.message
          },

      macro:
        macro.status ===
        "fulfilled"
          ?
          macro.value
          :
          {
            error:
              macro.reason
                ?.message
          }

    });

  }
);


// --------------------------------------------------
// GET /api/osint/AAPL/summary
// --------------------------------------------------

router.get(
  "/:symbol/summary",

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


      const [
        newsRows
      ] =
        await pool.execute(
          `
          SELECT
            *

          FROM news_daily

          WHERE symbol = ?

          ORDER BY date DESC

          LIMIT 30
          `,
          [
            symbol
          ]
        );


      const [
        secRows
      ] =
        await pool.execute(
          `
          SELECT
            *

          FROM sec_daily

          WHERE symbol = ?

          ORDER BY date DESC

          LIMIT 30
          `,
          [
            symbol
          ]
        );


      res.json({

        success: true,

        symbol,

        news:
          newsRows,

        sec:
          secRows,

        macro:
          await getLatestMacroSnapshot()

      });

    }

    catch (error) {

      next(error);

    }

  }
);


module.exports =
  router;
