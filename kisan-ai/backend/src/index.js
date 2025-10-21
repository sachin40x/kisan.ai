const { PORT, NODE_ENV } = require('./config/env');
const { connectMongo } = require('./config/mongo');
const { initFirebaseAdmin } = require('./config/firebaseAdmin');
const createApp = require('./app');

(async () => {
  try {
    await connectMongo();
    initFirebaseAdmin();

    const app = createApp();
    const server = app.listen(PORT, () => {
      const address = server.address();
      const boundPort = typeof address === 'string' ? address : address?.port;
      console.log(`[server] Listening on port ${boundPort} (${NODE_ENV})`);
    });
  } catch (err) {
    console.error('[server] Fatal error starting app:', err);
    process.exit(1);
  }
})();
