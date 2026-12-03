const {validateTrade,invalid}=require('./portfolioValidation');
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
    number.toFixed(
      digits
    )
  );

}


// ==========================================================
// NORMALIZE HOLDING
// ==========================================================

function normalizeHolding(
  holding
) {

  const symbol =
    String(
      holding?.symbol ??
      holding?.ticker ??
      ""
    )
      .trim()
      .toUpperCase();


  const shares =
    safeNumber(
      holding?.shares ??
      holding?.quantity ??
      holding?.qty ??
      holding?.units
    );


  const avgPrice =
    safeNumber(
      holding?.avgPrice ??
      holding?.averageBuyPrice ??
      holding?.average_buy_price ??
      holding?.avg_buy_price ??
      holding?.avg_price ??
      holding?.purchasePrice ??
      holding?.purchase_price
    );


  return {
    symbol,
    shares,
    avgPrice
  };

}


// ==========================================================
// VALIDATE HOLDINGS
// ==========================================================

function normalizeHoldings(
  holdings
) {

  if (
    !Array.isArray(holdings)
  ) {

    throw new Error(
      "holdings must be an array."
    );

  }


  const normalized =
    holdings
      .map(
        normalizeHolding
      )
      .filter(
        holding =>
          holding.symbol &&
          holding.shares > 0
      );


  if (
    !normalized.length
  ) {

    throw new Error(
      "No valid portfolio holdings were provided."
    );

  }


  return normalized;

}


// ==========================================================
// GET COMPANY INFORMATION
// ==========================================================

async function getCompanyInfo(
  symbol
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        symbol,
        company,
        sector,
        sub_industry

      FROM companies

      WHERE symbol = ?

      LIMIT 1
      `,
      [
        symbol
      ]
    );


  return rows[0] || null;

}


// ==========================================================
// GET LATEST HISTORICAL PRICE
// ==========================================================

async function getLatestHistoricalPrice(
  symbol
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        symbol,
        date,
        close,
        source

      FROM stock_prices

      WHERE symbol = ?

      ORDER BY date DESC

      LIMIT 1
      `,
      [
        symbol
      ]
    );


  if (
    !rows.length
  ) {

    return null;

  }


  return {
    symbol:
      rows[0].symbol,

    date:
      String(
        rows[0].date
      ).slice(
        0,
        10
      ),

    price:
      safeNumber(
        rows[0].close
      ),

    source:
      rows[0].source ||
      "stock_prices"
  };

}


// ==========================================================
// GET LATEST STORED LIVE QUOTE
// ==========================================================

async function getLatestLivePrice(
  symbol
) {

  const [rows] =
    await pool.execute(
      `
      SELECT
        symbol,
        observed_at,
        price,
        source

      FROM live_quotes

      WHERE symbol = ?

      ORDER BY observed_at DESC

      LIMIT 1
      `,
      [
        symbol
      ]
    );


  if (
    !rows.length
  ) {

    return null;

  }


  return {
    symbol:
      rows[0].symbol,

    observedAt:
      rows[0].observed_at,

    price:
      safeNumber(
        rows[0].price
      ),

    source:
      rows[0].source ||
      "live_quotes"
  };

}


// ==========================================================
// DETERMINE CURRENT PRICE
// ==========================================================

async function getMarketSnapshot(
  symbol
) {

  const [
    historical,
    live,
    company
  ] =
    await Promise.all(
      [
        getLatestHistoricalPrice(
          symbol
        ),

        getLatestLivePrice(
          symbol
        ),

        getCompanyInfo(
          symbol
        )
      ]
    );


  if (
    !historical &&
    !live
  ) {

    throw new Error(
      `No market price found for ${symbol}.`
    );

  }


  let currentPrice =
    historical?.price ??
    live?.price ??
    0;


  let priceSource =
    historical?.source ||
    "historical";


  let priceDate =
    historical?.date ||
    null;


  // --------------------------------------------------------
  // Prefer live quote only when reasonably fresh
  // --------------------------------------------------------

  if (
    live &&
    live.price > 0
  ) {

    const observed =
      new Date(
        live.observedAt
      );


    const ageHours =
      (
        Date.now() -
        observed.getTime()
      ) /
      3600000;


    if (
      Number.isFinite(ageHours) &&
      ageHours <= 24
    ) {

      currentPrice =
        live.price;

      priceSource =
        live.source ||
        "live_quotes";

      priceDate =
        live.observedAt;

    }

  }


  return {
    symbol,

    currentPrice,

    priceSource,

    priceDate,

    company:
      company?.company ||
      symbol,

    sector:
      company?.sector ||
      "Unknown",

    subIndustry:
      company?.sub_industry ||
      null
  };

}


