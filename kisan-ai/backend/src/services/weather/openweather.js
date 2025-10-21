const axios = require('axios');
const { OPENWEATHER_API_KEY } = require('../../config/env');

const BASE = 'https://api.openweathermap.org/data/2.5';

async function getForecastByCoords(lat, lon) {
  if (!OPENWEATHER_API_KEY) throw new Error('OPENWEATHER_API_KEY not set');
  const url = `${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
  const { data } = await axios.get(url, { timeout: 10000 });
  return data;
}

async function getForecastByCity(city) {
  if (!OPENWEATHER_API_KEY) throw new Error('OPENWEATHER_API_KEY not set');
  const url = `${BASE}/forecast?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`;
  const { data } = await axios.get(url, { timeout: 10000 });
  return data;
}

module.exports = { getForecastByCoords, getForecastByCity };
