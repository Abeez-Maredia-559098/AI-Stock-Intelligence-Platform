// backend/services/featureEngineering.js

const MARKET_FEATURE_NAMES = [
  "return_1d_pct",
  "return_5d_pct",
  "sma_5_gap_pct",
  "sma_20_gap_pct",
  "volatility_10d",
  "volume_ratio_20d",
  "daily_range_pct"
];

const OSINT_FEATURE_NAMES = [
  "news_sentiment",
  "news_article_count_log",
  "news_positive_ratio",
  "news_negative_ratio",
  "sec_filing_count_log",
  "sec_8k_count",
  "sec_10q_count",
  "sec_10k_count"
];

// news_daily and sec_daily currently store dates, not trustworthy
// intraday publication/acceptance timestamps. Therefore Model B only
// uses OSINT whose stored date is STRICTLY BEFORE the market date.
const OSINT_ALIGNMENT_POLICY =
  "strict_prior_date_latest_available_v1";


function toNumber(value) {

  const n =
    Number(value);

  return Number.isFinite(n)
    ? n
    : null;
}


function numberOrZero(value) {

  const n =
    Number(value);

  return Number.isFinite(n)
    ? n
    : 0;
}


function average(values) {

  if (!values.length) {

    return 0;

  }


  return values.reduce(
    (
      sum,
      value
    ) =>
      sum + value,
    0
  ) / values.length;
}


function standardDeviation(values) {

  if (
    values.length < 2
  ) {

    return 0;

  }


  const mean =
    average(values);


  const variance =
    average(
      values.map(
        value =>
          (
            value -
            mean
          ) ** 2
      )
    );


  return Math.sqrt(
    variance
  );
}


function getDateKey(value) {

  if (!value) {

    return null;

  }


  if (
    typeof value ===
    "string"
  ) {

    return value.slice(
      0,
      10
    );

  }


  const date =
    new Date(value);


  if (
    Number.isNaN(
      date.getTime()
    )
  ) {

    return null;

  }


  return date
    .toISOString()
    .slice(
      0,
      10
    );
}


// ==========================================================
// PREPARE OSINT MAP
// ==========================================================

function prepareMapEntries(
  map
) {

  if (
    !(map instanceof Map)
  ) {

    return [];

  }


  return Array
    .from(
      map.entries()
    )
    .map(
      (
        [
          date,
          value
        ]
      ) => ({
        date:
          getDateKey(
            date
          ),

        value
      })
    )
    .filter(
      item =>
        item.date
    )
    .sort(
      (
        a,
        b
      ) =>
        a.date.localeCompare(
          b.date
        )
    );
}


// ==========================================================
// FIND LATEST PRIOR OSINT
// ==========================================================
//
// IMPORTANT:
//
// market date = 2026-09-21
//
// allowed:
//   2026-09-20
//   2026-09-19
//
// not allowed:
//   2026-09-21
//   2026-09-22
//
// ==========================================================

function findLatestPriorEntry(
  sortedEntries,
  marketDate
) {

  if (
    !marketDate ||
    !sortedEntries.length
  ) {

    return null;

  }


  let low = 0;

  let high =
    sortedEntries.length - 1;

  let answer =
    null;


  while (
    low <= high
  ) {

    const middle =
      Math.floor(
        (
          low +
          high
        ) /
        2
      );


    const candidate =
      sortedEntries[
        middle
      ];


    if (
      candidate.date <
      marketDate
    ) {

      answer =
        candidate;

      low =
        middle + 1;

    } else {

      high =
        middle - 1;

    }

  }


  return answer;
}


// ==========================================================
// BUILD FEATURE ROWS
// ==========================================================

