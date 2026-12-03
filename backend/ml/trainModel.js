const {horizonDays,horizonKey,modelSuffix,withTargets,chronologicalSplit}=require('../services/forecastHorizons');
// backend/ml/trainModel.js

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
  buildFeatureRows,
  MARKET_FEATURE_NAMES,
  OSINT_FEATURE_NAMES,
  OSINT_ALIGNMENT_POLICY
} =
  require(
    "../services/featureEngineering"
  );


// ==========================================================
// HELPERS
// ==========================================================

function numberOrZero(
  value
) {

  const n =
    Number(value);


  return Number.isFinite(n)
    ?
      n
    :
      0;

}


function average(
  values
) {

  if (
    !values.length
  ) {

    return 0;

  }


  return values.reduce(
    (
      sum,
      value
    ) =>
      sum + value,
    0
  ) /
  values.length;

}


function standardDeviation(
  values
) {

  if (
    values.length < 2
  ) {

    return 0;

  }


  const mean =
    average(
      values
    );


  return Math.sqrt(
    average(
      values.map(
        value =>
          (
            value -
            mean
          ) ** 2
      )
    )
  );

}


// ==========================================================
// LOAD MARKET HISTORY
// ==========================================================

async function loadHistory(
  symbol,
  limit = null
) {

  const safeSymbol =
    String(symbol)
      .trim()
      .toUpperCase();


  if (
    !safeSymbol
  ) {

    throw new Error(
      "Stock symbol is required."
    );

  }


  let sql = `
    SELECT
      symbol,
      date,
      open,
      high,
      low,
      close,
      volume,
      source

    FROM stock_prices

    WHERE symbol = ?

    ORDER BY date ASC
  `;


  if (
    Number.isFinite(
      Number(limit)
    ) &&
    Number(limit) > 0
  ) {

    const safeLimit =
      Math.max(
        1,

        Math.floor(
          Number(limit)
        )
      );


    sql = `
      SELECT *
      FROM
      (
        SELECT
          symbol,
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

        LIMIT ${safeLimit}
      ) recent

      ORDER BY date ASC
    `;

  }


  const [rows] =
    await pool.execute(
      sql,
      [
        safeSymbol
      ]
    );


  return rows.map(
    row => ({

      symbol:
        String(
          row.symbol
        ),

      date:
        String(
          row.date
        )
          .slice(
            0,
            10
          ),

      open:
        numberOrZero(
          row.open
        ),

      high:
        numberOrZero(
          row.high
        ),

      low:
        numberOrZero(
          row.low
        ),

      close:
        numberOrZero(
          row.close
        ),

      volume:
        numberOrZero(
          row.volume
        ),

      source:
        row.source

    })
  );

}


// ==========================================================
// LOAD NEWS MAP
// ==========================================================

async function loadNewsMap(
  symbol, options={}
) {

  const safeSymbol =
    String(symbol)
      .trim()
      .toUpperCase();


  const [rows] =
    await pool.execute(
      `
      SELECT
        date,
        avg_sentiment,
        article_count,
        positive_count,
        negative_count,
        source

      FROM news_daily

      WHERE symbol = ?

      ORDER BY date ASC
      `,
      [
        safeSymbol
      ]
    );


  let historicalRows=[];
  if(options.historical){
    const [oldRows]=await pool.execute('SELECT date,avg_sentiment,article_count,positive_count,negative_count,source,method FROM news_training_daily WHERE symbol=? ORDER BY date',[safeSymbol]);
    historicalRows=oldRows;
    const liveDates=new Set(rows.map(row=>row.date));
    for(const row of oldRows){if(row.method!=='headline_finbert_4556d13015211d73dccd3fdd39d39232506f3e43')throw new Error('Unsupported historical sentiment method');if(!liveDates.has(row.date))rows.push({...row,source:'finnhub_prospective_headline_finbert_v1'});}
    rows.sort((a,b)=>a.date.localeCompare(b.date));
  }
  const sources = [...new Set(rows.map(row=>row.source))];
  if(sources.length>1)throw new Error("Mixed news sentiment methods; use a consistent source before training/predicting Model B.");
  const map =
    new Map();
  map.newsSource=sources[0]||null;
  map.historicalNewsTraining=historicalRows.length>0;


  for (
    const row of rows
  ) {

    const date =
      String(
        row.date
      )
        .slice(
          0,
          10
        );


    map.set(
      date,
      {

        sentiment:
          numberOrZero(
            row.avg_sentiment
          ),

        articleCount:
          numberOrZero(
            row.article_count
          ),

        positiveCount:
          numberOrZero(
            row.positive_count
          ),

        negativeCount:
          numberOrZero(
            row.negative_count
          )

      }
    );

  }


  return map;

}


