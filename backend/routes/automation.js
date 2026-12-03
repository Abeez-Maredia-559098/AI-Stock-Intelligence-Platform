const express =
  require("express");

const {
  pool
} =
  require("../database/db");

const {
  runDailyPipeline,
  runWeeklyRetraining
} =
  require("../jobs/dailyIntelligencePipeline");


const router =
  express.Router();
router.use((req,res,next)=>{if(req.method==='POST'&&process.env.ENABLE_ALL_STOCK_WORKFLOW!=='false')return res.status(409).json({error:'The automatic all-stock workflow manages sync, training and prediction. Legacy manual automation is disabled while it is enabled.'});next();});


// ==========================================================
// AUTOMATION STATUS
// GET /api/automation/status
// ==========================================================

router.get(
  "/status",

  async (
    req,
    res,
    next
  ) => {

    try {

      const [
        latestRuns
      ] =
        await pool.execute(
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

          LIMIT 10
          `
        );


      return res.json({

        success:
          true,

        automation: {

dailyPipelineEnabled:
            String(
              process.env
                .ENABLE_DAILY_PIPELINE ||
              "false"
            )
              .toLowerCase() ===
            "true",

          weeklyRetrainingEnabled:
            String(
              process.env
                .ENABLE_WEEKLY_RETRAIN ||
              "false"
            )
              .toLowerCase() ===
            "true",

          pipelineSymbols:
            String(
              process.env
                .PIPELINE_SYMBOLS ||
              "AAPL"
            )
              .split(",")
              .map(
                symbol =>
                  symbol
                    .trim()
                    .toUpperCase()
              )
              .filter(Boolean),

          dailySchedule:
            process.env
              .DAILY_PIPELINE_CRON ||
            "30 18 * * 1-5",

          dailyTimezone:
            process.env
              .DAILY_PIPELINE_TIMEZONE ||
            "America/New_York",

          weeklySchedule:
            process.env
              .WEEKLY_RETRAIN_CRON ||
            "0 10 * * 6",

          weeklyTimezone:
            process.env
              .WEEKLY_RETRAIN_TIMEZONE ||
            "America/New_York"

        },

        latestRuns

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
// AUTOMATION HISTORY
// GET /api/automation/runs
// ==========================================================

router.get(
  "/runs",

  async (
    req,
    res,
    next
  ) => {

    try {

      const requestedLimit =
        Number(
          req.query.limit ||
          50
        );


      const limit =
        Math.max(
          1,
          Math.min(
            requestedLimit,
            200
          )
        );


      const [
        rows
      ] =
        await pool.execute(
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

          LIMIT ${limit}
          `
        );


      return res.json({

        success:
          true,

        count:
          rows.length,

        runs:
          rows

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
// MANUAL DAILY PIPELINE
// POST /api/automation/run-daily
// ==========================================================

router.post(
  "/run-daily",

  async (
    req,
    res,
    next
  ) => {

    try {

      console.log("");
      console.log(
        "Manual daily pipeline requested."
      );


      const result =
        await runDailyPipeline();


      return res.json({

        success:
          result?.success !== false,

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
// MANUAL WEEKLY RETRAINING
// POST /api/automation/run-weekly-training
// ==========================================================

router.post(
  "/run-weekly-training",

  async (
    req,
    res,
    next
  ) => {

    try {

      console.log("");
      console.log(
        "Manual weekly model retraining requested."
      );


      const result =
        await runWeeklyRetraining();


      return res.json({

        success:
          result?.success !== false,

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


module.exports =
  router;