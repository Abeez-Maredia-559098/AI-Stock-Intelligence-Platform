const express =
  require("express");

const router =
  express.Router();

const {
  pool
} = require("../database/db");

const {

  fetchAndSaveLiveQuote,

  getLatestStoredQuote,

  syncDailyMarketData

} =
require(
  "../services/yahooFinance"
);


// --------------------------------------------------
// All stocks
// --------------------------------------------------

router.get('/',async(req,res,next)=>{try{res.json(await require('../services/sp500').listStocks());}catch(e){next(e);}});
router.post('/universe/import',async(req,res,next)=>{try{res.json(await require('../services/sp500').importUniverse());}catch(e){next(e);}});

// --------------------------------------------------
// History
// --------------------------------------------------

router.get(
  "/:symbol/history",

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


      const periods = {

        "1W": 5,

        "1M": 22,

        "3M": 66,

        "6M": 126,

        "1Y": 252,

        "5Y": 1260

      };


      const limit =
        periods[
          req.query.period
        ] ||
        252;


      const [rows] =
        await pool.execute(
          `
          SELECT
            date,
            open,
            high,
            low,
            close,
            volume,
            source

          FROM stock_prices

          WHERE symbol = ?

          ORDER BY date DESC

          LIMIT ${Number(limit)}
          `,
          [
            symbol
          ]
        );


      rows.reverse();


      res.json(
        rows
      );

    }

    catch (error) {

      next(error);

    }

  }
);


// --------------------------------------------------
// Stored quote
// --------------------------------------------------

router.get(
  "/:symbol/live/stored",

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

        quote:
          await getLatestStoredQuote(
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
// Fetch live quote
// --------------------------------------------------

router.get(
  "/:symbol/live",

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

        quote:
          await fetchAndSaveLiveQuote(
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
// Sync recent OHLCV
// --------------------------------------------------

router.post(
  "/:symbol/sync",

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


      const outputsize =
        Number(
          req.body
            ?.outputsize ||
          process.env
            .MARKET_SYNC_OUTPUTSIZE ||
          30
        );


      const result =
        await syncDailyMarketData(
          symbol,
          outputsize
        );


      res.json({

        success: true,

        message:
          `${symbol} market data synchronized.`,

        result

      });

    }

    catch (error) {

      next(error);

    }

  }
);


module.exports =
  router;