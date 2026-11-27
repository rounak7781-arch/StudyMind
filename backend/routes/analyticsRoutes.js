const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getSubjectPerformance,
  getWeeklyProgress,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/subjects', getSubjectPerformance);
router.get('/weekly-progress', getWeeklyProgress);

module.exports = router;