// ==========================================================
// PORTFOLIO ANALYSIS
// ==========================================================

async function analyzePortfolio(
  holdingsInput
) {

  const holdings =
    normalizeHoldings(
      holdingsInput
    );


  const positions = [];


  // ========================================================
  // BUILD EACH POSITION
  // ========================================================

  for (
    const holding of holdings
  ) {

    const market =
      await getMarketSnapshot(
        holding.symbol
      );


    const costBasis =
      holding.shares *
      holding.avgPrice;


    const currentValue =
      holding.shares *
      market.currentPrice;


    const profitLoss =
      currentValue -
      costBasis;


    const returnPct =
      costBasis > 0
        ? (
            profitLoss /
            costBasis
          ) * 100
        : 0;


    positions.push({
      symbol:
        holding.symbol,

      company:
        market.company,

      sector:
        market.sector,

      subIndustry:
        market.subIndustry,

      shares:
        holding.shares,

      avgPrice:
        round(
          holding.avgPrice,
          4
        ),

      currentPrice:
        round(
          market.currentPrice,
          4
        ),

      costBasis:
        round(
          costBasis,
          2
        ),

      currentValue:
        round(
          currentValue,
          2
        ),

      profitLoss:
        round(
          profitLoss,
          2
        ),

      returnPct:
        round(
          returnPct,
          4
        ),

      priceSource:
        market.priceSource,

      priceDate:
        market.priceDate
    });

  }


  // ========================================================
  // TOTALS
  // ========================================================

  const totalValue =
    positions.reduce(
      (
        total,
        position
      ) =>
        total +
        position.currentValue,
      0
    );


  const totalCost =
    positions.reduce(
      (
        total,
        position
      ) =>
        total +
        position.costBasis,
      0
    );


  const profitLoss =
    totalValue -
    totalCost;


  const returnPct =
    totalCost > 0
      ? (
          profitLoss /
          totalCost
        ) * 100
      : 0;


  // ========================================================
  // POSITION WEIGHTS
  // ========================================================

  for (
    const position of positions
  ) {

    position.weightPct =
      totalValue > 0
        ? round(
            (
              position.currentValue /
              totalValue
            ) * 100,
            4
          )
        : 0;

  }


  // ========================================================
  // HHI
  //
  // Weight expressed as decimal:
  // 50% = 0.50
  //
  // HHI = sum(weight ^ 2)
  // ========================================================

  const hhi =
    positions.reduce(
      (
        total,
        position
      ) => {

        const weight =
          position.weightPct /
          100;


        return (
          total +
          weight * weight
        );

      },
      0
    );


  const effectiveHoldings =
    hhi > 0
      ? 1 / hhi
      : 0;


  // ========================================================
  // SECTOR ALLOCATION
  // ========================================================

  const sectorMap =
    new Map();


  for (
    const position of positions
  ) {

    const sector =
      position.sector ||
      "Unknown";


    const existing =
      sectorMap.get(
        sector
      ) || 0;


    sectorMap.set(
      sector,
      existing +
      position.currentValue
    );

  }


  const sectorAllocation =
    Array.from(
      sectorMap.entries()
    )
      .map(
        (
          [
            sector,
            value
          ]
        ) => ({

          sector,

          value:
            round(
              value,
              2
            ),

          weightPct:
            totalValue > 0
              ? round(
                  (
                    value /
                    totalValue
                  ) * 100,
                  4
                )
              : 0

        })
      )
      .sort(
        (
          a,
          b
        ) =>
          b.weightPct -
          a.weightPct
      );


  // ========================================================
  // FINDINGS
  // ========================================================

  const findings = [];


  // Position concentration
  for (
    const position of positions
  ) {

    if (
      position.weightPct > 30
    ) {

      findings.push(
        {
          type:
            "POSITION_CONCENTRATION",

          severity:
            "warning",

          symbol:
            position.symbol,

          message:
            `${position.symbol} represents ${position.weightPct.toFixed(2)}% of the portfolio, above the 30% concentration threshold.`
        }
      );

    }

  }


  // Sector concentration
  for (
    const sector of
    sectorAllocation
  ) {

    if (
      sector.weightPct > 50
    ) {

      findings.push(
        {
          type:
            "SECTOR_CONCENTRATION",

          severity:
            "warning",

          sector:
            sector.sector,

          message:
            `${sector.sector} represents ${sector.weightPct.toFixed(2)}% of the portfolio, above the 50% sector concentration threshold.`
        }
      );

    }

  }


  // Diversification
  if (
    effectiveHoldings < 5
  ) {

    findings.push(
      {
        type:
          "LOW_DIVERSIFICATION",

        severity:
          "info",

        message:
          `Effective holdings are ${effectiveHoldings.toFixed(2)}, indicating that portfolio exposure is concentrated in fewer than five equally weighted positions.`
      }
    );

  }


  if (
    !findings.length
  ) {

    findings.push(
      {
        type:
          "NO_MAJOR_CONCENTRATION_FLAG",

        severity:
          "info",

        message:
          "No portfolio concentration threshold was triggered by the current rules."
      }
    );

  }


  // ========================================================
  // RETURN CONSISTENT RESPONSE
  // ========================================================

  return {

    summary: {

      holdingsCount:
        positions.length,

      totalValue:
        round(
          totalValue,
          2
        ),

      totalCost:
        round(
          totalCost,
          2
        ),

      profitLoss:
        round(
          profitLoss,
          2
        ),

      returnPct:
        round(
          returnPct,
          4
        ),

      hhi:
        round(
          hhi,
          6
        ),

      effectiveHoldings:
        round(
          effectiveHoldings,
          4
        )

    },

    holdings:
      positions,

    sectorAllocation,

    findings

  };

}


