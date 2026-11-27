import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem('studymind_token')
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
  const storedToken = localStorage.getItem('studymind_token');
  const storedUser = localStorage.getItem('studymind_user');

  if (storedToken) {
    try {
      // Immediately restore authentication from localStorage
      setToken(storedToken);

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }

      // Validate token with backend
      const data = await authService.getMe();

      if (data?.user) {
        setUser(data.user);
        localStorage.setItem(
          'studymind_user',
          JSON.stringify(data.user)
        );
      }
    } catch (error) {
      console.warn('Session validation failed:', error.message);

      // Only clear authentication if the token is actually invalid
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        localStorage.removeItem('studymind_token');
        localStorage.removeItem('studymind_user');
        setUser(null);
        setToken(null);
      }
    }
  }

  setLoading(false);
};
    initAuth(); 
  }, []);

  // LOGIN
  const login = async (emailOrCredentials, password) => {
    let credentials;

    // Supports both:
    // login(email, password)
    // login({ email, password })
    if (
      typeof emailOrCredentials === 'object' &&
      emailOrCredentials !== null
    ) {
      credentials = {
        email: emailOrCredentials.email,
        password: emailOrCredentials.password,
      };
    } else {
      credentials = {
        email: emailOrCredentials,
        password: password,
      };
    }

    console.log('LOGIN DATA BEING SENT:', credentials);

    const data = await authService.login(credentials);

    if (data.token) {
      localStorage.setItem('studymind_token', data.token);
      setToken(data.token);
    }

    if (data.user) {
      localStorage.setItem(
        'studymind_user',
        JSON.stringify(data.user)
      );
      setUser(data.user);
    }

    return data;
  };

  // REGISTER
  const register = async (userData) => {
    const data = await authService.register(userData);

    if (data.token) {
      localStorage.setItem('studymind_token', data.token);
      setToken(data.token);
    }

    if (data.user) {
      localStorage.setItem(
        'studymind_user',
        JSON.stringify(data.user)
      );
      setUser(data.user);
    }

    return data;
  };

  // LOGOUT
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn('Logout error:', error.message);
    }

    localStorage.removeItem('studymind_token');
    localStorage.removeItem('studymind_user');

    setUser(null);
    setToken(null);
  };

  // UPDATE PROFILE
  const updateProfile = async (profileData) => {
    const data = await authService.updateProfile(profileData);

    if (data.user) {
      setUser(data.user);
      localStorage.setItem(
        'studymind_user',
        JSON.stringify(data.user)
      );
    }

    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user && !!token,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};