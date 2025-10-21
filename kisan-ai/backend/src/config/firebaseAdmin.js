const admin = require('firebase-admin');
const { FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY } = require('./env');

let initialized = false;

function initFirebaseAdmin() {
  if (initialized) return admin;
  if (!FIREBASE_PROJECT_ID || !FIREBASE_CLIENT_EMAIL || !FIREBASE_PRIVATE_KEY) {
    console.warn('[firebase-admin] Missing credentials; admin SDK not initialized');
    return null;
  }
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: FIREBASE_PROJECT_ID,
        clientEmail: FIREBASE_CLIENT_EMAIL,
        privateKey: FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
    });
    initialized = true;
    console.log('[firebase-admin] Initialized');
    return admin;
  } catch (err) {
    console.error('[firebase-admin] Initialization error:', err.message);
    return null;
  }
}

module.exports = { initFirebaseAdmin };
