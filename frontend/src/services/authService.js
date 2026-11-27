import api from './api';

export const authService = {
  register: async (userData) => {
  const payload = {
    name: userData.fullName,
    email: userData.email,
    password: userData.password,
    college: userData.collegeName,
    course: userData.course,
    semester: userData.semester,
  };

  const response = await api.post('/auth/register', payload);

  if (response.data.token) {
    localStorage.setItem('studymind_token', response.data.token);
    localStorage.setItem('studymind_user', JSON.stringify(response.data.user));
  }

  return response.data;
},

  login: async (credentials) => {
  console.log('LOGIN DATA BEING SENT:', credentials);

  const response = await api.post('/auth/login', {
    email: credentials.email,
    password: credentials.password,
  });

  console.log('LOGIN RESPONSE:', response.data);

  if (response.data.token) {
    localStorage.setItem('studymind_token', response.data.token);
    localStorage.setItem(
      'studymind_user',
      JSON.stringify(response.data.user)
    );
  }

  return response.data;
},

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // Ignore error on logout endpoint
    } finally {
      localStorage.removeItem('studymind_token');
      localStorage.removeItem('studymind_user');
    }
  },

  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/users/profile', profileData);
    if (response.data.user) {
      localStorage.setItem('studymind_user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
};
