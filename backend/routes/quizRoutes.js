const express = require('express');
const router = express.Router();
const {
  generateQuiz,
  getQuizzes,
  getQuizById,
  submitQuiz,
  getQuizResults,
  getQuizResultById,
} = require('../controllers/quizController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/generate', generateQuiz);
router.get('/', getQuizzes);
router.get('/results/all', getQuizResults);
router.get('/results/:id', getQuizResultById);
router.get('/:id', getQuizById);
router.post('/:id/submit', submitQuiz);

module.exports = router;
