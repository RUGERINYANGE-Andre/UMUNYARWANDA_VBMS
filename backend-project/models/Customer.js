const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  CustomerName: { type: String, required: true },
  PhoneNumber: { type: String, required: true },
  Address: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
