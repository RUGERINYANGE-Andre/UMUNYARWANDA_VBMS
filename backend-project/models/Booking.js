const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  VehicleName: { type: String, required: true },
  BookingDate: { type: Date, required: true },
  BookingDuration: { type: Number, required: true },
  BookingCost: { type: Number, required: true },
  CustomerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
