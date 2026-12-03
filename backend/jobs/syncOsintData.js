const cron = require("node-cron");

const {
  syncNews
} = require("../services/newsFeatures");

const {
  syncSecFilings
} = require("../services/secOsint");

const {
  syncMacro
} = require("../services/fredMacro");


// ==========================================================
// STATE
// ==========================================================

let osintSyncRunning = false;


// ==========================================================
// GET SYMBOLS
// ==========================================================

function getSymbols() {

  return String(
    process.env.OSINT_SYMBOLS ||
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


// ==========================================================
// RUN OSINT SYNC
// ==========================================================

async function runOsintSync() {

  if (osintSyncRunning) {

    console.log(
      "OSINT synchronization already running."
    );

    return {
      skipped: true
    };
  }


  osintSyncRunning = true;


  try {

    console.log("");
    console.log(
      "=========================================="
    );

    console.log(
      "FINANCIAL OSINT SYNC STARTED"
    );

    console.log(
      `Time: ${new Date().toISOString()}`
    );

    console.log(
      "=========================================="
    );


    const symbols =
      getSymbols();


    const results = [];


    // ======================================================
    // SYMBOL-SPECIFIC OSINT
    // ======================================================

    for (const symbol of symbols) {

      console.log("");
      console.log(
        `Synchronizing OSINT for ${symbol}...`
      );


      // ----------------------------------------------------
      // News
      // ----------------------------------------------------

      let newsResult = null;

      try {

        newsResult =
          await syncNews(symbol);

        console.log(
          `${symbol} news sync successful.`
        );

      }

      catch (error) {

        console.error(
          `${symbol} news sync failed:`,
          error.message
        );

        newsResult = {
          success: false,
          error: error.message
        };

      }


      // ----------------------------------------------------
      // SEC
      // ----------------------------------------------------

      let secResult = null;

      try {

        secResult =
          await syncSecFilings(symbol);

        console.log(
          `${symbol} SEC sync successful.`
        );

      }

      catch (error) {

        console.error(
          `${symbol} SEC sync failed:`,
          error.message
        );

        secResult = {
          success: false,
          error: error.message
        };

      }


      results.push({
        symbol,
        news: newsResult,
        sec: secResult
      });

    }


    // ======================================================
    // MACRO DATA
    // ======================================================

    let macroResult = null;


    try {

      console.log("");
      console.log(
        "Synchronizing FRED macro data..."
      );


      macroResult =
        await syncMacro();


      console.log(
        "Macro sync successful."
      );

    }

    catch (error) {

      console.error(
        "Macro sync failed:",
        error.message
      );


      macroResult = {
        success: false,
        error: error.message
      };

    }


    console.log("");
    console.log(
      "=========================================="
    );

    console.log(
      "FINANCIAL OSINT SYNC COMPLETED"
    );

    console.log(
      "=========================================="
    );


    return {

      success: true,

      skipped: false,

      symbols,

      results,

      macro:
        macroResult

    };

  }

  finally {

    osintSyncRunning =
      false;

  }
}


// ==========================================================
// START SCHEDULER
// ==========================================================

function startOsintSyncJob() {

  const enabled =
    String(
      process.env.ENABLE_OSINT_SYNC ||
      "false"
    )
      .trim()
      .toLowerCase() ===
    "true";


  if (!enabled) {

    console.log(
      "Automatic OSINT sync: DISABLED"
    );

    return null;
  }


  const schedule =
    process.env.OSINT_SYNC_CRON ||
    "20 18 * * 1-5";


  const timezone =
    process.env.OSINT_SYNC_TIMEZONE ||
    "America/New_York";


  if (
    !cron.validate(schedule)
  ) {

    console.error(
      `Invalid OSINT_SYNC_CRON: ${schedule}`
    );

    return null;
  }


  console.log(
    "Automatic OSINT sync: ENABLED"
  );

  console.log(
    `OSINT schedule: ${schedule}`
  );

  console.log(
    `OSINT timezone: ${timezone}`
  );


  return cron.schedule(
    schedule,

    async () => {

      try {

        await runOsintSync();

      }

      catch (error) {

        console.error(
          "Scheduled OSINT sync failed:",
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
  runOsintSync,
  startOsintSyncJob
};