require('dotenv').config();
require('../services/researchNewsCollector').collect(true).catch(() => { console.error('Research collection failed; inspect storage/news-research/status.json.'); process.exitCode = 1; });
