const { initFirebaseAdmin } = require('../config/firebaseAdmin');

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (!auth.toLowerCase().startsWith('bearer ')) return null;
  return auth.slice(7);
}

async function requireAuth(req, res, next) {
  const admin = initFirebaseAdmin();
  if (!admin) {
    // Allow pass-through when Firebase Admin not configured (dev mode)
    return next();
  }
  const token = getBearerToken(req);
  if (!token) return res.status(401).json({ error: 'Missing bearer token' });
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

module.exports = { requireAuth };
