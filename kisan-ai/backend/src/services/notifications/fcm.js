const { initFirebaseAdmin } = require('../../config/firebaseAdmin');

async function registerFcmToken({ uid, token }) {
  const admin = initFirebaseAdmin();
  if (!admin) {
    console.log(`[fcm] (no-admin) token for ${uid}: ${token.slice(0, 6)}...`);
    return;
  }
  try {
    const db = admin.firestore();
    await db
      .collection('fcmTokens')
      .doc(uid)
      .set(
        {
          uid,
          tokens: admin.firestore.FieldValue.arrayUnion(token),
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        },
        { merge: true }
      );
    console.log(`[fcm] stored token for ${uid}`);
  } catch (err) {
    console.warn('[fcm] failed to store token:', err.message);
  }
}

async function sendPushToTokens(tokens, { title, body, data } = {}) {
  const admin = initFirebaseAdmin();
  if (!admin) {
    console.warn('[fcm] Admin not initialized; skipping push');
    return { skipped: true };
  }
  const message = {
    tokens,
    notification: title || body ? { title, body } : undefined,
    data: data ? Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])) : undefined,
  };
  return admin.messaging().sendEachForMulticast(message);
}

module.exports = { registerFcmToken, sendPushToTokens };
