const cron =
  require("node-cron");

const {
  pool
} =
  require("../database/db");

const marketData =
  require("../services/yahooFinance");

const newsService =
  require("../services/newsFeatures");

const secService =
  require("../services/secOsint");

const fredService =
  require("../services/fredMacro");

const riskService =
  require("../services/unusualActivityService");

const trainModule =
  require("../ml/trainModel");

const predictModule =
  require("../ml/predict");


// ==========================================================
// RESOLVE SERVICE FUNCTIONS
// ==========================================================

const syncDailyMarketData =
  marketData.syncDailyMarketData ||
  marketData.syncMarketData;


const syncNews =
  newsService.syncNews;


const syncSecFilings =
  secService.syncSecFilings;


const syncMacro =
  fredService.syncMacro;


const analyzeUnusualActivity =
  riskService.analyzeUnusualActivity;


const trainModel =
  trainModule.trainModel;


const predictNextDay =
  predictModule.predictNextDay;


// ==========================================================
// STATE
// ==========================================================

let dailyPipelineRunning =
  false;

let weeklyTrainingRunning =
  false;


// ==========================================================
// GET SYMBOLS
// ==========================================================

function getPipelineSymbols() {

  const raw =
    process.env.PIPELINE_SYMBOLS ||
    process.env.LIVE_SYMBOLS ||
    process.env.OSINT_SYMBOLS ||
    "AAPL";


  return String(raw)
    .split(",")
    .map(
      symbol =>
        symbol
          .trim()
          .toUpperCase()
    )
    .filter(Boolean);

}


// ==========================================================
// CREATE PIPELINE LOG
// ==========================================================

async function createSyncRun(
  source
) {

  try {

    const [result] =
      await pool.execute(
        `
        INSERT INTO sync_runs
        (
          source,
          status,
          rows_processed,
          message,
          started_at
        )

        VALUES
        (
          ?,
          'running',
          0,
          ?,
          CURRENT_TIMESTAMP
        )
        `,
        [
          source,
          `${source} started`
        ]
      );


    return result.insertId;

  } catch (error) {

    console.error(
      "Could not create sync_runs record:",
      error.message
    );

    return null;

  }

}


// ==========================================================
// FINISH PIPELINE LOG
// ==========================================================

async function finishSyncRun(
  id,
  status,
  rowsProcessed,
  message
) {

  if (!id) {
    return;
  }


  try {

    await pool.execute(
      `
      UPDATE sync_runs

      SET
        status = ?,
        rows_processed = ?,
        message = ?,
        finished_at =
          CURRENT_TIMESTAMP

      WHERE id = ?
      `,
      [
        status,
        rowsProcessed,
        message,
        id
      ]
    );

  } catch (error) {

    console.error(
      "Could not update sync_runs:",
      error.message
    );

  }

}


// ==========================================================
// EVALUATE PENDING PREDICTIONS
// ==========================================================

async function evaluatePendingPredictions() {

  const [predictions] =
    await pool.execute(
      `
      SELECT
        id,
        symbol,
        variant,
        as_of_date,
        predicted_return_pct

      FROM predictions

      WHERE actual_close IS NULL

      ORDER BY
        as_of_date ASC,
        id ASC
      `
    );


  let evaluated =
    0;

  let pending =
    0;


  for (
    const prediction of predictions
  ) {

    const asOfDate =
      String(
        prediction.as_of_date
      ).slice(
        0,
        10
      );


    // ------------------------------------------------------
    // PRICE ON PREDICTION DATE
    // ------------------------------------------------------

    const [baseRows] =
      await pool.execute(
        `
        SELECT
          close

        FROM stock_prices

        WHERE
          symbol = ?
          AND date = ?

        LIMIT 1
        `,
        [
          prediction.symbol,
          asOfDate
        ]
      );


    if (!baseRows.length) {

      pending++;

      continue;

    }


    const baseClose =
      Number(
        baseRows[0].close
      );


    if (
      !Number.isFinite(baseClose) ||
      baseClose === 0
    ) {

      pending++;

      continue;

    }


    // ------------------------------------------------------
    // NEXT AVAILABLE TRADING DAY
    // ------------------------------------------------------

    const [nextRows] =
      await pool.execute(
        `
        SELECT
          date,
          close

        FROM stock_prices

        WHERE
          symbol = ?
          AND date > ?

        ORDER BY date ASC

        LIMIT 1
        `,
        [
          prediction.symbol,
          asOfDate
        ]
      );


    if (!nextRows.length) {

      pending++;

      continue;

    }


    const actualClose =
      Number(
        nextRows[0].close
      );


    if (
      !Number.isFinite(actualClose)
    ) {

      pending++;

      continue;

    }


    const actualReturnPct =
      (
        (
          actualClose -
          baseClose
        ) /
        baseClose
      ) * 100;


    const predictedReturnPct =
      Number(
        prediction
          .predicted_return_pct
      );


    const predictedDirection =
      predictedReturnPct >= 0;


    const actualDirection =
      actualReturnPct >= 0;


    const directionCorrect =
      predictedDirection ===
      actualDirection
        ? 1
        : 0;


    await pool.execute(
      `
      UPDATE predictions

      SET
        actual_return_pct = ?,
        actual_close = ?,
        direction_correct = ?,
        evaluated_at =
          CURRENT_TIMESTAMP

      WHERE id = ?
      `,
      [
        actualReturnPct,
        actualClose,
        directionCorrect,
        prediction.id
      ]
    );


    evaluated++;

  }


  return {
    checked:
      predictions.length,

    evaluated,

    pending
  };

}


