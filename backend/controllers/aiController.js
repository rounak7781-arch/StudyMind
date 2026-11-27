const AIService = require('../services/aiService');
const Note = require('../models/Note');

// @desc    Summarize study notes or paragraphs
// @route   POST /api/ai/summarize
// @access  Private
exports.summarizeText = async (req, res, next) => {
  try {
    const { text, maxSentences } = req.body;

    if (!text || text.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least 10 characters of study material to summarize.',
      });
    }

    const data = await AIService.summarize(text, maxSentences || 3);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate short, long, and exam-style questions
// @route   POST /api/ai/question
// @access  Private
exports.generateQuestions = async (req, res, next) => {
  try {
    const { text, difficulty, count } = req.body;

    if (!text || text.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide study text or a syllabus topic to generate questions from.',
      });
    }

    const data = await AIService.generateQuestions(
      text,
      difficulty || 'medium',
      count || 6
    );

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Interactive AI Study Assistant chat
// @route   POST /api/ai/chat
// @access  Private
exports.chat = async (req, res, next) => {
  try {
    const { message, history, context } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a message or question for the AI Assistant.',
      });
    }

    const data = await AIService.chat(message, history || [], context || null);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};
