const express = require('express');
const router = express.Router();
router.get('/status', (req, res) => res.json(require('../services/researchNewsCollector').status()));
module.exports = router;
