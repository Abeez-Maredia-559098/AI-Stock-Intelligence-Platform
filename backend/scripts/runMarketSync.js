require("dotenv").config();

const {
  runMarketDataSync
} =
require(
  "../jobs/syncMarketData"
);

const {
  pool
} =
require(
  "../database/db"
);


async function main() {

  try {

    console.log(
      "Running manual market synchronization..."
    );


    const result =
      await runMarketDataSync();


    console.log(
      JSON.stringify(
        result,
        null,
        2
      )
    );

  }

  catch (error) {

    console.error(
      "Market sync failed:"
    );


    console.error(
      error
    );


    process.exitCode =
      1;

  }

  finally {

    await pool.end();

  }

}


main();