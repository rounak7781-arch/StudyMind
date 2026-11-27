import api from './api';

export const analyticsService = {
  getDashboardStats: async () => {
    const response = await api.get('/analytics/dashboard');
    return response.data;
  },

  getSubjectPerformance: async () => {
    const response = await api.get('/analytics/subjects');
    return response.data;
  },

  getWeeklyProgress: async () => {
    const response = await api.get('/analytics/weekly-progress');
    return response.data;
  },
};
