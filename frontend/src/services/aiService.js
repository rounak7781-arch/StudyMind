import api from './api';

export const aiService = {
  summarizeText: async (text, maxSentences = 3) => {
    const response = await api.post('/ai/summarize', { text, maxSentences });
    return response.data;
  },

  generateQuestions: async (text, difficulty = 'medium', count = 6) => {
    const response = await api.post('/ai/generate-questions', { text, difficulty, count });
    return response.data;
  },

  chat: async (message, history = [], context = null) => {
    const response = await api.post('/ai/chat', { message, history, context });
    return response.data;
  },
};
