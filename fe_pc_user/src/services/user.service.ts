import axios from 'axios';
import { User } from '@/types/user';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const userService = {
  getById: async (id: string) => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  update: async (id: string, user: Partial<User>) => {
    const response = await api.put<User>(`/users/${id}`, user);
    return response.data;
  },

  changePassword: async (id: string, oldPassword: string, newPassword: string) => {
    const response = await api.post(`/users/${id}/change-password`, {
      oldPassword,
      newPassword,
    });
    return response.data;
  },
};

