import api from './api';

export const recommendationService = {
  getRecommendations: async () => {
    const response = await api.get('/recommendations');
    return response.data;
  },

  refreshRecommendations: async () => {
    const response = await api.post('/recommendations/refresh');
    return response.data;
  },

  dismissRecommendation: async (id) => {
    const response = await api.patch(`/recommendations/${id}/dismiss`);
    return response.data;
  },
};
