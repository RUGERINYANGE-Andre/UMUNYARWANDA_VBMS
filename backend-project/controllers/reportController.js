const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Customer = require('../models/Customer');

const getReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    const bookings = await Booking.find({
      BookingDate: { $gte: start, $lte: end }
    }).populate('CustomerId').sort({ BookingDate: -1 });

    const payments = await Payment.find({
      PaymentDate: { $gte: start, $lte: end }
    }).populate({
      path: 'BookingId',
      populate: { path: 'CustomerId' }
    }).sort({ PaymentDate: -1 });

    const totalRevenue = payments
      .filter(p => p.PaymentStatus === 'Paid')
      .reduce((sum, p) => sum + p.PaymentAmount, 0);

    const totalBookings = bookings.length;
    const totalPaid = payments.filter(p => p.PaymentStatus === 'Paid').length;
    const totalPending = payments.filter(p => p.PaymentStatus === 'Pending').length;

    res.json({
      reportPeriod: { startDate, endDate },
      summary: { totalBookings, totalRevenue, totalPaid, totalPending },
      bookings,
      payments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalCustomers = await Customer.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalPayments = await Payment.countDocuments();
    const totalRevenueArr = await Payment.find({ PaymentStatus: 'Paid' });
    const totalRevenue = totalRevenueArr.reduce((sum, p) => sum + p.PaymentAmount, 0);
    const recentBookings = await Booking.find().populate('CustomerId').sort({ createdAt: -1 }).limit(5);
    const recentPayments = await Payment.find().populate({
      path: 'BookingId',
      populate: { path: 'CustomerId' }
    }).sort({ createdAt: -1 }).limit(5);

    res.json({
      totalCustomers,
      totalBookings,
      totalPayments,
      totalRevenue,
      recentBookings,
      recentPayments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getReport, getDashboardStats };
