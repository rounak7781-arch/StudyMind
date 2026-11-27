const express = require('express');
const router = express.Router();
const {
  getRecommendations,
  refreshRecommendations,
  dismissRecommendation,
} = require('../controllers/recommendationController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getRecommendations);
router.post('/refresh', refreshRecommendations);
router.patch('/:id/dismiss', dismissRecommendation);

module.exports = router;
