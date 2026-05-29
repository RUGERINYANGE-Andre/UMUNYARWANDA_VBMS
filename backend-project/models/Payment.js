const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  PaymentAmount: { type: Number, required: true },
  PaymentStatus: { type: String, enum: ['Pending', 'Paid', 'Cancelled'], default: 'Pending' },
  PaymentDate: { type: Date, default: Date.now },
  BookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
