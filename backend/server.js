require("dotenv").config();

const express =
  require("express");

const cors =
  require("cors");

const helmet =
  require("helmet");

const {
  testConnection, databasePath
} =
  require("./database/db");


// ==========================================================
// ROUTES
// ==========================================================

const stockRoutes =
  require("./routes/stocks");

const modelRoutes =
  require("./routes/models");

const predictionRoutes =
  require("./routes/predictions");

const dataRoutes =
  require("./routes/data");

const osintRoutes =
  require("./routes/osint");

const portfolioRoutes =
  require("./routes/portfolio");

const riskRoutes =
  require("./routes/risk");

const automationRoutes =
  require("./routes/automation");


// ==========================================================
// JOBS
// ==========================================================



const {
  startDailyPipelineJob,
  startWeeklyRetrainingJob
} =
  require(
    "./jobs/dailyIntelligencePipeline"
  );


// ==========================================================
// APPLICATION
// ==========================================================

const app =
  express();

const PORT =
  Number(
    process.env.PORT ||
    3001
  );


// ==========================================================
// SECURITY
// ==========================================================

app.use(
  helmet({
    crossOriginResourcePolicy:
      false
  })
);


app.use(
  cors({

    origin: [
      process.env.FRONTEND_ORIGIN ||
      "http://127.0.0.1:5173",

      "http://localhost:5173"
    ],

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS"
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization"
    ]

  })
);


app.use(
  express.json({
    limit:
      "10mb"
  })
);


// ==========================================================
// REQUEST LOGGING
// ==========================================================

app.use(
  (
    req,
    res,
    next
  ) => {

    console.log(
      `${new Date().toISOString()} ${req.method} ${req.originalUrl}`
    );

    next();

  }
);


// ==========================================================
// HEALTH CHECK
// ==========================================================

app.get(
  "/api/health",

  (
    req,
    res
  ) => {

    res.json({

      ok:
        true,

      backend:
        "running",

      backendPort:
        PORT,

      database:
        "SQLite",

dailyPipelineEnabled:
        String(
          process.env
            .ENABLE_DAILY_PIPELINE ||
          "false"
        )
          .toLowerCase() ===
        "true",

      weeklyRetrainingEnabled:
        String(
          process.env
            .ENABLE_WEEKLY_RETRAIN ||
          "false"
        )
          .toLowerCase() ===
        "true",

      pipelineSymbols:
        String(
          process.env
            .PIPELINE_SYMBOLS ||
          "AAPL"
        )
          .split(",")
          .map(
            symbol =>
              symbol
                .trim()
                .toUpperCase()
          )
          .filter(Boolean),

      timestamp:
        new Date()
          .toISOString()

    });

  }
);


// ==========================================================
// API ROUTES
// ==========================================================

app.use("/api/backtests", require("./routes/backtests"));
app.use("/api/project", require("./routes/project"));
app.use("/api/research/arima", require("./routes/arimaBenchmark"));
app.use('/api/workspace',require('./routes/workspaceFeatures'));
app.use("/api/research/news", require("./routes/researchNews"));
app.get("/api/osint/model-b-news/status", (req,res)=>res.json({...require("./services/modelBNews").status(),history:require("./services/modelBHistory").status()}));
app.use("/api/crash", require("./routes/crash"));

app.use(
  "/api/stocks",
  stockRoutes
);

app.use(
  "/api/models",
  modelRoutes
);

app.use(
  "/api/predictions",
  predictionRoutes
);

app.use(
  "/api/data",
  dataRoutes
);

app.use(
  "/api/osint",
  osintRoutes
);

app.use(
  "/api/portfolio",
  portfolioRoutes
);

app.use(
  "/api/risk",
  riskRoutes
);

app.use(
  "/api/automation",
  automationRoutes
);


// ==========================================================
// ROOT
// ==========================================================

app.get(
  "/",

  (
    req,
    res
  ) => {

    res.json({

      success:
        true,

      application:
        "AI Stock Intelligence Backend",

      status:
        "running",

      api:
        "/api/health"

    });

  }
);