// ==========================================================
// RUN ONE SYMBOL'S MARKET SYNC
// ==========================================================

async function runMarketStep(
  symbol
) {

  if (
    typeof syncDailyMarketData !==
    "function"
  ) {

    throw new Error(
      "syncDailyMarketData is not exported from services/marketData.js"
    );

  }


  const outputsize =
    Number(
      process.env
        .PIPELINE_MARKET_OUTPUTSIZE ||
      30
    );


  return syncDailyMarketData(
    symbol,
    outputsize
  );

}


// ==========================================================
// RUN ONE SYMBOL'S OSINT
// ==========================================================

async function runOsintStep(
  symbol
) {

  const results = {
    news: null,
    sec: null
  };


  // --------------------------------------------------------
  // NEWS
  // --------------------------------------------------------

  try {

    if (
      typeof syncNews !==
      "function"
    ) {

      throw new Error(
        "syncNews is not exported."
      );

    }


    results.news =
      await syncNews(
        symbol
      );

  } catch (error) {

    results.news = {
      success: false,
      error:
        error.message
    };

  }


  // --------------------------------------------------------
  // SEC
  // --------------------------------------------------------

  try {

    if (
      typeof syncSecFilings !==
      "function"
    ) {

      throw new Error(
        "syncSecFilings is not exported."
      );

    }


    results.sec =
      await syncSecFilings(
        symbol
      );

  } catch (error) {

    results.sec = {
      success: false,
      error:
        error.message
    };

  }


  return results;

}


// ==========================================================
// RUN RISK ANALYSIS
// ==========================================================

async function runRiskStep(
  symbol
) {

  if (
    typeof analyzeUnusualActivity !==
    "function"
  ) {

    return {
      success: false,
      skipped: true,
      error:
        "Risk analysis function is unavailable."
    };

  }


  try {

    const result =
      await analyzeUnusualActivity(
        symbol
      );


    return {
      success: true,
      result
    };

  } catch (error) {

    return {
      success: false,
      error:
        error.message
    };

  }

}


// ==========================================================
// GENERATE BOTH PREDICTIONS
// ==========================================================

async function generatePredictions(
  symbol
) {

  const results = {
    market: null,
    market_osint: null
  };


  if (
    typeof predictNextDay !==
    "function"
  ) {

    return {
      success: false,
      error:
        "predictNextDay is unavailable."
    };

  }


  // --------------------------------------------------------
  // MODEL A
  // --------------------------------------------------------

  try {

    results.market =
      await predictNextDay(
        symbol,
        "market"
      );

  } catch (error) {

    results.market = {
      success: false,
      error:
        error.message
    };

  }


  // --------------------------------------------------------
  // MODEL B
  // --------------------------------------------------------

  try {

    results.market_osint =
      await predictNextDay(
        symbol,
        "market_osint"
      );

  } catch (error) {

    results.market_osint = {
      success: false,
      error:
        error.message
    };

  }


  return results;

}


// ==========================================================
// DAILY INTELLIGENCE PIPELINE
// ==========================================================

