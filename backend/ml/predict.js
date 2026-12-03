const {horizonDays,horizonKey,modelSuffix}=require('../services/forecastHorizons');
// backend/ml/predict.js

require("dotenv").config();

const fs =
  require("fs");

const path =
  require("path");

const tf =
  require("./tensorflow");


const {
  pool
} =
  require("../database/db");


const {
  createModel,
  loadHistory,
  loadNewsMap,
  loadSecMap
} =
  require("./trainModel");


const {
  buildFeatureRows,
  MARKET_FEATURE_NAMES,
  OSINT_FEATURE_NAMES,
  OSINT_ALIGNMENT_POLICY
} =
  require(
    "../services/featureEngineering"
  );


// ==========================================================
// LOAD JSON
// ==========================================================

function loadJson(
  filePath
) {

  if (
    !fs.existsSync(
      filePath
    )
  ) {

    throw new Error(
      `File not found: ${filePath}`
    );

  }


  return JSON.parse(
    fs.readFileSync(
      filePath,
      "utf8"
    )
  );

}


// ==========================================================
// LOAD WEIGHTS
// ==========================================================

function loadWeights(
  model,
  weightsFile
) {

  const savedWeights =
    loadJson(
      weightsFile
    );


  if (
    !Array.isArray(
      savedWeights
    )
  ) {

    throw new Error(
      "Invalid model weights file."
    );

  }


  const tensors =
    savedWeights.map(
      item =>
        tf.tensor(
          item.values,
          item.shape
        )
    );


  try {

    model.setWeights(
      tensors
    );

  } finally {

    for (
      const tensor of tensors
    ) {

      tensor.dispose();

    }

  }

}


// ==========================================================
// NORMALIZE FEATURES
// ==========================================================

function normalizeFeatures(
  features,
  means,
  stds
) {

  if (
    !Array.isArray(
      features
    ) ||
    !Array.isArray(
      means
    ) ||
    !Array.isArray(
      stds
    )
  ) {

    throw new Error(
      "Model normalization metadata is invalid."
    );

  }


  if (
    features.length !==
    means.length ||
    features.length !==
    stds.length
  ) {

    throw new Error(
      "Feature and normalization metadata lengths do not match."
    );

  }


  return features.map(
    (
      value,
      index
    ) => {

      const mean =
        Number(
          means[index]
        );


      const std =
        Number(
          stds[index]
        );


      if (
        !Number.isFinite(
          mean
        ) ||
        !Number.isFinite(
          std
        )
      ) {

        throw new Error(
          `Invalid normalization metadata at feature index ${index}.`
        );

      }


      return (
        Number(value) -
        mean
      ) /
      (
        Math.abs(
          std
        ) > 1e-8
          ?
            std
          :
            1
      );

    }
  );

}


// ==========================================================
// EXPECTED FEATURES
// ==========================================================

function expectedFeatureNames(
  includeOsint
) {

  return includeOsint
    ?
      [
        ...MARKET_FEATURE_NAMES,
        ...OSINT_FEATURE_NAMES
      ]
    :
      [
        ...MARKET_FEATURE_NAMES
      ];

}


// ==========================================================
// PREDICT NEXT DAY
// ==========================================================

