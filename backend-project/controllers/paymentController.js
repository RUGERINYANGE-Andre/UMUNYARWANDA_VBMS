const Payment = require('../models/Payment');

const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate({
      path: 'BookingId',
      populate: { path: 'CustomerId' }
    }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate({
      path: 'BookingId',
      populate: { path: 'CustomerId' }
    });
    if (payment) {
      res.json(payment);
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPayment = async (req, res) => {
  try {
    const { PaymentAmount, PaymentStatus, PaymentDate, BookingId } = req.body;
    const payment = await Payment.create({ PaymentAmount, PaymentStatus, PaymentDate, BookingId });
    const populated = await Payment.findById(payment._id).populate({
      path: 'BookingId',
      populate: { path: 'CustomerId' }
    });
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate({
      path: 'BookingId',
      populate: { path: 'CustomerId' }
    });
    if (payment) {
      res.json(payment);
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (payment) {
      res.json({ message: 'Payment removed' });
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPayments, getPaymentById, createPayment, updatePayment, deletePayment };
