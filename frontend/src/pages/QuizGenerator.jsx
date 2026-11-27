import React, { useState } from 'react';
import { quizService } from '../services/quizService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { BrainCircuit, Loader2, CheckCircle, AlertTriangle, List, Copy, TrendingUp, CheckSquare2 } from 'lucide-react';

const QuizGenerator = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    text: '',
    subject: 'DBMS',
    numQuestions: 5,
    difficulty: 'medium',
    title: '',
  });
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);

  const subjects = [
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Data Structures',
    'Web Development',
    'Software Engineering',
    'Artificial Intelligence',
    'General',
  ];

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!formData.text.trim() || formData.text.length < 10) {
      showToast('Please provide at least 10 characters of study text or topic', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await quizService.generateQuiz(formData);
      setQuiz(response?.quiz || response?.data?.quiz || []);
      setSubmitted(false);
      setUserAnswers({});
      setScore(null);
      showToast('Quiz generated successfully!', 'success');
    } catch (error) {
      console.error('Quiz generation error:', error);
      showToast('Failed to generate quiz. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = async (e) => {
    e.preventDefault();
    if (!quiz) return;

    setLoading(true);
    try {
      const response = await quizService.submitQuiz(quiz._id, {
        answers: userAnswers,
        timeTakenSeconds: 0, // Simplified for demo
      });
      setScore(response?.result || response?.data?.result || null);
      setSubmitted(true);
      showToast('Quiz submitted successfully!', 'success');
    } catch (error) {
      console.error('Quiz submission error:', error);
      showToast('Failed to submit quiz. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, selectedOption) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: selectedOption,
    }));
  };

  if (!quiz) {
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-800">
          <BrainCircuit className="h-8 w-8 text-brand-500" />
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              AI Quiz Generator
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Create personalized quizzes from your study materials
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 p-6 overflow-y-auto">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label htmlFor="title" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Quiz Title (optional)
              </label>
              <input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Enter a title for your quiz (e.g., 'DBMS Normalization Quiz')"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="text" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Study Material or Topic
              </label>
              <textarea
                id="text"
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                rows={6}
                placeholder="Paste your notes, textbook chapter, or enter a topic like 'Database Normalization'..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="subject" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  disabled={loading}
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <label htmlFor="numQuestions" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Number of Questions
                </label>
                <select
                  id="numQuestions"
                  value={formData.numQuestions}
                  onChange={(e) => setFormData({ ...formData, numQuestions: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  disabled={loading}
                >
                  <option value={3}>3 Questions</option>
                  <option value={5} selected>5 Questions</option>
                  <option value={8}>8 Questions</option>
                  <option value={10}>10 Questions</option>
                </select>
              </div>

              <div className="space-y-4">
                <label htmlFor="difficulty" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Difficulty Level
                </label>
                <select
                  id="difficulty"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  disabled={loading}
                >
                  <option value="easy">Easy</option>
                  <option value="medium" selected>Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !formData.text.trim()}
              className={`w-full px-6 py-3 rounded-xl bg-brand-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 ${
                loading ? 'w-20' : ''
              }`}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <BrainCircuit className="h-4 w-4" />
                  <span>Generate Quiz</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-800">
        <BrainCircuit className="h-8 w-8 text-brand-500" />
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            AI Quiz Generator
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Create personalized quizzes from your study materials
          </p>
        </div>
      </div>

      {/* Quiz Generator Form */}
      {!quiz && (
        <div className="flex-1 p-6 overflow-y-auto">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label htmlFor="title" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Quiz Title (optional)
              </label>
              <input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Enter a title for your quiz (e.g., 'DBMS Normalization Quiz')"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="text" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Study Material or Topic
              </label>
              <textarea
                id="text"
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                rows={6}
                placeholder="Paste your notes, textbook chapter, or enter a topic like 'Database Normalization'..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="subject" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  disabled={loading}
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <label htmlFor="numQuestions" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Number of Questions
                </label>
                <select
                  id="numQuestions"
                  value={formData.numQuestions}
                  onChange={(e) => setFormData({ ...formData, numQuestions: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  disabled={loading}
                >
                  <option value={3}>3 Questions</option>
                  <option value={5} selected>5 Questions</option>
                  <option value={8}>8 Questions</option>
                  <option value={10}>10 Questions</option>
                </select>
              </div>

              <div className="space-y-4">
                <label htmlFor="difficulty" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Difficulty Level
                </label>
                <select
                  id="difficulty"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  disabled={loading}
                >
                  <option value="easy">Easy</option>
                  <option value="medium" selected>Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !formData.text.trim()}
              className={`w-full px-6 py-3 rounded-xl bg-brand-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 ${
                loading ? 'w-20' : ''
              }`}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <BrainCircuit className="h-4 w-4" />
                  <span>Generate Quiz</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Quiz Display */}
      {quiz && !submitted && !score && (
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {quiz.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Subject: {quiz.subject} • {quiz.totalQuestions} Questions • Difficulty: {quiz.difficulty}
            </p>
          </div>

          <form onSubmit={handleSubmitQuiz} className="space-y-4">
            {quiz.questions.map((question) => (
              <div key={question.id} className="glass-card p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 mt-0.5">
                    <span className="text-xs bg-brand-500/20 text-brand-500 rounded-full px-2 py-0.5">
                      Q{question.id}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                      {question.question}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {question.options.map((option, index) => (
                    <label
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-800/90 hover:bg-brand-50/90 dark:hover:bg-brand-950/90 transition-all cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={userAnswers[question.id] === option}
                        onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                        className="h-4 w-4 text-brand-500"
                        disabled={loading}
                      />
                      <div className="flex-1">
                        <p className="text-slate-800 dark:text-slate-200">{option}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {userAnswers[question.id] && (
                  <div className="mt-3 p-3 rounded-lg border-l-4 border-brand-500 bg-brand-50/5">
                    <p className="text-sm font-medium">
                      {userAnswers[question.id] === question.correctAnswer ? 'Correct!' : 'Incorrect'}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="submit"
                disabled={loading || Object.keys(userAnswers).length !== quiz.questions.length}
                className={`w-full px-6 py-3 rounded-xl bg-brand-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 ${
                  loading ? 'w-20' : ''
                }`}
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <CheckSquare2 className="h-4 w-4" />
                    <span>Submit Quiz</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Results */}
      {score && (
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Quiz Completed!
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-6">
              You scored {score.score}/{score.totalQuestions} ({score.percentage}%)
            </p>

            <div className="flex flex-col items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-brand-500/20 flex items-center justify-center">
                <div className={`text-4xl font-bold ${
                  score.percentage >= 80
                    ? 'text-emerald-600'
                    : score.percentage >= 60
                    ? 'text-amber-500'
                    : 'text-rose-500'
                }`}>
                  {score.percentage}%
                </div>
              </div>

              <div className="text-sm text-slate-500 dark:text-slate-400">
                {score.passed ? 'You passed! 🎉' : 'Keep studying, you\'ll get it next time!'}
              </div>

              <button
                onClick={() => {
                  setQuiz(null);
                  setSubmitted(false);
                  setUserAnswers({});
                  setScore(null);
                }}
                className="mt-6 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm font-medium hover:bg-brand-50/90 dark:hover:bg-brand-950/90 transition-colors"
              >
                Create Another Quiz
              </button>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
                Question Review
              </h3>
              <div className="space-y-4">
                {score.userResponses.map((response) => (
                  <div key={response.questionId} className="glass-card p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="flex-shrink-0 mt-0.5">
                        <span className="text-xs bg-brand-500/20 text-brand-500 rounded-full px-2 py-0.5">
                          Q{response.questionId}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {response.questionText}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <span className={`text-xs ${
                          response.isCorrect
                            ? 'bg-emerald-500/20 text-emerald-600'
                            : 'bg-rose-500/20 text-rose-600'
                        } rounded-full px-2 py-0.5`}>
                          {response.isCorrect ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          Your answer: <span className="font-medium">{response.selectedOption}</span>
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Correct answer: <span className="font-medium">{response.correctAnswer}</span>
                        </p>
                      </div>
                    </div>

                    {!response.isCorrect && (
                      <div className="mt-2 p-3 rounded-lg bg-rose-50/5">
                        <p className="text-sm text-rose-600 dark:text-rose-400">
                          {response.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizGenerator;