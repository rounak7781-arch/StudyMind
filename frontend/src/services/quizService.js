import api from './api';

export const quizService = {
  generateQuiz: async (quizParams) => {
    const response = await api.post('/quiz/generate', quizParams);
    return response.data;
  },

  getQuizzes: async (params = {}) => {
    const response = await api.get('/quiz', { params });
    return response.data;
  },

  getQuizById: async (id) => {
    const response = await api.get(`/quiz/${id}`);
    return response.data;
  },

  submitQuiz: async (id, submissionData) => {
    const response = await api.post(`/quiz/${id}/submit`, submissionData);
    return response.data;
  },

  getQuizResults: async () => {
    const response = await api.get('/quiz/results/all');
    return response.data;
  },

  getQuizResultById: async (id) => {
    const response = await api.get(`/quiz/results/${id}`);
    return response.data;
  },
};
