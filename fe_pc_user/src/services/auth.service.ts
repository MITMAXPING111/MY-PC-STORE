import api from './api';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '@/types/user';

export const authService = {
  login: async (credentials: LoginRequest) => {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  register: async (data: RegisterRequest) => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    // The token is automatically added by the interceptor in api.ts
    const response = await api.get<User>('/auth/me');
    return response.data;
  },

  updateProfile: async (user: Partial<User>) => {
    const response = await api.put<User>('/auth/profile', user);
    return response.data;
  },
};