async function runDailyPipeline() {

  if (
    dailyPipelineRunning
  ) {

    console.log(
      "Daily intelligence pipeline is already running."
    );


    return {
      success: false,
      skipped: true,
      message:
        "Pipeline already running."
    };

  }


  dailyPipelineRunning =
    true;


  const startedAt =
    new Date();


  const syncRunId =
    await createSyncRun(
      "daily_intelligence_pipeline"
    );


  const symbols =
    getPipelineSymbols();


  const results = {
    symbols: {},
    macro: null,
    evaluation: null
  };


  console.log("");
  console.log(
    "=========================================="
  );

  console.log(
    "DAILY INTELLIGENCE PIPELINE STARTED"
  );

  console.log(
    `Started: ${startedAt.toISOString()}`
  );

  console.log(
    `Symbols: ${symbols.join(", ")}`
  );

  console.log(
    "=========================================="
  );


  try {

    // ======================================================
    // STEP 1 + STEP 2
    // MARKET + SYMBOL OSINT
    // ======================================================

    for (
      const symbol of symbols
    ) {

      console.log("");
      console.log(
        `Processing ${symbol}...`
      );


      results.symbols[
        symbol
      ] = {
        market: null,
        osint: null,
        risk: null,
        predictions: null
      };


      // ----------------------------------------------------
      // MARKET
      // ----------------------------------------------------

      try {

        console.log(
          `${symbol}: syncing market data...`
        );


        results.symbols[
          symbol
        ].market =
          await runMarketStep(
            symbol
          );


        console.log(
          `${symbol}: market sync complete.`
        );

      } catch (error) {

        console.error(
          `${symbol}: market sync failed:`,
          error.message
        );


        results.symbols[
          symbol
        ].market = {
          success: false,
          error:
            error.message
        };

      }


      // ----------------------------------------------------
      // OSINT
      // ----------------------------------------------------

      console.log(
        `${symbol}: syncing financial OSINT...`
      );


      results.symbols[
        symbol
      ].osint =
        await runOsintStep(
          symbol
        );


      console.log(
        `${symbol}: OSINT step complete.`
      );

    }


    // ======================================================
    // STEP 3
    // MACRO DATA ONCE PER PIPELINE
    // ======================================================

    console.log("");
    console.log(
      "Synchronizing FRED macro data..."
    );


    try {

      if (
        typeof syncMacro !==
        "function"
      ) {

        throw new Error(
          "syncMacro is not exported."
        );

      }


      results.macro =
        await syncMacro();


      console.log(
        "Macro synchronization complete."
      );

    } catch (error) {

      console.error(
        "Macro synchronization failed:",
        error.message
      );


      results.macro = {
        success: false,
        error:
          error.message
      };

    }


    // ======================================================
    // STEP 4
    // EVALUATE PREVIOUS PREDICTIONS
    // ======================================================

    console.log("");
    console.log(
      "Evaluating pending predictions..."
    );


    try {

      results.evaluation =
        await evaluatePendingPredictions();


      console.log(
        `Evaluated: ${results.evaluation.evaluated}`
      );

      console.log(
        `Still pending: ${results.evaluation.pending}`
      );

    } catch (error) {

      console.error(
        "Prediction evaluation failed:",
        error.message
      );


      results.evaluation = {
        success: false,
        error:
          error.message
      };

    }


    // ======================================================
    // STEP 5 + STEP 6
    // RISK + NEW PREDICTIONS
    // ======================================================

    for (
      const symbol of symbols
    ) {

      console.log("");
      console.log(
        `${symbol}: running unusual activity analysis...`
      );


      results.symbols[
        symbol
      ].risk =
        await runRiskStep(
          symbol
        );


      console.log(
        `${symbol}: generating next-day predictions...`
      );


      results.symbols[
        symbol
      ].predictions =
        await generatePredictions(
          symbol
        );

    }


    // ======================================================
    // FINISH
    // ======================================================

    const finishedAt =
      new Date();


    const durationSeconds =
      (
        finishedAt.getTime() -
        startedAt.getTime()
      ) /
      1000;


    await finishSyncRun(
      syncRunId,
      "success",
      symbols.length,
      JSON.stringify({
        symbols,
        durationSeconds
      })
    );


    console.log("");
    console.log(
      "=========================================="
    );

    console.log(
      "DAILY INTELLIGENCE PIPELINE COMPLETED"
    );

    console.log(
      `Finished: ${finishedAt.toISOString()}`
    );

    console.log(
      `Duration: ${durationSeconds.toFixed(2)} seconds`
    );

    console.log(
      "=========================================="
    );


    return {

      success: true,

      startedAt:
        startedAt.toISOString(),

      finishedAt:
        finishedAt.toISOString(),

      durationSeconds,

      symbols,

      results

    };

  } catch (error) {

    await finishSyncRun(
      syncRunId,
      "failed",
      0,
      error.message
    );


    console.error(
      "DAILY PIPELINE FAILED:",
      error
    );


    throw error;

  } finally {

    dailyPipelineRunning =
      false;

  }

}


// ==========================================================
// WEEKLY MODEL RETRAINING
// ==========================================================

