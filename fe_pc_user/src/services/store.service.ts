import axios from 'axios';
import { Store } from '@/types/store';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const storeService = {
  getAll: async () => {
    const response = await api.get<Store[]>('/stores');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Store>(`/stores/${id}`);
    return response.data;
  },

  getNearby: async (latitude: number, longitude: number, radius: number = 10) => {
    const response = await api.get<Store[]>('/stores/nearby', {
      params: { latitude, longitude, radius },
    });
    return response.data;
  },
};

