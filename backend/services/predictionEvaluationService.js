const {
  pool
} = require("../database/db");


function toNumber(
  value
) {

  const number =
    Number(value);


  return Number.isFinite(number)
    ? number
    : null;
}


async function evaluatePrediction(
  prediction
) {

  const symbol =
    prediction.symbol;


  const asOfDate =
    prediction.as_of_date;


  const [baseRows] =
    await pool.execute(
      `
      SELECT
        date,
        close

      FROM stock_prices

      WHERE symbol = ?
      AND date = ?

      LIMIT 1
      `,
      [symbol,asOfDate]
    );


  if (!baseRows.length) {

    return {
      updated: false,
      reason:
        "Prediction-date close is missing."
    };

  }


  const baseClose = await require("./forecastArchive").base(prediction.id, toNumber(baseRows[0].close));


  const days=prediction.horizon==='five_trading_days'?5:1;
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
  const today=`${parts.year}-${parts.month}-${parts.day}`;
  let nextRows;
  if(days===5){
    const [history]=await pool.execute('SELECT date,close FROM stock_prices WHERE symbol=? AND date>? AND (date<? OR (date=? AND ?>=18)) ORDER BY date',[symbol,asOfDate,today,today,Number(parts.hour)]);
    const through=Number(parts.hour)>=18?today:new Date(Date.parse(today)-86400000).toISOString().slice(0,10);
    const quality=require('./marketSessions').checkHorizon(asOfDate,history,through,5);
    if(quality.status!=='ready')return {updated:false,predictionId:prediction.id,reason:quality.status==='missing_sessions'?'Missing trading-session prices: '+quality.missing.join(', '):quality.reason||'Five-session outcome not available yet.',quality};
    nextRows=history.filter(row=>row.date===quality.targetDate);
  }else [nextRows]=await pool.execute(`SELECT date,close FROM stock_prices WHERE symbol=? AND date>? AND (date<? OR (date=? AND ?>=18)) ORDER BY date ASC LIMIT 1`,[symbol,asOfDate,today,today,Number(parts.hour)]);


  if (!nextRows.length) {

    return {
      updated: false,
      reason:
        "The full forecast horizon is not available yet."
    };

  }


  const actualClose =
    toNumber(
      nextRows[0].close
    );


  if (
    baseClose === null ||
    actualClose === null ||
    baseClose <= 0
  ) {

    return {
      updated: false,
      reason:
        "Invalid closing-price data."
    };

  }


  const actualReturnPct =
    (
      (
        actualClose -
        baseClose
      ) /
      baseClose
    ) *
    100;

  await pool.execute('INSERT INTO prediction_outcomes(prediction_id,date,base_close,actual_close) VALUES(?,?,?,?) ON CONFLICT(prediction_id) DO NOTHING',[prediction.id,nextRows[0].date,baseClose,actualClose]);


  const predictedReturnPct =
    Number(
      prediction
        .predicted_return_pct
    );


  const predictedDirection =
    predictedReturnPct >= 0
      ?
      "UP"
      :
      "DOWN";


  const actualDirection =
    actualReturnPct >= 0
      ?
      "UP"
      :
      "DOWN";


  const directionCorrect =
    predictedDirection ===
    actualDirection;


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

      directionCorrect
        ? 1
        : 0,

      prediction.id
    ]
  );


  return {

    updated: true,

    predictionId:
      prediction.id,

    symbol,

    variant:
      prediction.variant,

    asOfDate,

    nextTradingDay:
      nextRows[0].date,

    predictedReturnPct,

    predictedDirection,

    actualClose,

    actualReturnPct,

    actualDirection,

    directionCorrect

  };
}


async function evaluatePendingPredictions(symbol = null,filter = {}) {

  const [predictions] =
    await pool.query(
      `
      SELECT
        id,
        symbol,
        variant,
        as_of_date,
        horizon,
        predicted_return_pct,
        predicted_price

      FROM predictions

      WHERE actual_close IS NULL AND (? IS NULL OR symbol = ?) AND (? IS NULL OR variant=?) AND (? IS NULL OR horizon=?)

      ORDER BY
        as_of_date ASC
      `, [symbol,symbol,filter.variant||null,filter.variant||null,filter.horizon||null,filter.horizon||null]
    );


  const results = [];


  for (
    const prediction
    of predictions
  ) {

    try {

      results.push(
        await evaluatePrediction(
          prediction
        )
      );

    }

    catch (error) {

      results.push({

        updated: false,

        predictionId:
          prediction.id,

        symbol:
          prediction.symbol,

        reason:
          error.message

      });

    }

  }


  const evaluated =
    results.filter(
      result =>
        result.updated
    ).length;


  return {

    pendingFound:
      predictions.length,

    evaluated,

    waiting:
      predictions.length -
      evaluated,

    results

  };
}


async function getPredictionHistory(
  symbol
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        id,
        symbol,
        variant,
        as_of_date,
        horizon,
        predicted_return_pct,
        predicted_price,
        actual_return_pct,
        actual_close,
        direction_correct,
        created_at,
        evaluated_at

      FROM predictions

      WHERE symbol = ?

      ORDER BY
        as_of_date DESC
      `,
      [
        symbol
      ]
    );


  return rows;
}


async function getPredictionPerformance(
  symbol,
  variant = "market"
) {

  const [rows] =
    await pool.execute(
      `
      SELECT

        COUNT(*) AS total_evaluated,

        SUM(
          CASE
            WHEN direction_correct = 1
            THEN 1
            ELSE 0
          END
        ) AS correct_directions,

        AVG(
          ABS(
            predicted_return_pct -
            actual_return_pct
          )
        ) AS mae,

        SQRT(
          AVG(
            POWER(
              predicted_return_pct -
              actual_return_pct,
              2
            )
          )
        ) AS rmse

      FROM predictions

      WHERE symbol = ?

      AND variant = ?
      AND horizon = 'next_trading_day'

      AND actual_return_pct
          IS NOT NULL
      `,
      [
        symbol,
        variant
      ]
    );


  const row =
    rows[0];


  const total =
    Number(
      row.total_evaluated ||
      0
    );


  const correct =
    Number(
      row.correct_directions ||
      0
    );


  return {

    symbol,

    variant,

    totalEvaluated:
      total,

    correctDirections:
      correct,

    directionalAccuracy:
      total > 0
        ?
        (
          correct /
          total
        ) *
        100
        :
        null,

    mae:
      row.mae === null
        ?
        null
        :
        Number(
          row.mae
        ),

    rmse:
      row.rmse === null
        ?
        null
        :
        Number(
          row.rmse
        )

  };
}


module.exports = {

  evaluatePrediction,

  evaluatePendingPredictions,

  getPredictionHistory,

  getPredictionPerformance

};
