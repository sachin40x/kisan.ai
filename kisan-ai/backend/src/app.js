const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { FRONTEND_ORIGIN } = require('./config/env');
const routes = require('./routes');

function parseCorsOrigins(originEnv) {
  if (!originEnv || originEnv === '*') return true; // allow all
  return originEnv.split(',').map((s) => s.trim());
}

module.exports = function createApp() {
  const app = express();

  app.use(cors({ origin: parseCorsOrigins(FRONTEND_ORIGIN), credentials: true }));
  app.use(express.json({ limit: '2mb' }));
  app.use(morgan('dev'));

  app.get('/health', (req, res) => {
    res.json({ ok: true, service: 'kisan-ai-backend' });
  });

  app.use('/inventory', routes.inventory);
  app.use('/alerts', routes.alerts);
  app.use('/weather', routes.weather);
  app.use('/market', routes.market);
  app.use('/ai', routes.ai);

  // error handler
  app.use((err, _req, res, _next) => {
    console.error('[error]', err);
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
  });

  return app;
};
