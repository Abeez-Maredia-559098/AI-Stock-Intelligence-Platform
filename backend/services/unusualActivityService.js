const {
  pool
} = require("../database/db");


// ==========================================================
// HELPERS
// ==========================================================

function safeNumber(
  value,
  fallback = 0
) {
  const number =
    Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}


function round(
  value,
  digits = 4
) {
  const number =
    Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Number(
    number.toFixed(digits)
  );
}


function average(values) {

  if (!values.length) {
    return 0;
  }

  return (
    values.reduce(
      (sum, value) =>
        sum + value,
      0
    ) / values.length
  );
}


function standardDeviation(
  values
) {

  if (values.length < 2) {
    return 0;
  }

  const mean =
    average(values);

  const variance =
    average(
      values.map(
        value =>
          Math.pow(
            value - mean,
            2
          )
      )
    );

  return Math.sqrt(
    variance
  );
}


// ==========================================================
// LOAD MARKET HISTORY
// ==========================================================

async function loadMarketHistory(
  symbol
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        symbol,
        date,
        close,
        volume

      FROM stock_prices

      WHERE symbol = ?

      ORDER BY date DESC

      LIMIT 31
      `,
      [
        symbol
      ]
    );


  return rows
    .reverse()
    .map(
      row => ({
        symbol:
          row.symbol,

        date:
          String(
            row.date
          ).slice(
            0,
            10
          ),

        close:
          safeNumber(
            row.close
          ),

        volume:
          safeNumber(
            row.volume
          )
      })
    );
}


// ==========================================================
// LOAD NEWS FOR DATE
// ==========================================================

async function loadNewsForDate(
  symbol,
  date
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        date,
        avg_sentiment,
        article_count,
        positive_count,
        negative_count

      FROM news_daily

      WHERE
        symbol = ?
        AND date = ?

      LIMIT 1
      `,
      [
        symbol,
        date
      ]
    );


  if (!rows.length) {

    return {
      sentiment: 0,
      articleCount: 0,
      positiveCount: 0,
      negativeCount: 0
    };

  }


  return {

    sentiment:
      safeNumber(
        rows[0]
          .avg_sentiment
      ),

    articleCount:
      safeNumber(
        rows[0]
          .article_count
      ),

    positiveCount:
      safeNumber(
        rows[0]
          .positive_count
      ),

    negativeCount:
      safeNumber(
        rows[0]
          .negative_count
      )

  };
}


// ==========================================================
// NEWS ACTIVITY BASELINE
// ==========================================================