// ==========================================================
// LOAD SEC MAP
// ==========================================================

async function loadSecMap(
  symbol
) {

  const safeSymbol =
    String(symbol)
      .trim()
      .toUpperCase();


  const [rows] =
    await pool.execute(
      `
      SELECT
        date,
        filing_count,
        form_8k_count,
        form_10q_count,
        form_10k_count

      FROM sec_daily

      WHERE symbol = ?

      ORDER BY date ASC
      `,
      [
        safeSymbol
      ]
    );


  const map =
    new Map();


  for (
    const row of rows
  ) {

    const date =
      String(
        row.date
      )
        .slice(
          0,
          10
        );


    map.set(
      date,
      {

        filingCount:
          numberOrZero(
            row.filing_count
          ),

        form8k:
          numberOrZero(
            row.form_8k_count
          ),

        form10q:
          numberOrZero(
            row.form_10q_count
          ),

        form10k:
          numberOrZero(
            row.form_10k_count
          )

      }
    );

  }


  return map;

}


// ==========================================================
// CALCULATE NORMALIZATION STATS
// ==========================================================

function calculateStats(
  matrix
) {

  if (
    !Array.isArray(
      matrix
    ) ||
    !matrix.length
  ) {

    throw new Error(
      "Training matrix is empty."
    );

  }


  const featureCount =
    matrix[0].length;


  const means =
    new Array(
      featureCount
    )
      .fill(
        0
      );


  const stds =
    new Array(
      featureCount
    )
      .fill(
        1
      );


  for (
    let column = 0;
    column < featureCount;
    column++
  ) {

    const values =
      matrix.map(
        row =>
          row[column]
      );


    const mean =
      average(
        values
      );


    const std =
      standardDeviation(
        values
      );


    means[column] =
      mean;


    stds[column] =
      std > 1e-8
        ?
          std
        :
          1;

  }


  return {
    means,
    stds
  };

}


// ==========================================================
// NORMALIZE
// ==========================================================

function normalizeMatrix(
  matrix,
  means,
  stds
) {

  return matrix.map(
    row =>
      row.map(
        (
          value,
          index
        ) =>
          (
            value -
            means[index]
          ) /
          stds[index]
      )
  );

}


// ==========================================================
// CREATE NEURAL NETWORK
// ==========================================================

function createModel(
  featureCount
) {

  const model =
    tf.sequential();


  model.add(
    tf.layers.dense({
      kernelInitializer: tf.initializers.glorotUniform({seed: 1101}),

      inputShape: [
        featureCount
      ],

      units:
        64,

      activation:
        "relu"

    })
  );


  model.add(
    tf.layers.dropout({
      seed: 1104,

      rate:
        0.15

    })
  );


  model.add(
    tf.layers.dense({
      kernelInitializer: tf.initializers.glorotUniform({seed: 1102}),

      units:
        32,

      activation:
        "relu"

    })
  );


  model.add(
    tf.layers.dense({
      kernelInitializer: tf.initializers.glorotUniform({seed: 1103}),

      units:
        1

    })
  );


  model.compile({

    optimizer:
      tf.train.adam(
        0.001
      ),

    loss:
      "meanSquaredError"

  });


  return model;

}


// ==========================================================
// SAVE MODEL WEIGHTS
// ==========================================================

