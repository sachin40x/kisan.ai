const express = require('express');
const Inventory = require('../models/Inventory');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// List inventory with optional search and expiry filters
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const { q, expiringInDays } = req.query;
    const filter = {};
    if (q) {
      filter.$or = [
        { name: new RegExp(q, 'i') },
        { category: new RegExp(q, 'i') },
        { location: new RegExp(q, 'i') },
      ];
    }
    if (expiringInDays) {
      const days = parseInt(expiringInDays, 10);
      if (!Number.isNaN(days)) {
        filter.expiryDate = { $lte: new Date(Date.now() + days * 24 * 60 * 60 * 1000) };
      }
    }
    if (req.user?.uid) {
      filter.$or = filter.$or || [];
      filter.$or.push({ ownerUid: req.user.uid }, { ownerUid: { $exists: false } });
    }
    const items = await Inventory.find(filter).sort({ createdAt: -1 }).limit(500);
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// Create
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const data = req.body || {};
    if (req.user?.uid) data.ownerUid = req.user.uid;
    const item = await Inventory.create(data);
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
});

// Expiring soon (place before /:id routes to avoid shadowing)
router.get('/meta/expiring', requireAuth, async (req, res, next) => {
  try {
    const days = parseInt(req.query.days || '7', 10);
    const threshold = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const items = await Inventory.find({ expiryDate: { $lte: threshold } }).sort({ expiryDate: 1 });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// Read one
router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

// Update
router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const update = req.body || {};
    const item = await Inventory.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

// Delete
router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const item = await Inventory.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
