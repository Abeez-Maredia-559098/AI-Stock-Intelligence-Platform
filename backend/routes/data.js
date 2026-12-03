const express =
  require("express");

const router =
  express.Router();

const {
  pool
} = require("../database/db");


router.get(
  "/status",

  async (
    req,
    res,
    next
  ) => {

    try {

      const [
        marketRows
      ] =
        await pool.query(
          `
          SELECT
            COUNT(*) AS total_rows,
            COUNT(DISTINCT symbol)
              AS symbols,
            MIN(date)
              AS first_date,
            MAX(date)
              AS latest_date

          FROM stock_prices
          `
        );


      const [
        companyRows
      ] =
        await pool.query(
          `
          SELECT
            COUNT(*)
              AS total

          FROM companies
          `
        );


      const [
        liveRows
      ] =
        await pool.query(
          `
          SELECT
            COUNT(*)
              AS total,

            MAX(observed_at)
              AS latest

          FROM live_quotes
          `
        );


      const [
        modelRows
      ] =
        await pool.query(
          `
          SELECT
            COUNT(*)
              AS total,

            MAX(created_at)
              AS latest

          FROM model_runs
          `
        );


      const [
        predictionRows
      ] =
        await pool.query(
          `
          SELECT
            COUNT(*)
              AS total,

            MAX(created_at)
              AS latest

          FROM predictions
          `
        );


      const [
        syncRows
      ] =
        await pool.query(
          `
          SELECT
            id,
            source,
            status,
            rows_processed,
            message,
            started_at,
            finished_at

          FROM sync_runs

          ORDER BY id DESC

          LIMIT 1
          `
        );


      res.json({

        success: true,

        database:
          "SQLite",

        market:
          marketRows[0],

        companies:
          companyRows[0],

        live:
          liveRows[0],

        machineLearning: {

          modelRuns:
            modelRows[0],

          predictions:
            predictionRows[0]

        },

        latestSync:
          syncRows[0] ||
          null,

        providers: {

          marketProvider: "Yahoo Finance",
          yahooFinanceConfigured: true,

          newsProvider: "Finnhub",
          sentimentModel: "FinBERT",
          finnhubConfigured: Boolean(process.env.FINNHUB_API_KEY),

          fredConfigured:
            Boolean(
              process.env
                .FRED_API_KEY
            )

        }

      });

    }

    catch (error) {

      next(error);

    }

  }
);


module.exports =
  router;