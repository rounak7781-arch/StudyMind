const Quiz = require('../models/Quiz');
const QuizResult = require('../models/QuizResult');
const StudySession = require('../models/StudySession');
const AIService = require('../services/aiService');
const updateStudyStreak = require('../services/streakService');

// @desc    Generate a new AI quiz from study text or topic
// @route   POST /api/quiz/generate
// @access  Private
exports.generateQuiz = async (req, res, next) => {
  try {
    const { text, subject, numQuestions, title, difficulty } = req.body;

    if (!text || text.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide sufficient study text or topic (at least 10 characters).',
      });
    }

    const aiResponse = await AIService.generateQuiz(
      text,
      numQuestions || 5,
      subject || 'General'
    );

    const questionsFormatted = aiResponse.questions.map((q, idx) => ({
      id: q.id || idx + 1,
      question: q.question,
      options: q.options,
      correctAnswer: q.correct_answer || q.correctAnswer,
      explanation: q.explanation || '',
    }));

    const quiz = await Quiz.create({
      user: req.user.id,
      title: title || aiResponse.title || `Quiz on ${subject || 'Study Topic'}`,
      subject: subject || 'General',
      sourceText: text.substring(0, 1000),
      difficulty: difficulty || 'medium',
      questions: questionsFormatted,
      totalQuestions: questionsFormatted.length,
      isAiGenerated: true,
    });

    res.status(201).json({
      success: true,
      message: 'AI Quiz generated successfully!',
      quiz,
      source: aiResponse.source,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all quizzes
// @route   GET /api/quiz
// @access  Private
exports.getQuizzes = async (req, res, next) => {
  try {
    const { subject } = req.query;
    const query = { user: req.user.id };

    if (subject && subject !== 'All') {
      query.subject = subject;
    }

    const quizzes = await Quiz.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: quizzes.length,
      quizzes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single quiz by ID
// @route   GET /api/quiz/:id
// @access  Private
exports.getQuizById = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found.',
      });
    }

    res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit answers for a quiz and calculate results
// @route   POST /api/quiz/:id/submit
// @access  Private
exports.submitQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found.',
      });
    }

    const { answers, timeTakenSeconds } = req.body; // answers: { [questionId]: "selectedOption" }

    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({
        success: false,
        message: 'Please provide submitted answers object.',
      });
    }

    let correctCount = 0;
    const userResponses = [];

    quiz.questions.forEach((q) => {
      const selected = answers[q.id] || '';
      const isCorrect = selected.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
      if (isCorrect) {
        correctCount += 1;
      }
      userResponses.push({
        questionId: q.id,
        questionText: q.question,
        selectedOption: selected,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
      });
    });

    const totalQuestions = quiz.questions.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = percentage >= 60;

    const quizResult = await QuizResult.create({
      user: req.user.id,
      quiz: quiz._id,
      quizTitle: quiz.title,
      subject: quiz.subject,
      score: correctCount,
      totalQuestions,
      percentage,
      passed,
      timeTakenSeconds: timeTakenSeconds || 60,
      userResponses,
    });

    // Automatically record a study session for analytics
    await StudySession.create({
      user: req.user.id,
      subject: quiz.subject,
      topic: quiz.title,
      durationMinutes: Math.max(1, Math.round((timeTakenSeconds || 60) / 60)),
      quizzesAttempted: 1,
    });
    await updateStudyStreak(req.user.id);

    res.status(201).json({
      success: true,
      message: 'Quiz evaluated successfully!',
      result: quizResult,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's past quiz results
// @route   GET /api/quiz/results/all
// @access  Private
exports.getQuizResults = async (req, res, next) => {
  try {
    const results = await QuizResult.find({ user: req.user.id })
      .populate('quiz', 'title subject difficulty')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      results,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get specific quiz result by ID
// @route   GET /api/quiz/results/:id
// @access  Private
exports.getQuizResultById = async (req, res, next) => {
  try {
    const result = await QuizResult.findOne({ _id: req.params.id, user: req.user.id }).populate(
      'quiz',
      'title subject difficulty questions'
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Quiz result record not found.',
      });
    }

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
};