app.get("/api/all-stock-workflow/status", async(req,res,next)=>{try{res.json(await require("./services/allStockWorkflow").status());}catch(e){next(e);}});

// ==========================================================
// 404
// ==========================================================

app.use(
  (
    req,
    res
  ) => {

    res
      .status(404)
      .json({

        success:
          false,

        error:
          "Route not found",

        path:
          req.originalUrl

      });

  }
);


// ==========================================================
// ERROR HANDLER
// ==========================================================

app.use(
  (
    error,
    req,
    res,
    next
  ) => {

    console.error(
      "BACKEND ERROR",
      error
    );


    res
      .status(
        error.status ||
        500
      )
      .json({

        success:
          false,

        error:
          error.message ||
          "Internal server error"

      });

  }
);


// ==========================================================
// START
// ==========================================================

async function start() {

  try {

    console.log("");
    console.log(
      "=========================================="
    );

    console.log(
      "AI STOCK INTELLIGENCE BACKEND"
    );

    console.log(
      "=========================================="
    );


    console.log(
      "Opening SQLite database..."
    );


    await testConnection();


    console.log(
      "SQLite database ready."
    );





    // ======================================================
    // DAILY PIPELINE
    // ======================================================

    console.log("");
    console.log(
      "Starting daily intelligence pipeline..."
    );


    if (process.env.ENABLE_ALL_STOCK_WORKFLOW === "false") startDailyPipelineJob();


    // ======================================================
    // WEEKLY TRAINING
    // ======================================================

    console.log("");
    console.log(
      "Starting weekly model retraining..."
    );


    // The all-stock scheduler replaces the older duplicate training jobs.
    if (process.env.ENABLE_ALL_STOCK_WORKFLOW === "false") startWeeklyRetrainingJob();


    // ======================================================
    // SERVER
    // ======================================================


    const server = app.listen(
      PORT,
      "127.0.0.1",

      () => {

        // Start background work only after the HTTP listener is ready.
        setImmediate(() => {
    if (process.env.ENABLE_CRASH_MONITOR !== "false") require("./services/crashMonitor").startMonitor();
    require("./services/svrForwardTrial").startMonitor();
    require("./services/allStockWorkflow").start();
    require("./services/researchNewsCollector").start();
    require("./services/modelBNews").start();
    require("./services/modelBHistory").start();
    require("./services/riskWorkspace").start();
    require("./services/databaseBackups").start();
    require('./services/portfolioBooks').start();
    require('./services/researchReadiness').start();
        require('./services/secCollection').start();

        });


        console.log("");
        console.log(
          "=========================================="
        );

        console.log(
          "BACKEND RUNNING"
        );

        console.log(
          "=========================================="
        );


        console.log(
          `Backend: http://127.0.0.1:${PORT}`
        );


        console.log(
          `Health: http://127.0.0.1:${PORT}/api/health`
        );


        console.log(
          `Automation: http://127.0.0.1:${PORT}/api/automation/status`
        );


        console.log(
          `SQLite: ${databasePath}`
        );


        console.log(
          `Market provider: Yahoo Finance`
        );





        console.log(
          `Daily pipeline: ${process.env.ENABLE_DAILY_PIPELINE || "false"}`
        );


        console.log(
          `Weekly retraining: ${process.env.ENABLE_WEEKLY_RETRAIN || "false"}`
        );


        console.log(
          `Pipeline symbols: ${process.env.PIPELINE_SYMBOLS || "AAPL"}`
        );


        console.log(
          "=========================================="
        );

      }
    );

    server.on('error', error => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Another backend may already be running. Keep only one backend terminal open; stop the existing backend before starting another.`);
      } else {
        console.error('Backend listener failed:', error.message);
      }
      process.exit(1);
    });

  }

  catch (error) {

    console.error(
      "BACKEND FAILED TO START"
    );


    console.error(
      error
    );


    process.exit(1);

  }

}




start();
