const express = require('express');
const router = express.Router();
const {
  summarizeText,
  generateQuestions,
  chat,
} = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/summarize', summarizeText);
router.post('/question', generateQuestions);
router.post('/generate-questions', generateQuestions);
router.post('/chat', chat);

module.exports = router;
