const express = require('express');
const router = express.Router();
const {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  summarizeExistingNote,
} = require('../controllers/notesController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(getNotes).post(createNote);
router.route('/:id').get(getNoteById).put(updateNote).delete(deleteNote);
router.post('/:id/summarize', summarizeExistingNote);

module.exports = router;
