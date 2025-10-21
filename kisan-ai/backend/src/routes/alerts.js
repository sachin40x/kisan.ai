const express = require('express');
const { sendSms } = require('../services/notifications/twilio');
const { registerFcmToken, sendPushToTokens } = require('../services/notifications/fcm');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/sms', requireAuth, async (req, res, next) => {
  try {
    const { to, message } = req.body || {};
    if (!to || !message) return res.status(400).json({ error: 'to and message required' });
    const result = await sendSms(to, message);
    res.json({ ok: true, sid: result?.sid });
  } catch (err) {
    next(err);
  }
});

router.post('/register-token', requireAuth, async (req, res, next) => {
  try {
    const { token } = req.body || {};
    if (!token) return res.status(400).json({ error: 'token required' });
    const uid = req.user?.uid || 'anonymous';
    await registerFcmToken({ uid, token });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post('/push', requireAuth, async (req, res, next) => {
  try {
    const { tokens, title, body, data } = req.body || {};
    if (!tokens || !Array.isArray(tokens) || tokens.length === 0) {
      return res.status(400).json({ error: 'tokens array required' });
    }
    const result = await sendPushToTokens(tokens, { title, body, data });
    res.json({ ok: true, result });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