async function predictNextDay(
  symbol,
  variant = "market",
  options = {}
) {

  const forecastDays=horizonDays(options.horizonDays||1),forecastHorizon=horizonKey(forecastDays);
  const safeSymbol =
    String(symbol)
      .trim()
      .toUpperCase();


  const safeVariant =
    String(variant)
      .trim()
      .toLowerCase();


  if (
    !safeSymbol
  ) {

    throw new Error(
      "Stock symbol is required."
    );

  }


  if (
    ![
      "market",
      "market_osint"
    ].includes(
      safeVariant
    )
  ) {

    throw new Error(
      "Variant must be market or market_osint."
    );

  }


  const includeOsint =
    safeVariant ===
    "market_osint";


  // ========================================================
  // MODEL FILES
  // ========================================================

  const modelDirectory =
    path.join(
      options.modelRoot || path.join(__dirname,"../models"),
      `${safeSymbol}-${safeVariant}${modelSuffix(forecastDays)}`
    );


  const metadataFile =
    path.join(
      modelDirectory,
      "metadata.json"
    );


  const weightsFile =
    path.join(
      modelDirectory,
      "weights.json"
    );


  if (
    !fs.existsSync(
      metadataFile
    ) ||
    !fs.existsSync(
      weightsFile
    )
  ) {

    throw new Error(
      `No trained ${safeVariant} model found for ${safeSymbol}. Train the model first.`
    );

  }


  const metadata =
    loadJson(
      metadataFile
    );


  // ========================================================
  // VALIDATE FEATURE CONTRACT
  // ========================================================

  const expectedNames =
    expectedFeatureNames(
      includeOsint
    );


  if (
    !Array.isArray(
      metadata.featureNames
    ) ||
    metadata.featureNames.length !==
    expectedNames.length ||
    metadata.featureNames.some(
      (
        name,
        index
      ) =>
        name !==
        expectedNames[index]
    )
  ) {

    throw new Error(
      `Stored ${safeVariant} model uses a different feature definition. Retrain ${safeVariant} for ${safeSymbol}.`
    );

  }


  // ========================================================
  // PREVENT OLD MODEL B FROM BEING USED
  // ========================================================
  //
  // Old Model B weights were trained using same-day OSINT.
  // New features use strictly prior-date OSINT.
  //
  // Mixing the old weights with new features would make the
  // model scientifically inconsistent.
  // ========================================================

  if (
    includeOsint &&
    metadata
      .osintAlignmentPolicy !==
    OSINT_ALIGNMENT_POLICY
  ) {

    throw new Error(
      `Model B for ${safeSymbol} was trained with an older OSINT alignment policy. Retrain Model B before predicting.`
    );

  }


  // ========================================================
  // LOAD HISTORY
  // ========================================================

  const history =
    await loadHistory(
      safeSymbol,
      250
    );


  if (
    history.length < 30
  ) {

    throw new Error(
      `Not enough ${safeSymbol} market data for prediction.`
    );

  }


  // ========================================================
  // LOAD OSINT
  // ========================================================

  let newsMap =
    new Map();


  let secMap =
    new Map();


  if (
    includeOsint
  ) {

    newsMap =
      await loadNewsMap(
        safeSymbol
      );


    if(newsMap.newsSource==='finnhub_prospective_headline_finbert_v1'||metadata.newsSource==='finnhub_prospective_headline_finbert_v1') {
      if(!newsMap.size)throw new Error('Model B has historical training news but no live news features yet; sync fresh news first.');
      if(metadata.newsSource!==newsMap.newsSource)throw new Error('Model B sentiment source changed; retrain with the current news method first.');
      const latestPrior=[...newsMap.entries()].filter(([date,value])=>date<history.at(-1).date && value.articleCount>0).at(-1);
      if(!latestPrior || (Date.parse(history.at(-1).date)-Date.parse(latestPrior[0]))/86400000>7)throw new Error('No fresh prior-date news for Model B; sync real news first.');
    }

    secMap =
      await loadSecMap(
        safeSymbol
      );

  }


  // ========================================================
  // BUILD FEATURES
  // ========================================================

  const featureRows =
    buildFeatureRows(
      history,
      {
        includeOsint,
        newsMap,
        secMap
      }
    );


  if (
    !Array.isArray(
      featureRows
    ) ||
    !featureRows.length
  ) {

    throw new Error(
      "Could not build prediction features."
    );

  }


  const latest =
    featureRows[
      featureRows.length -
      1
    ];


  if (
    !Array.isArray(
      latest.features
    )
  ) {

    throw new Error(
      "Latest prediction row is missing features."
    );

  }


  if (
    latest.features.length !==
    metadata.featureNames.length
  ) {

    throw new Error(
      `Feature mismatch. Model expects ${metadata.featureNames.length} features but prediction generated ${latest.features.length}. Retrain the model.`
    );

  }


  // ========================================================
  // NORMALIZE
  // ========================================================

  const normalized =
    normalizeFeatures(
      latest.features,
      metadata.means,
      metadata.stds
    );


  // ========================================================
  // CREATE MODEL
  // ========================================================

  const model =
    createModel(
      metadata.featureNames.length
    );


  let input =
    null;


  let output =
    null;


  try {

    loadWeights(
      model,
      weightsFile
    );


    // ======================================================
    // PREDICT
    // ======================================================

    input =
      tf.tensor2d(
        [
          normalized
        ]
      );


    output =
      model.predict(
        input
      );


    const values =
      await output.data();


    const predictedReturnPct =
      Number(
        values[0]
      );


    if (
      !Number.isFinite(
        predictedReturnPct
      )
    ) {

      throw new Error(
        "Model returned a non-finite prediction."
      );

    }


    const predictedPrice =
      latest.close *
      (
        1 +
        predictedReturnPct /
        100
      );


    if (
      !Number.isFinite(
        predictedPrice
      )
    ) {

      throw new Error(
        "Predicted price is invalid."
      );

    }


    // ======================================================
    // SAVE PREDICTION
    // ======================================================

    const [insertResult] = await pool.execute(
      `
      INSERT INTO predictions
      (
        symbol,
        variant,
        as_of_date,
        horizon,
        predicted_return_pct,
        predicted_price
      )

      VALUES
      (
        ?,
        ?,
        ?,
        ?,
        ?,
        ?
      )

      ON CONFLICT(symbol,variant,as_of_date,horizon) DO NOTHING
      `,
      [
        safeSymbol,
        safeVariant,
        latest.date,
        forecastHorizon,
        predictedReturnPct,
        predictedPrice
      ]
    );


    // ======================================================
    // RESPONSE
    // ======================================================

    const [frozenRows] = await pool.execute("SELECT * FROM predictions WHERE symbol=? AND variant=? AND as_of_date=? AND horizon=?",[safeSymbol,safeVariant,latest.date,forecastHorizon]);
    const frozen = frozenRows[0];
    if (insertResult.affectedRows) await require("../services/forecastArchive").save(frozen, frozen.predicted_price/(1+frozen.predicted_return_pct/100), {...metadata,forecastInputs:{asOfDate:latest.date,newsDateUsed:includeOsint?latest.newsDateUsed:null,secDateUsed:includeOsint?latest.secDateUsed:null,newsSource:metadata.newsSource||null,featureNames:metadata.featureNames,values:latest.features,policy:includeOsint?OSINT_ALIGNMENT_POLICY:null}});
    return {

      success:
        true,

      symbol:
        safeSymbol,

      variant:
        safeVariant,

      asOfDate:
        latest.date,

      currentClose:
        latest.close,

      horizon:forecastHorizon,
      horizonDays:forecastDays,

      predictedReturnPct: frozen.predicted_return_pct,

      predictedPrice: frozen.predicted_price,

      featureNames:
        metadata.featureNames,

      featureEngineeringVersion:
        metadata
          .featureEngineeringVersion ||
        null,

      osintAlignmentPolicy:
        includeOsint
          ?
            OSINT_ALIGNMENT_POLICY
          :
            null,

      newsDateUsed:
        includeOsint
          ?
            latest.newsDateUsed
          :
            null,

      secDateUsed:
        includeOsint
          ?
            latest.secDateUsed
          :
            null

    };

  } finally {

    if (
      input
    ) {

      input.dispose();

    }


    if (
      output
    ) {

      output.dispose();

    }


    model.dispose();

  }

}


// ==========================================================
// EXPORTS
// ==========================================================

module.exports = {

  predictNextDay

};