async function loadNewsBaseline(
  symbol,
  beforeDate
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        article_count

      FROM news_daily

      WHERE
        symbol = ?
        AND date < ?

      ORDER BY date DESC

      LIMIT 20
      `,
      [
        symbol,
        beforeDate
      ]
    );


  const counts =
    rows.map(
      row =>
        safeNumber(
          row.article_count
        )
    );


  return average(
    counts
  );
}


// ==========================================================
// ANALYZE UNUSUAL ACTIVITY
// ==========================================================

async function analyzeUnusualActivity(
  symbol
) {

  const safeSymbol =
    String(
      symbol || ""
    )
      .trim()
      .toUpperCase();


  if (!safeSymbol) {

    throw new Error(
      "Symbol is required."
    );

  }


  // ========================================================
  // MARKET DATA
  // ========================================================

  const history =
    await loadMarketHistory(
      safeSymbol
    );


  if (
    history.length < 22
  ) {

    throw new Error(
      `Not enough market history for ${safeSymbol}. Need at least 22 rows.`
    );

  }


  const latest =
    history[
      history.length - 1
    ];


  const previous =
    history[
      history.length - 2
    ];


  // ========================================================
  // CURRENT PRICE RETURN
  // ========================================================

  const priceReturnPct =
    previous.close !== 0
      ? (
          (
            latest.close -
            previous.close
          ) /
          previous.close
        ) * 100
      : 0;


  // ========================================================
  // HISTORICAL RETURNS
  // ========================================================

  const previousReturns = [];


  for (
    let i = 1;
    i <
    history.length - 1;
    i++
  ) {

    const current =
      history[i];

    const prior =
      history[
        i - 1
      ];


    if (
      prior.close !== 0
    ) {

      previousReturns.push(
        (
          (
            current.close -
            prior.close
          ) /
          prior.close
        ) * 100
      );

    }

  }


  const returnMean =
    average(
      previousReturns
    );


  const returnStd =
    standardDeviation(
      previousReturns
    );


  const priceZScore =
    returnStd > 0
      ? (
          priceReturnPct -
          returnMean
        ) /
        returnStd
      : 0;


  // ========================================================
  // RELATIVE VOLUME
  // ========================================================

  const previousVolumes =
    history
      .slice(
        -21,
        -1
      )
      .map(
        row =>
          row.volume
      )
      .filter(
        value =>
          value > 0
      );


  const averageVolume =
    average(
      previousVolumes
    );


  const relativeVolume =
    averageVolume > 0
      ? latest.volume /
        averageVolume
      : 0;


  // ========================================================
  // NEWS ACTIVITY
  // ========================================================

  const news =
    await loadNewsForDate(
      safeSymbol,
      latest.date
    );


  const baselineNews =
    await loadNewsBaseline(
      safeSymbol,
      latest.date
    );


  let newsActivityRatio =
    0;


  if (
    baselineNews > 0
  ) {

    newsActivityRatio =
      news.articleCount /
      baselineNews;

  } else if (
    news.articleCount > 0
  ) {

    newsActivityRatio =
      news.articleCount;

  }


  // ========================================================
  // RISK SCORE
  // ========================================================

  let riskScore =
    0;


  const flags = [];


  // --------------------------------------------------------
  // PRICE MOVE
  // --------------------------------------------------------

  if (
    Math.abs(
      priceZScore
    ) >= 2.5
  ) {

    riskScore +=
      35;


    flags.push(
      {
        code:
          "UNUSUAL_PRICE_MOVE",

        message:
          `Price movement is ${Math.abs(priceZScore).toFixed(2)} standard deviations from recent behavior.`
      }
    );

  }


  // --------------------------------------------------------
  // VOLUME SPIKE
  // --------------------------------------------------------

  if (
    relativeVolume >= 2.5
  ) {

    riskScore +=
      30;


    flags.push(
      {
        code:
          "UNUSUAL_VOLUME",

        message:
          `Trading volume is ${relativeVolume.toFixed(2)}Ã— the recent average.`
      }
    );

  }


  // --------------------------------------------------------
  // NEWS ACTIVITY SPIKE
  // --------------------------------------------------------

  if (
    news.articleCount >= 3 &&
    newsActivityRatio >= 3
  ) {

    riskScore +=
      20;


    flags.push(
      {
        code:
          "UNUSUAL_NEWS_ACTIVITY",

        message:
          `News activity is ${newsActivityRatio.toFixed(2)}Ã— its recent baseline.`
      }
    );

  }


  // --------------------------------------------------------
  // STRONG NEWS SENTIMENT
  // --------------------------------------------------------

  if (
    Math.abs(
      news.sentiment
    ) >= 0.5
  ) {

    riskScore +=
      15;


    flags.push(
      {
        code:
          "STRONG_NEWS_SENTIMENT",

        message:
          `News sentiment magnitude is ${Math.abs(news.sentiment).toFixed(2)}.`
      }
    );

  }


  riskScore =
    Math.min(
      riskScore,
      100
    );


  // ========================================================
  // RISK LEVEL
  // ========================================================

  let riskLevel =
    "LOW";


  if (
    riskScore >= 60
  ) {

    riskLevel =
      "ELEVATED";

  } else if (
    riskScore >= 30
  ) {

    riskLevel =
      "MODERATE";

  }


  if (!flags.length) {

    flags.push(
      {
        code:
          "NO_MAJOR_FLAG",

        message:
          "No unusual activity threshold was triggered."
      }
    );

  }


  // ========================================================
  // SAVE RESULT
  // ========================================================

  await pool.execute(
    `
    INSERT INTO risk_signals
    (
      symbol,
      date,
      price_return_pct,
      price_z_score,
      relative_volume,
      news_article_count,
      news_activity_ratio,
      news_sentiment,
      risk_score,
      risk_level,
      flags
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
      ?,
      ?,
      ?
    )

    ON CONFLICT DO UPDATE SET

      price_return_pct =
        excluded.price_return_pct,

      price_z_score =
        excluded.price_z_score,

      relative_volume =
        excluded.relative_volume,

      news_article_count =
        excluded.news_article_count,

      news_activity_ratio =
        excluded.news_activity_ratio,

      news_sentiment =
        excluded.news_sentiment,

      risk_score =
        excluded.risk_score,

      risk_level =
        excluded.risk_level,

      flags =
        excluded.flags,

      updated_at =
        CURRENT_TIMESTAMP
    `,
    [
      safeSymbol,
      latest.date,

      round(
        priceReturnPct,
        4
      ),

      round(
        priceZScore,
        4
      ),

      round(
        relativeVolume,
        4
      ),

      news.articleCount,

      round(
        newsActivityRatio,
        4
      ),

      round(
        news.sentiment,
        4
      ),

      riskScore,
      riskLevel,

      JSON.stringify(
        flags
      )
    ]
  );


  // ========================================================
  // RETURN
  // ========================================================

  return {

    symbol:
      safeSymbol,

    date:
      latest.date,

    market: {

      close:
        round(
          latest.close,
          4
        ),

      priceReturnPct:
        round(
          priceReturnPct,
          4
        ),

      priceZScore:
        round(
          priceZScore,
          4
        ),

      volume:
        latest.volume,

      averageVolume:
        round(
          averageVolume,
          2
        ),

      relativeVolume:
        round(
          relativeVolume,
          4
        )

    },

    news: {

      articleCount:
        news.articleCount,

      baselineArticleCount:
        round(
          baselineNews,
          4
        ),

      activityRatio:
        round(
          newsActivityRatio,
          4
        ),

      sentiment:
        round(
          news.sentiment,
          4
        ),

      positiveCount:
        news.positiveCount,

      negativeCount:
        news.negativeCount

    },

    risk: {

      score:
        riskScore,

      level:
        riskLevel,

      flags

    },

    interpretation:
      "This score identifies unusual combinations of market and public-news activity. It does not establish fraud, manipulation, or a pump-and-dump scheme."

  };

}


// ==========================================================
// GET RISK HISTORY
// ==========================================================

async function getRiskHistory(
  symbol,
  limit = 50
) {

  const safeSymbol =
    String(
      symbol || ""
    )
      .trim()
      .toUpperCase();


  const safeLimit =
    Math.max(
      1,
      Math.min(
        Number(limit) ||
        50,
        200
      )
    );


  const [rows] =
    await pool.execute(
      `
      SELECT
        id,
        symbol,
        date,
        price_return_pct,
        price_z_score,
        relative_volume,
        news_article_count,
        news_activity_ratio,
        news_sentiment,
        risk_score,
        risk_level,
        flags,
        created_at,
        updated_at

      FROM risk_signals

      WHERE symbol = ?

      ORDER BY
        date DESC,
        id DESC

      LIMIT ${safeLimit}
      `,
      [
        safeSymbol
      ]
    );


  return rows.map(
    row => {

      let flags = [];


      try {

        flags =
          typeof row.flags ===
          "string"
            ? JSON.parse(
                row.flags
              )
            : row.flags ||
              [];

      } catch {

        flags = [];

      }


      return {
        ...row,
        flags
      };

    }
  );

}


// ==========================================================
// EXPORTS
// ==========================================================

module.exports = {
  analyzeUnusualActivity,
  getRiskHistory
};