async function runWeeklyRetraining() {

  if (
    weeklyTrainingRunning
  ) {

    console.log(
      "Weekly model retraining is already running."
    );


    return {
      success: false,
      skipped: true
    };

  }


  weeklyTrainingRunning =
    true;


  const symbols =
    getPipelineSymbols();


  const results = {};


  const syncRunId =
    await createSyncRun(
      "weekly_model_retraining"
    );


  try {

    console.log("");
    console.log(
      "=========================================="
    );

    console.log(
      "WEEKLY MODEL RETRAINING STARTED"
    );

    console.log(
      "=========================================="
    );


    for (
      const symbol of symbols
    ) {

      results[
        symbol
      ] = {
        market: null,
        market_osint: null
      };


      // ----------------------------------------------------
      // MODEL A
      // ----------------------------------------------------

      try {

        console.log(
          `${symbol}: training Model A...`
        );


        results[
          symbol
        ].market =
          await trainModel(
            symbol,
            {
              includeOsint:
                false
            }
          );

      } catch (error) {

        results[
          symbol
        ].market = {
          success: false,
          error:
            error.message
        };

      }


      // ----------------------------------------------------
      // MODEL B
      // ----------------------------------------------------

      try {

        console.log(
          `${symbol}: training Model B...`
        );


        results[
          symbol
        ].market_osint =
          await trainModel(
            symbol,
            {
              includeOsint:
                true
            }
          );

      } catch (error) {

        results[
          symbol
        ].market_osint = {
          success: false,
          error:
            error.message
        };

      }

    }


    await finishSyncRun(
      syncRunId,
      "success",
      symbols.length,
      JSON.stringify({
        symbols
      })
    );


    console.log(
      "WEEKLY MODEL RETRAINING COMPLETED"
    );


    return {
      success: true,
      symbols,
      results
    };

  } catch (error) {

    await finishSyncRun(
      syncRunId,
      "failed",
      0,
      error.message
    );


    throw error;

  } finally {

    weeklyTrainingRunning =
      false;

  }

}


// ==========================================================
// START DAILY SCHEDULER
// ==========================================================

function startDailyPipelineJob() {

  const enabled =
    String(
      process.env
        .ENABLE_DAILY_PIPELINE ||
      "false"
    )
      .trim()
      .toLowerCase() ===
    "true";


  if (!enabled) {

    console.log(
      "Daily intelligence pipeline: DISABLED"
    );

    return null;

  }


  const schedule =
    process.env
      .DAILY_PIPELINE_CRON ||
    "30 18 * * 1-5";


  const timezone =
    process.env
      .DAILY_PIPELINE_TIMEZONE ||
    "America/New_York";


  if (
    !cron.validate(
      schedule
    )
  ) {

    console.error(
      `Invalid DAILY_PIPELINE_CRON: ${schedule}`
    );

    return null;

  }


  console.log(
    "Daily intelligence pipeline: ENABLED"
  );

  console.log(
    `Daily pipeline schedule: ${schedule}`
  );

  console.log(
    `Daily pipeline timezone: ${timezone}`
  );


  return cron.schedule(
    schedule,

    async () => {

      try {

        await runDailyPipeline();

      } catch (error) {

        console.error(
          "Scheduled daily pipeline failed:",
          error.message
        );

      }

    },

    {
      timezone
    }
  );

}


// ==========================================================
// START WEEKLY RETRAINING
// ==========================================================

function startWeeklyRetrainingJob() {

  const enabled =
    String(
      process.env
        .ENABLE_WEEKLY_RETRAIN ||
      "false"
    )
      .trim()
      .toLowerCase() ===
    "true";


  if (!enabled) {

    console.log(
      "Weekly model retraining: DISABLED"
    );

    return null;

  }


  const schedule =
    process.env
      .WEEKLY_RETRAIN_CRON ||
    "0 10 * * 6";


  const timezone =
    process.env
      .WEEKLY_RETRAIN_TIMEZONE ||
    "America/New_York";


  if (
    !cron.validate(
      schedule
    )
  ) {

    console.error(
      `Invalid WEEKLY_RETRAIN_CRON: ${schedule}`
    );

    return null;

  }


  console.log(
    "Weekly model retraining: ENABLED"
  );

  console.log(
    `Weekly retraining schedule: ${schedule}`
  );


  return cron.schedule(
    schedule,

    async () => {

      try {

        await runWeeklyRetraining();

      } catch (error) {

        console.error(
          "Scheduled weekly retraining failed:",
          error.message
        );

      }

    },

    {
      timezone
    }
  );

}


// ==========================================================
// EXPORTS
// ==========================================================

module.exports = {
  runDailyPipeline,
  runWeeklyRetraining,
  startDailyPipelineJob,
  startWeeklyRetrainingJob,
  evaluatePendingPredictions
};