const express = require('express');
const { getReport, getDashboardStats } = require('../controllers/reportController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/dashboard', protect, getDashboardStats);
router.get('/', protect, getReport);

module.exports = router;
