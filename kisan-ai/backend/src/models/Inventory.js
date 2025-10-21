const mongoose = require('mongoose');

const InventorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    category: { type: String, default: 'general' },
    quantity: { type: Number, required: true },
    unit: { type: String, default: 'kg' },
    minQuantity: { type: Number, default: 0 },
    location: { type: String, default: '' },
    expiryDate: { type: Date },
    alertsEnabled: { type: Boolean, default: true },
    notes: { type: String, default: '' },
    ownerUid: { type: String }, // Firebase UID (optional)
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inventory', InventorySchema);
