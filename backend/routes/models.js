const express = require("express");

const router =
  express.Router();

const {
  pool
} = require("../database/db");

const {
  trainModel
} = require("../ml/trainModel");

const {
  predictNextDay
} = require("../ml/predict");


// Block manual model writes while the automatic queue is running.
router.use(async(req,res,next)=>{
 if(req.method!=='POST')return next();
 try{const state=await require('../services/allStockWorkflow').status();if(state.running)return res.status(409).json({error:'Automatic workflow is running. Wait for it to finish before manual training or prediction.'});next();}catch(e){next(e);}
});
// ==========================================================
// TRAIN MODEL
// ==========================================================

router.post(
  "/:symbol/train",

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


      const includeOsint =
        req.body?.includeOsint ===
        true;


      const variant =
        includeOsint
          ? "market_osint"
          : "market";


      console.log("");
      console.log(
        "=========================================="
      );

      console.log(
        `TRAIN REQUEST: ${symbol}`
      );

      console.log(
        `Variant: ${variant}`
      );

      console.log(
        "=========================================="
      );


      const result =
        await trainModel(
          symbol,
          {
            includeOsint
          }
        );


      return res.json({
        success: true,
        symbol,
        variant,
        result
      });

    }

    catch (error) {

      next(error);

    }

  }
);


// ==========================================================
// PREDICT
// ==========================================================

router.get(
  "/:symbol/predict",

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


      const variant =
        String(
          req.query.variant ||
          "market"
        )
          .trim()
          .toLowerCase();


      if (
        ![
          "market",
          "market_osint"
        ].includes(
          variant
        )
      ) {

        return res
          .status(400)
          .json({
            success: false,
            error:
              "variant must be market or market_osint."
          });

      }


      const result =
        await predictNextDay(
          symbol,
          variant
        );


      return res.json({
        success: true,
        symbol,
        variant,
        result
      });

    }

    catch (error) {

      next(error);

    }

  }
);


// ==========================================================
// LATEST MODEL
// ==========================================================

router.get(
  "/:symbol/latest",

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


      const variant =
        String(
          req.query.variant ||
          "market"
        )
          .trim()
          .toLowerCase();


      const [rows] =
        await pool.execute(
          `
          SELECT
            id,
            symbol,
            variant,
            trained_until,
            training_samples,
            test_samples,
            mae,
            rmse,
            directional_accuracy,
            feature_names,
            created_at

          FROM model_runs

          WHERE
            symbol = ?
            AND variant = ?

          ORDER BY
            created_at DESC,
            id DESC

          LIMIT 1
          `,
          [
            symbol,
            variant
          ]
        );


      return res.json({
        success: true,

        symbol,

        variant,

        model:
          rows[0] ||
          null
      });

    }

    catch (error) {

      next(error);

    }

  }
);


// ==========================================================
// COMPARE MODEL A VS MODEL B
// ==========================================================

router.get(
  "/:symbol/compare",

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


      const [marketRows] =
        await pool.execute(
          `
          SELECT
            id,
            symbol,
            variant,
            trained_until,
            training_samples,
            test_samples,
            mae,
            rmse,
            directional_accuracy,
            feature_names,
            created_at

          FROM model_runs

          WHERE
            symbol = ?
            AND variant = 'market'

          ORDER BY
            created_at DESC,
            id DESC

          LIMIT 1
          `,
          [
            symbol
          ]
        );


      const [osintRows] =
        await pool.execute(
          `
          SELECT
            id,
            symbol,
            variant,
            trained_until,
            training_samples,
            test_samples,
            mae,
            rmse,
            directional_accuracy,
            feature_names,
            created_at

          FROM model_runs

          WHERE
            symbol = ?
            AND variant = 'market_osint'

          ORDER BY
            created_at DESC,
            id DESC

          LIMIT 1
          `,
          [
            symbol
          ]
        );


      const modelA =
        marketRows[0] ||
        null;


      const modelB =
        osintRows[0] ||
        null;


      if (
        !modelA ||
        !modelB
      ) {

        return res.json({
          success: true,

          ready: false,

          symbol,

          message:
            "Both market and market_osint models must be trained before comparison.",

          modelA,

          modelB
        });

      }


      const differences = {

        mae:
          Number(
            modelB.mae
          ) -
          Number(
            modelA.mae
          ),

        rmse:
          Number(
            modelB.rmse
          ) -
          Number(
            modelA.rmse
          ),

        directionalAccuracy:
          Number(
            modelB
              .directional_accuracy
          ) -
          Number(
            modelA
              .directional_accuracy
          )

      };


      return res.json({

        success: true,

        ready: true,

        symbol,

        modelA: {
          name:
            "Market Only",

          ...modelA
        },

        modelB: {
          name:
            "Market + OSINT",

          ...modelB
        },

        differences,

        interpretation: {

          mae:
            "A negative MAE difference means Model B recorded a lower MAE.",

          rmse:
            "A negative RMSE difference means Model B recorded a lower RMSE.",

          directionalAccuracy:
            "A positive directional accuracy difference means Model B recorded higher directional accuracy."

        }

      });

    }

    catch (error) {

      next(error);

    }

  }
);


// ==========================================================
// MODEL RUN HISTORY
// ==========================================================

router.get(
  "/:symbol/runs",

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


      const [rows] =
        await pool.execute(
          `
          SELECT
            id,
            symbol,
            variant,
            trained_until,
            training_samples,
            test_samples,
            mae,
            rmse,
            directional_accuracy,
            feature_names,
            created_at

          FROM model_runs

          WHERE symbol = ?

          ORDER BY
            created_at DESC,
            id DESC

          LIMIT 100
          `,
          [
            symbol
          ]
        );


      return res.json({

        success: true,

        symbol,

        count:
          rows.length,

        runs:
          rows

      });

    }

    catch (error) {

      next(error);

    }

  }
);


module.exports = router;