const express = require('express');
const { getForecastByCoords, getForecastByCity } = require('../services/weather/openweather');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/forecast', requireAuth, async (req, res, next) => {
  try {
    const { lat, lon, city } = req.query;
    let data;
    if (lat && lon) {
      data = await getForecastByCoords(parseFloat(lat), parseFloat(lon));
    } else if (city) {
      data = await getForecastByCity(city);
    } else {
      return res.status(400).json({ error: 'Provide lat/lon or city' });
    }
    res.json({ forecast: data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
