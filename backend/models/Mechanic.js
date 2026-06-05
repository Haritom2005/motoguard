const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  shopName: { type: String, required: true },
  role: { type: String, default: 'mechanic' },
  isOnline: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Mechanic', mechanicSchema);