function buildFeatureRows(
  historyRows,
  options = {}
) {

  const includeOsint =
    Boolean(
      options.includeOsint
    );


  // newsMap is the standard name.
  // osintMap remains supported for compatibility.
  const newsMap =
    options.newsMap ||
    options.osintMap ||
    new Map();


  const secMap =
    options.secMap ||
    new Map();


  const newsEntries =
    includeOsint
      ?
        prepareMapEntries(
          newsMap
        )
      :
        [];


  const secEntries =
    includeOsint
      ?
        prepareMapEntries(
          secMap
        )
      :
        [];


  const history =
    (
      Array.isArray(
        historyRows
      )
        ?
          historyRows
        :
          []
    ).map(
      row => ({

        date:
          getDateKey(
            row.date
          ),

        open:
          toNumber(
            row.open
          ),

        high:
          toNumber(
            row.high
          ),

        low:
          toNumber(
            row.low
          ),

        close:
          toNumber(
            row.close
          ),

        volume:
          toNumber(
            row.volume
          )

      })
    );


  const rows =
    [];


  for (
    let i = 20;
    i < history.length;
    i++
  ) {

    const current =
      history[i];


    const previous =
      history[
        i - 1
      ];


    const fiveAgo =
      history[
        i - 5
      ];


    if (
      !current?.date ||
      current.close === null ||
      previous?.close === null ||
      fiveAgo?.close === null ||
      current.close <= 0 ||
      previous.close <= 0 ||
      fiveAgo.close <= 0
    ) {

      continue;

    }


    // ======================================================
    // RETURN 1 DAY
    // ======================================================

    const return1 =
      (
        (
          current.close -
          previous.close
        ) /
        previous.close
      ) *
      100;


    // ======================================================
    // RETURN 5 DAYS
    // ======================================================

    const return5 =
      (
        (
          current.close -
          fiveAgo.close
        ) /
        fiveAgo.close
      ) *
      100;


    // ======================================================
    // SMA 5
    // ======================================================

    const closes5 =
      history
        .slice(
          i - 4,
          i + 1
        )
        .map(
          row =>
            row.close
        );


    // ======================================================
    // SMA 20
    // ======================================================

    const closes20 =
      history
        .slice(
          i - 19,
          i + 1
        )
        .map(
          row =>
            row.close
        );


    if (
      closes5.some(
        value =>
          value === null
      ) ||
      closes20.some(
        value =>
          value === null
      )
    ) {

      continue;

    }


    const sma5 =
      average(
        closes5
      );


    const sma20 =
      average(
        closes20
      );


    if (
      sma5 <= 0 ||
      sma20 <= 0
    ) {

      continue;

    }


    const sma5Gap =
      (
        (
          current.close -
          sma5
        ) /
        sma5
      ) *
      100;


    const sma20Gap =
      (
        (
          current.close -
          sma20
        ) /
        sma20
      ) *
      100;


    // ======================================================
    // VOLATILITY 10 DAYS
    // ======================================================

    const returns10 =
      [];


    for (
      let j = i - 9;
      j <= i;
      j++
    ) {

      const day =
        history[j];


      const dayBefore =
        history[
          j - 1
        ];


      if (
        day?.close !== null &&
        dayBefore?.close !== null &&
        dayBefore.close > 0
      ) {

        returns10.push(
          (
            (
              day.close -
              dayBefore.close
            ) /
            dayBefore.close
          ) *
          100
        );

      }

    }


    const volatility10 =
      standardDeviation(
        returns10
      );


    // ======================================================
    // RELATIVE VOLUME
    // ======================================================
    //
    // Use previous 20 trading days.
    // Current day's volume is NOT included in its own baseline.
    // ======================================================

    const previousVolumes =
      history
        .slice(
          i - 20,
          i
        )
        .map(
          row =>
            row.volume
        )
        .filter(
          value =>
            value !== null &&
            value > 0
        );


    const averageVolume =
      average(
        previousVolumes
      );


    const volumeRatio =
      (
        current.volume !==
        null &&
        current.volume >= 0 &&
        averageVolume > 0
      )
        ?
          current.volume /
          averageVolume
        :
          1;


    // ======================================================
    // DAILY RANGE
    // ======================================================

    const dailyRange =
      (
        current.high !==
        null &&
        current.low !==
        null &&
        current.close > 0
      )
        ?
          (
            (
              current.high -
              current.low
            ) /
            current.close
          ) *
          100
        :
          0;


    const features = [

      return1,

      return5,

      sma5Gap,

      sma20Gap,

      volatility10,

      volumeRatio,

      dailyRange

    ];


    let newsDateUsed =
      null;


    let secDateUsed =
      null;


    // ======================================================
    // LEAKAGE-SAFE OSINT
    // ======================================================

    if (
      includeOsint
    ) {

      const newsEntry =
        findLatestPriorEntry(
          newsEntries,
          current.date
        );


      const secEntry =
        findLatestPriorEntry(
          secEntries,
          current.date
        );


      newsDateUsed =
        newsEntry?.date ||
        null;


      secDateUsed =
        secEntry?.date ||
        null;


      const news =
        newsEntry?.value ||
        {};


      const sec =
        secEntry?.value ||
        {};


      const articleCount =
        Math.max(
          0,

          numberOrZero(
            news.articleCount ??
            news.article_count
          )
        );


      const positiveCount =
        Math.max(
          0,

          numberOrZero(
            news.positiveCount ??
            news.positive_count
          )
        );


      const negativeCount =
        Math.max(
          0,

          numberOrZero(
            news.negativeCount ??
            news.negative_count
          )
        );


      const positiveRatio =
        articleCount > 0
          ?
            Math.min(
              1,

              positiveCount /
              articleCount
            )
          :
            0;


      const negativeRatio =
        articleCount > 0
          ?
            Math.min(
              1,

              negativeCount /
              articleCount
            )
          :
            0;


      const filingCount =
        Math.max(
          0,

          numberOrZero(
            sec.filingCount ??
            sec.filing_count
          )
        );


      features.push(

        numberOrZero(
          news.sentiment ??
          news.avg_sentiment
        ),

        Math.log1p(
          articleCount
        ),

        positiveRatio,

        negativeRatio,

        Math.log1p(
          filingCount
        ),

        Math.max(
          0,

          numberOrZero(
            sec.form8k ??
            sec.form_8k_count
          )
        ),

        Math.max(
          0,

          numberOrZero(
            sec.form10q ??
            sec.form_10q_count
          )
        ),

        Math.max(
          0,

          numberOrZero(
            sec.form10k ??
            sec.form_10k_count
          )
        )

      );

    }


    // ======================================================
    // TARGET = NEXT TRADING DAY RETURN
    // ======================================================

    const next =
      history[
        i + 1
      ];


    let target =
      null;


    if (
      next?.close !== null &&
      next?.close > 0
    ) {

      target =
        (
          (
            next.close -
            current.close
          ) /
          current.close
        ) *
        100;

    }


    // ======================================================
    // SAVE FEATURE ROW
    // ======================================================

    if (
      features.every(
        Number.isFinite
      )
    ) {

      rows.push({

        date:
          current.date,

        close:
          current.close,

        features,

        target:
          Number.isFinite(
            target
          )
            ?
              target
            :
              null,

        newsDateUsed,

        secDateUsed,

        osintAlignmentPolicy:
          includeOsint
            ?
              OSINT_ALIGNMENT_POLICY
            :
              null

      });

    }

  }


  return rows;
}


// ==========================================================
// EXPORTS
// ==========================================================

module.exports = {

  buildFeatureRows,

  MARKET_FEATURE_NAMES,

  OSINT_FEATURE_NAMES,

  OSINT_ALIGNMENT_POLICY,

  getDateKey,

  findLatestPriorEntry

};