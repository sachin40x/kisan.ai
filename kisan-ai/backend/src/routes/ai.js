const express = require('express');
const { predictResourceNeeds } = require('../services/ai/estimator');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/estimate', requireAuth, async (req, res, next) => {
  try {
    const input = req.body;
    const prediction = await predictResourceNeeds(input);
    res.json({ prediction });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