async function saveWeights(model, directory) {
  fs.mkdirSync(directory, { recursive: true });

  // getWeights() returns model-owned tensors. model.dispose() cleans them up.
  const weights = model.getWeights();
  const serialized = [];

  for (const tensor of weights) {
    serialized.push({
      shape: tensor.shape,
      values: Array.from(await tensor.data())
    });
  }

  fs.writeFileSync(
    path.join(directory, "weights.json"),
    JSON.stringify(serialized),
    "utf8"
  );
}

// ==========================================================
// TRAIN MODEL
// ==========================================================

async function trainModel(
  symbol,
  options = {}
) {

  const safeSymbol =
    String(symbol)
      .trim()
      .toUpperCase();


  if (
    !safeSymbol
  ) {

    throw new Error(
      "Stock symbol is required."
    );

  }


  const forecastDays=horizonDays(options.horizonDays||1);

  const includeOsint =
    Boolean(
      options.includeOsint
    );


  const variant =
    includeOsint
      ?
        "market_osint"
      :
        "market";


  console.log("");

  console.log(
    "=========================================="
  );

  console.log(
    `TRAINING ${safeSymbol}`
  );

  console.log(
    `VARIANT: ${variant}`
  );

  console.log(
    "=========================================="
  );


  // ========================================================
  // LOAD HISTORY
  // ========================================================

  let maxRows =
    Number(
      process.env.MODEL_MAX_ROWS ||
      2500
    );


  if (
    !Number.isFinite(
      maxRows
    )
  ) {

    maxRows =
      2500;

  }


  maxRows =
    Math.max(
      250,

      Math.min(
        10000,

        Math.floor(
          maxRows
        )
      )
    );


  const history =
    await loadHistory(
      safeSymbol,
      maxRows
    );


  if (
    history.length < 100
  ) {

    throw new Error(
      `Not enough ${safeSymbol} stock history. Found ${history.length} rows.`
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
        safeSymbol, {historical:true}
      );


    secMap =
      await loadSecMap(
        safeSymbol
      );


    const minimumNewsDays =
      Math.max(
        1,

        Number(
          process.env
            .OSINT_MIN_NEWS_DAYS ||
          10
        )
      );


    const populatedNewsDays =
      Array.from(
        newsMap.values()
      )
        .filter(
          row =>
            numberOrZero(
              row.articleCount
            ) > 0
        )
        .length;


    console.log(
      `OSINT news days with articles: ${populatedNewsDays}`
    );


    console.log(
      `SEC days stored: ${secMap.size}`
    );


    console.log(
      `OSINT alignment: ${OSINT_ALIGNMENT_POLICY}`
    );


    if (
      populatedNewsDays <
      minimumNewsDays
    ) {

      throw new Error(
        `Not enough OSINT news data for ${safeSymbol}. Found ${populatedNewsDays} news days with articles; need at least ${minimumNewsDays}. Run the OSINT sync first.`
      );

    }

  }


  // ========================================================
  // BUILD FEATURES
  // ========================================================

  const featureRows = withTargets(
    buildFeatureRows(
      history,
      {
        includeOsint,
        newsMap,
        secMap
      }
    ),history,forecastDays);


  const trainingRows =
    featureRows.filter(
      row =>
        Number.isFinite(
          row.target
        ) && (!includeOsint || newsMap.newsSource!=='finnhub_prospective_headline_finbert_v1' || (row.newsDateUsed && (Date.parse(row.date)-Date.parse(row.newsDateUsed))/86400000<=7))
    );
  if(includeOsint && newsMap.newsSource==='finnhub_prospective_headline_finbert_v1' && trainingRows.length<100)throw new Error('Model B is collecting real news: at least 100 eligible sessions with prior news within seven days are required; found '+trainingRows.length+'. No missing news is fabricated.');


  if (
    trainingRows.length <
    50
  ) {

    throw new Error(
      `Not enough usable training rows for ${safeSymbol}.`
    );

  }


  const featureNames =
    includeOsint
      ?
        [
          ...MARKET_FEATURE_NAMES,
          ...OSINT_FEATURE_NAMES
        ]
      :
        [
          ...MARKET_FEATURE_NAMES
        ];


  const invalidRow =
    trainingRows.find(
      row =>
        !Array.isArray(
          row.features
        ) ||
        row.features.length !==
        featureNames.length
    );


  if (
    invalidRow
  ) {

    throw new Error(
      `Feature engineering generated an invalid row for ${invalidRow.date}. Expected ${featureNames.length} features.`
    );

  }


  // ========================================================
  // CHRONOLOGICAL 80 / 20 SPLIT
  // ========================================================

  const {train:trainRows,test:testRows}=chronologicalSplit(trainingRows,forecastDays);

  if (
    !trainRows.length ||
    !testRows.length
  ) {

    throw new Error(
      "Training/test split failed."
    );

  }


  const xTrainRaw =
    trainRows.map(
      row =>
        row.features
    );


  const yTrainValues =
    trainRows.map(
      row => [
        row.target
      ]
    );


  const xTestRaw =
    testRows.map(
      row =>
        row.features
    );


  const yTestValues =
    testRows.map(
      row =>
        row.target
    );


  // ========================================================
  // TRAIN-ONLY NORMALIZATION
  // ========================================================

  const {
    means,
    stds
  } =
    calculateStats(
      xTrainRaw
    );


  const xTrain =
    normalizeMatrix(
      xTrainRaw,
      means,
      stds
    );


  const xTest =
    normalizeMatrix(
      xTestRaw,
      means,
      stds
    );


  // ========================================================
  // TENSORS
  // ========================================================

  const xsTrain =
    tf.tensor2d(
      xTrain
    );


  const ysTrain =
    tf.tensor2d(
      yTrainValues
    );


  const xsTest =
    tf.tensor2d(
      xTest
    );


  const model =
    createModel(
      featureNames.length
    );


  let predictionTensor =
    null;


  try {

    // ======================================================
    // EPOCHS
    // ======================================================

    let epochs =
      Number(
        process.env.MODEL_EPOCHS ||
        30
      );


    if (
      !Number.isFinite(
        epochs
      )
    ) {

      epochs =
        30;

    }


    epochs =
      Math.max(
        1,

        Math.min(
          500,

          Math.floor(
            epochs
          )
        )
      );


    console.log(
      `Training samples: ${trainRows.length}`
    );


    console.log(
      `Test samples: ${testRows.length}`
    );


    console.log(
      `Features: ${featureNames.length}`
    );


    console.log(
      `Epochs: ${epochs}`
    );


    // ======================================================
    // TRAIN
    // ======================================================

    await model.fit(
      xsTrain,
      ysTrain,
      {

        epochs,

        batchSize:
          32,

        shuffle:
          false,

        validationSplit:
          trainRows.length >= 20
            ?
              0.1
            :
              0,

        verbose:
          1

      }
    );


    // ======================================================
    // TEST PREDICTIONS
    // ======================================================

    predictionTensor =
      model.predict(
        xsTest
      );


    const predictions =
      Array.from(
        await predictionTensor.data()
      );


    if (
      predictions.length !==
      yTestValues.length
    ) {

      throw new Error(
        "Model test prediction count does not match test target count."
      );

    }


    // ======================================================
    // METRICS
    // ======================================================

    let absoluteErrorSum =
      0;


    let squaredErrorSum =
      0;


    let correctDirections =
      0;


    for (
      let i = 0;
      i < predictions.length;
      i++
    ) {

      const predicted =
        predictions[i];


      const actual =
        yTestValues[i];


      const error =
        predicted -
        actual;


      absoluteErrorSum +=
        Math.abs(
          error
        );


      squaredErrorSum +=
        error *
        error;


      if (
        (
          predicted >= 0
        ) ===
        (
          actual >= 0
        )
      ) {

        correctDirections++;

      }

    }


    const mae =
      absoluteErrorSum /
      predictions.length;


    const rmse =
      Math.sqrt(
        squaredErrorSum /
        predictions.length
      );


    const directionalAccuracy =
      (
        correctDirections /
        predictions.length
      ) *
      100;


    // ======================================================
    // SAVE MODEL
    // ======================================================

    const modelDirectory =
      path.join(
        options.modelRoot || path.join(__dirname,"../models"),
        `${safeSymbol}-${variant}${modelSuffix(forecastDays)}`
      );


    await saveWeights(
      model,
      modelDirectory
    );


    const trainedUntil =
      trainingRows[
        trainingRows.length -
        1
      ].date;


    const metadata = {
      horizonDays:forecastDays,horizon:horizonKey(forecastDays),
      trainedTargetThrough: trainRows.at(-1)?.targetDate,
      mlRuntime: {...tf.stockRuntime,backend:tf.getBackend()},
      newsSource: includeOsint ? newsMap.newsSource : null,
      historicalNewsTraining: !!newsMap.historicalNewsTraining,
      newsAvailabilityLimit: newsMap.historicalNewsTraining ? "Retrospective publication dates; historical availability unverified. Prospective predictions require fresh live retrieval-dated news." : null,
      trainingSeeds: {layer1:1101,layer2:1102,output:1103,dropout:1104},
      trainedAt: new Date().toISOString(),
      epochs,

      symbol:
        safeSymbol,

      variant,

      featureNames,

      featureCount:
        featureNames.length,

      means,

      stds,

      trainedUntil,

      trainingSamples:
        trainRows.length,

      testSamples:
        testRows.length,

      mae,

      rmse,

      directionalAccuracy,

      featureEngineeringVersion:
        "leakage_safe_v1",

      osintAlignmentPolicy:
        includeOsint
          ?
            OSINT_ALIGNMENT_POLICY
          :
            null,

      sameDayOsintAllowed:
        false,

      researchNote:
        includeOsint
          ?
            "OSINT and SEC features use the latest stored record whose date is strictly earlier than the market feature date."
          :
            "Market-only model; no OSINT features are used.",

      createdAt:
        new Date()
          .toISOString()

    };


    fs.writeFileSync(
      path.join(
        modelDirectory,
        "metadata.json"
      ),

      JSON.stringify(
        metadata,
        null,
        2
      ),

      "utf8"
    );


    // ======================================================
    // SAVE MODEL RUN
    // ======================================================

    await pool.execute(
      `
      INSERT INTO model_runs
      (
        symbol,
        variant,
        trained_until,
        training_samples,
        test_samples,
        mae,
        rmse,
        directional_accuracy,
        feature_names
      )

      VALUES
      (
        ?,
        ?,
        ?,
        ?,
        ?,
        ?,
        ?,
        ?,
        ?
      )
      `,
      [
        safeSymbol,
        forecastDays===1?variant:variant+'_5d',
        trainedUntil,
        trainRows.length,
        testRows.length,
        mae,
        rmse,
        directionalAccuracy,

        JSON.stringify(
          featureNames
        )
      ]
    );


    console.log("");

    console.log(
      "TRAINING COMPLETED"
    );


    console.log(
      `MAE: ${mae.toFixed(6)}`
    );


    console.log(
      `RMSE: ${rmse.toFixed(6)}`
    );


    console.log(
      `Directional accuracy: ${directionalAccuracy.toFixed(2)}%`
    );


    if (
      includeOsint
    ) {

      console.log(
        `Leakage-safe OSINT policy: ${OSINT_ALIGNMENT_POLICY}`
      );

    }


    return {

      success:
        true,

      symbol:
        safeSymbol,

      variant,

      trainedUntil,

      trainingSamples:
        trainRows.length,

      testSamples:
        testRows.length,

      featureNames,

      featureEngineeringVersion:
        metadata.featureEngineeringVersion,

      osintAlignmentPolicy:
        metadata.osintAlignmentPolicy,

      metrics: {
        mae,
        rmse,
        directionalAccuracy
      },

      modelDirectory

    };

  } finally {

    xsTrain.dispose();

    ysTrain.dispose();

    xsTest.dispose();


    if (
      predictionTensor
    ) {

      predictionTensor.dispose();

    }


    model.dispose();

  }

}


// ==========================================================
// EXPORTS
// ==========================================================

module.exports = {

  trainModel,

  createModel,

  buildFeatureRows,

  loadHistory,

  loadNewsMap,

  loadSecMap,

  MARKET_FEATURE_NAMES,

  OSINT_FEATURE_NAMES,

  OSINT_ALIGNMENT_POLICY

};