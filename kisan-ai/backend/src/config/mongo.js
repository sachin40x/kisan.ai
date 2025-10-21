const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');

async function connectMongo() {
  if (!MONGODB_URI) {
    console.warn('[mongo] MONGODB_URI not set; skipping MongoDB connection');
    return;
  }
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log('[mongo] Connected to MongoDB');
  } catch (err) {
    console.error('[mongo] Connection error:', err.message);
    throw err;
  }
}

module.exports = { connectMongo };
