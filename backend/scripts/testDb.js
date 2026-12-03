require("dotenv").config();

const {
  testConnection,
  pool
} = require("../database/db");


async function main() {

  try {

    await testConnection();

    console.log(
      "Database test successful."
    );

  }

  catch (error) {

    console.error(
      "Database test failed:"
    );

    console.error(
      error.message
    );

    process.exitCode = 1;

  }

  finally {

    await pool.end();

  }
}


main();