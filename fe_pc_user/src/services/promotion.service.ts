import axios from 'axios';
import { Promotion } from '@/types/promotion';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const promotionService = {
  getAll: async () => {
    const response = await api.get<Promotion[]>('/promotions');
    return response.data;
  },

  getActive: async () => {
    const response = await api.get<Promotion[]>('/promotions/active');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Promotion>(`/promotions/${id}`);
    return response.data;
  },
};

