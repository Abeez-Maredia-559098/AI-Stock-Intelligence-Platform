const cron =
  require("node-cron");

const {
  pool
} = require("../database/db");

const {
  syncDailyMarketData
} =
require(
  "../services/yahooFinance"
);

const {
  evaluatePendingPredictions
} =
require(
  "../services/predictionEvaluationService"
);


let syncRunning =
  false;


function getSymbols() {

  return String(
    process.env.LIVE_SYMBOLS ||
    "AAPL"
  )
    .split(",")
    .map(
      symbol =>
        symbol
          .trim()
          .toUpperCase()
    )
    .filter(Boolean);
}


async function createSyncRun() {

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
        'yahoo_finance',
        'running',
        0,
        'Market synchronization started.',
        CURRENT_TIMESTAMP
      )
      `
    );


  return result.insertId;
}


async function finishSyncRun(
  id,
  status,
  rowsProcessed,
  message
) {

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
}


async function runMarketDataSync() {

  if (
    syncRunning
  ) {

    return {
      skipped: true,
      reason:
        "Market sync already running."
    };

  }


  syncRunning =
    true;


  let syncId =
    null;


  let totalProcessed =
    0;


  const results = [];


  try {

    syncId =
      await createSyncRun();


    const symbols =
      getSymbols();


    const outputsize =
      Number(
        process.env
          .MARKET_SYNC_OUTPUTSIZE ||
        30
      );


    for (
      const symbol
      of symbols
    ) {

      try {

        const result =
          await syncDailyMarketData(
            symbol,
            outputsize
          );


        totalProcessed +=
          result.processed;


        results.push({

          symbol,

          success: true,

          ...result

        });

      }

      catch (error) {

        results.push({

          symbol,

          success: false,

          error:
            error.message

        });

      }

    }


    const evaluation =
      await evaluatePendingPredictions();


    const failures =
      results.filter(
        result =>
          !result.success
      );


    const status =
      failures.length
        ?
        "partial"
        :
        "success";


    const message =
      `Processed ${totalProcessed} market rows. Evaluated ${evaluation.evaluated} predictions.`;


    await finishSyncRun(
      syncId,
      status,
      totalProcessed,
      message
    );


    return {

      skipped: false,

      status,

      totalProcessed,

      symbols:
        results,

      evaluation

    };

  }

  catch (error) {

    if (
      syncId !== null
    ) {

      await finishSyncRun(
        syncId,
        "failed",
        totalProcessed,
        error.message
      );

    }


    throw error;

  }

  finally {

    syncRunning =
      false;

  }
}


function startMarketDataSyncJob() {

  const enabled =
    String(
      process.env
        .ENABLE_MARKET_SYNC ||
      "false"
    )
      .trim()
      .toLowerCase() ===
    "true";


  if (!enabled) {

    console.log(
      "Automatic Yahoo Finance sync: DISABLED"
    );

    return;

  }


  const schedule =
    process.env
      .MARKET_SYNC_CRON ||
    "0 17 * * 1-5";


  const timezone =
    process.env
      .MARKET_SYNC_TIMEZONE ||
    "America/New_York";


  if (
    !cron.validate(
      schedule
    )
  ) {

    throw new Error(
      `Invalid cron expression: ${schedule}`
    );

  }


  console.log(
    "Automatic Yahoo Finance sync: ENABLED"
  );


  console.log(
    `Schedule: ${schedule}`
  );


  console.log(
    `Timezone: ${timezone}`
  );


  cron.schedule(
    schedule,

    async () => {

      try {

        await runMarketDataSync();

      }

      catch (error) {

        console.error(
          "Scheduled market sync failed:",
          error.message
        );

      }

    },

    {
      timezone
    }
  );

}


module.exports = {

  runMarketDataSync,

  startMarketDataSyncJob

};