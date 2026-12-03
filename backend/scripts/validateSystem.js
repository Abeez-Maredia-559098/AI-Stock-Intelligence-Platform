require("dotenv").config();

const BASE_URL =
  `http://127.0.0.1:${process.env.PORT || 3001}`;

const SYMBOL =
  (
    process.env.PIPELINE_SYMBOLS ||
    "AAPL"
  )
    .split(",")[0]
    .trim()
    .toUpperCase();


// ==========================================================
// COLORS
// ==========================================================

const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const CYAN = "\x1b[36m";
const RESET = "\x1b[0m";


// ==========================================================
// TEST RESULT STORAGE
// ==========================================================

const results = [];


// ==========================================================
// REQUEST
// ==========================================================

async function request(
  method,
  path,
  body = null
) {

  const options = {
    method,
    headers: {}
  };


  if (body !== null) {

    options.headers[
      "Content-Type"
    ] =
      "application/json";

    options.body =
      JSON.stringify(body);

  }


  const response =
    await fetch(
      `${BASE_URL}${path}`,
      options
    );


  const text =
    await response.text();


  let data = null;


  try {

    data =
      text
        ? JSON.parse(text)
        : null;

  } catch {

    data = text;

  }


  if (!response.ok) {

    const message =
      data?.error ||
      data?.message ||
      text ||
      `HTTP ${response.status}`;


    throw new Error(
      `${response.status} ${message}`
    );

  }


  return data;

}


// ==========================================================
// RUN TEST
// ==========================================================

async function test(
  name,
  fn
) {

  process.stdout.write(
    `${name} ... `
  );


  try {

    const value =
      await fn();


    console.log(
      `${GREEN}PASS${RESET}`
    );


    results.push({
      name,
      success: true,
      value
    });


    return value;

  } catch (error) {

    console.log(
      `${RED}FAIL${RESET}`
    );


    console.log(
      `   ${error.message}`
    );


    results.push({
      name,
      success: false,
      error: error.message
    });


    return null;

  }

}


// ==========================================================
// MAIN
// ==========================================================

