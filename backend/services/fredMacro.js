const axios =
  require("axios");

const {
  pool
} = require("../database/db");


const BASE_URL =
  "https://api.stlouisfed.org/fred/series/observations";


// --------------------------------------------------
// API key
// --------------------------------------------------

function getApiKey() {

  const key =
    process.env.FRED_API_KEY;


  if (!key) {

    throw new Error(
      "FRED_API_KEY is not configured."
    );

  }


  return key;
}


// --------------------------------------------------
// Get latest valid observation
// --------------------------------------------------

async function getLatestObservation(
  seriesId
) {

  const response =
    await axios.get(
      BASE_URL,
      {

        params: {

          series_id:
            seriesId,

          api_key:
            getApiKey(),

          file_type:
            "json",

          sort_order:
            "desc",

          limit:
            24

        },

        timeout:
          20000

      }
    );


  const observations =
    response
      .data
      ?.observations ||
    [];


  const valid =
    observations.find(
      row =>
        row.value !==
        "."
    );


  if (!valid) {

    return null;

  }


  const value =
    Number(
      valid.value
    );


  return {

    date:
      valid.date,

    value:
      Number.isFinite(
        value
      )
        ?
        value
        :
        null

  };
}


// --------------------------------------------------
// Retrieve macro snapshot
// --------------------------------------------------

async function fetchMacroSnapshot() {

  const [

    fedFunds,

    unemployment,

    cpi,

    vix

  ] =
    await Promise.all([

      getLatestObservation(
        "FEDFUNDS"
      ),

      getLatestObservation(
        "UNRATE"
      ),

      getLatestObservation(
        "CPIAUCSL"
      ),

      getLatestObservation(
        "VIXCLS"
      )

    ]);


  return {

    fedFunds,

    unemployment,

    cpi,

    vix

  };
}


// --------------------------------------------------
// Store macro snapshot
// --------------------------------------------------

async function syncMacroSnapshot() {

  const snapshot =
    await fetchMacroSnapshot();


  const [result] =
    await pool.execute(
      `
      INSERT INTO macro_snapshots
      (
        fed_funds,
        unemployment,
        cpi,
        vix,
        source
      )

      VALUES
      (
        ?, ?, ?, ?,
        'fred'
      )
      `,
      [

        snapshot
          .fedFunds
          ?.value ??
        null,

        snapshot
          .unemployment
          ?.value ??
        null,

        snapshot
          .cpi
          ?.value ??
        null,

        snapshot
          .vix
          ?.value ??
        null

      ]
    );


  return {

    id:
      result.insertId,

    ...snapshot

  };
}


// --------------------------------------------------
// Latest stored macro snapshot
// --------------------------------------------------

async function getLatestMacroSnapshot() {

  const [rows] =
    await pool.query(
      `
      SELECT
        *

      FROM macro_snapshots

      ORDER BY
        collected_at DESC

      LIMIT 1
      `
    );


  return rows[0] ||
    null;
}


module.exports = {

  getLatestObservation,

  fetchMacroSnapshot,

  syncMacroSnapshot,

  getLatestMacroSnapshot

};