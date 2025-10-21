const express = require('express');
const { fetchMarketPrices } = require('../services/market/agmarknet');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/prices', requireAuth, async (req, res, next) => {
  try {
    const { state, district, market, commodity, variety, limit } = req.query;
    const data = await fetchMarketPrices({ state, district, market, commodity, variety, limit: parseInt(limit || '50', 10) });
    res.json({ prices: data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