async function main() {

  console.log("");
  console.log(
    "=============================================="
  );

  console.log(
    `${CYAN}STOCK INTELLIGENCE SYSTEM VALIDATION${RESET}`
  );

  console.log(
    "=============================================="
  );

  console.log(
    `Backend: ${BASE_URL}`
  );

  console.log(
    `Symbol:  ${SYMBOL}`
  );

  console.log(
    "=============================================="
  );

  console.log("");


  // ========================================================
  // 1. BACKEND HEALTH
  // ========================================================

  await test(
    "1. Backend health",
    async () => {

      const data =
        await request(
          "GET",
          "/api/health"
        );


      if (
        data?.ok !== true
      ) {

        throw new Error(
          "Backend health did not return ok=true."
        );

      }


      return data;

    }
  );


  // ========================================================
  // 2. DATA STATUS
  // ========================================================

  await test(
    "2. Data pipeline status",
    async () =>
      request(
        "GET",
        "/api/data/status"
      )
  );


  // ========================================================
  // 3. HISTORICAL MARKET DATA
  // ========================================================

  await test(
    "3. Historical market data",
    async () => {

      const data =
        await request(
          "GET",
          `/api/stocks/${SYMBOL}/history?period=1Y`
        );


      const rows =
        Array.isArray(data)
          ? data
          : data?.history ||
            data?.data ||
            data?.rows ||
            [];


      if (
        !Array.isArray(rows) ||
        rows.length === 0
      ) {

        throw new Error(
          "No historical rows returned."
        );

      }


      console.log(
        `   Historical rows: ${rows.length}`
      );


      return data;

    }
  );


  // ========================================================
  // 4. STORED LIVE QUOTE
  // ========================================================

  await test(
    "4. Stored live quote",
    async () =>
      request(
        "GET",
        `/api/stocks/${SYMBOL}/live/stored`
      )
  );


  // ========================================================
  // 5. MODEL RUNS
  // ========================================================

  await test(
    "5. Model training history",
    async () =>
      request(
        "GET",
        `/api/models/${SYMBOL}/runs`
      )
  );


  // ========================================================
  // 6. MODEL A vs MODEL B
  // ========================================================

  await test(
    "6. Model A vs Model B comparison",
    async () =>
      request(
        "GET",
        `/api/models/${SYMBOL}/compare`
      )
  );


  // ========================================================
  // 7. MODEL A PERFORMANCE
  // ========================================================

  await test(
    "7. Model A prediction performance",
    async () =>
      request(
        "GET",
        `/api/predictions/${SYMBOL}/performance?variant=market`
      )
  );


  // ========================================================
  // 8. MODEL B PERFORMANCE
  // ========================================================

  await test(
    "8. Model B prediction performance",
    async () =>
      request(
        "GET",
        `/api/predictions/${SYMBOL}/performance?variant=market_osint`
      )
  );


  // ========================================================
  // 9. PREDICTION HISTORY
  // ========================================================

  await test(
    "9. Prediction history",
    async () =>
      request(
        "GET",
        `/api/predictions/${SYMBOL}`
      )
  );


  // ========================================================
  // 10. OSINT SUMMARY
  // ========================================================

  await test(
    "10. Financial OSINT summary",
    async () =>
      request(
        "GET",
        `/api/osint/${SYMBOL}/summary`
      )
  );


  // ========================================================
  // 11. MACRO DATA
  // ========================================================

  await test(
    "11. FRED macro snapshot",
    async () =>
      request(
        "GET",
        "/api/osint/macro/latest"
      )
  );


  // ========================================================
  // 12. RISK HISTORY
  // ========================================================

  await test(
    "12. Unusual-activity history",
    async () =>
      request(
        "GET",
        `/api/risk/${SYMBOL}/history`
      )
  );


  // ========================================================
  // 13. PORTFOLIO ANALYSIS
  // ========================================================

  await test(
    "13. Portfolio analysis",
    async () => {

      const data =
        await request(
          "POST",
          "/api/portfolio/analyze",
          {
            holdings: [
              {
                symbol: "AAPL",
                shares: 10,
                avgPrice: 200
              },
              {
                symbol: "MSFT",
                shares: 5,
                avgPrice: 400
              }
            ]
          }
        );


      const result =
        data?.result ||
        data?.portfolio ||
        data?.data ||
        data;


      if (
        !result?.summary
      ) {

        throw new Error(
          "Portfolio response is missing summary."
        );

      }


      if (
        !Number.isFinite(
          Number(
            result.summary.totalValue
          )
        )
      ) {

        throw new Error(
          "Portfolio totalValue is missing."
        );

      }


      console.log(
        `   Portfolio value: $${Number(
          result.summary.totalValue
        ).toFixed(2)}`
      );


      return data;

    }
  );


  // ========================================================
  // 14. PORTFOLIO SIMULATION
  // ========================================================

  await test(
    "14. Portfolio what-if simulation",
    async () =>
      request(
        "POST",
        "/api/portfolio/simulate",
        {
          holdings: [
            {
              symbol: "AAPL",
              shares: 10,
              avgPrice: 200
            },
            {
              symbol: "MSFT",
              shares: 5,
              avgPrice: 400
            }
          ],

          trade: {
            action: "BUY",
            symbol: "AAPL",
            shares: 1
          }
        }
      )
  );


  // ========================================================
  // SUMMARY
  // ========================================================

  const passed =
    results.filter(
      result =>
        result.success
    ).length;


  const failed =
    results.filter(
      result =>
        !result.success
    ).length;


  console.log("");
  console.log(
    "=============================================="
  );

  console.log(
    "VALIDATION SUMMARY"
  );

  console.log(
    "=============================================="
  );


  console.log(
    `${GREEN}Passed: ${passed}${RESET}`
  );


  if (failed > 0) {

    console.log(
      `${RED}Failed: ${failed}${RESET}`
    );

  } else {

    console.log(
      `${GREEN}Failed: 0${RESET}`
    );

  }


  console.log(
    `Total:  ${results.length}`
  );


  if (
    failed > 0
  ) {

    console.log("");
    console.log(
      `${YELLOW}Failed tests:${RESET}`
    );


    for (
      const result of results
    ) {

      if (
        !result.success
      ) {

        console.log(
          `- ${result.name}`
        );

        console.log(
          `  ${result.error}`
        );

      }

    }

  }


  console.log("");
  console.log(
    "=============================================="
  );


  if (
    failed === 0
  ) {

    console.log(
      `${GREEN}SYSTEM VALIDATION PASSED${RESET}`
    );

    console.log(
      "Core backend modules are responding."
    );

  } else {

    console.log(
      `${YELLOW}SYSTEM VALIDATION NEEDS ATTENTION${RESET}`
    );

    console.log(
      "Fix the failed tests before adding more features."
    );

  }


  console.log(
    "=============================================="
  );

  console.log("");


  process.exitCode =
    failed === 0
      ? 0
      : 1;

}


// ==========================================================
// START
// ==========================================================

main()
  .catch(
    error => {

      console.error("");
      console.error(
        `${RED}VALIDATION SCRIPT FAILED${RESET}`
      );

      console.error(
        error
      );

      process.exitCode = 1;

    }
  );