// ==========================================================
// SIMULATE PORTFOLIO
// ==========================================================

async function simulatePortfolio(
  holdingsInput,
  tradeInput
) {

  const holdings =
    normalizeHoldings(
      holdingsInput
    );


  const {action,symbol,shares}=validateTrade(tradeInput);
  const [known]=await pool.execute('SELECT symbol FROM companies WHERE symbol=? LIMIT 1',[symbol]);
  if(!known.length)throw invalid('Stock symbol '+symbol+' is not in the stored company list. Choose an imported stock.');

  // ========================================================
  // ORIGINAL PORTFOLIO
  // ========================================================

  const before =
    await analyzePortfolio(
      holdings
    );


  const modified =
    holdings.map(
      holding => ({
        ...holding
      })
    );


  const existingIndex =
    modified.findIndex(
      holding =>
        holding.symbol ===
        symbol
    );


  // ========================================================
  // GET CURRENT PRICE OF TRADE SYMBOL
  // ========================================================

  const market =
    await getMarketSnapshot(
      symbol
    );


  const tradePrice =
    market.currentPrice;


  // ========================================================
  // BUY
  // ========================================================

  if (
    action === "BUY"
  ) {

    if (
      existingIndex >= 0
    ) {

      const existing =
        modified[
          existingIndex
        ];


      const oldCost =
        existing.shares *
        existing.avgPrice;


      const addedCost =
        shares *
        tradePrice;


      const newShares =
        existing.shares +
        shares;


      const newAveragePrice =
        newShares > 0
          ? (
              oldCost +
              addedCost
            ) /
            newShares
          : 0;


      modified[
        existingIndex
      ] = {

        symbol,

        shares:
          newShares,

        avgPrice:
          newAveragePrice

      };

    } else {

      modified.push(
        {
          symbol,

          shares,

          avgPrice:
            tradePrice
        }
      );

    }

  }


  // ========================================================
  // SELL
  // ========================================================

  if (
    action === "SELL"
  ) {

    if (
      existingIndex === -1
    ) {

      throw new Error(
        `Cannot sell ${symbol}. It is not in the portfolio.`
      );

    }


    const existing =
      modified[
        existingIndex
      ];


    if (
      shares >
      existing.shares
    ) {

      throw new Error(
        `Cannot sell ${shares} shares of ${symbol}. Portfolio only contains ${existing.shares}.`
      );

    }


    const remainingShares =
      existing.shares -
      shares;


    if (
      remainingShares <= 0
    ) {

      modified.splice(
        existingIndex,
        1
      );

    } else {

      modified[
        existingIndex
      ] = {

        ...existing,

        shares:
          remainingShares

      };

    }

  }


  if (
    !modified.length
  ) {

    throw new Error(
      "Simulation would leave the portfolio empty."
    );

  }


  // ========================================================
  // AFTER PORTFOLIO
  // ========================================================

  const after =
    await analyzePortfolio(
      modified
    );


  // ========================================================
  // RETURN
  // ========================================================

  return {

    trade: {

      action,

      symbol,

      shares,

      assumedPrice:
        round(
          tradePrice,
          4
        ),

      estimatedTradeValue:
        round(
          tradePrice *
          shares,
          2
        )

    },

    before,

    after,

    changes: {

      totalValue:
        round(
          after.summary.totalValue -
          before.summary.totalValue,
          2
        ),

      hhi:
        round(
          after.summary.hhi -
          before.summary.hhi,
          6
        ),

      effectiveHoldings:
        round(
          after.summary.effectiveHoldings -
          before.summary.effectiveHoldings,
          4
        )

    }

  };

}


// ==========================================================
// EXPORTS
// ==========================================================

module.exports = {
  analyzePortfolio,
  simulatePortfolio
};