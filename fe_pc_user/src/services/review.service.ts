import axios from 'axios';
import { Review } from '@/types/review';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const reviewService = {
  getByProductId: async (productId: string) => {
    const response = await api.get<Review[]>(`/reviews/product/${productId}`);
    return response.data;
  },

  create: async (review: Omit<Review, 'id' | 'createdAt'>) => {
    const response = await api.post<Review>('/reviews', review);
    return response.data;
  },

  update: async (id: string, review: Partial<Review>) => {
    const response = await api.put<Review>(`/reviews/${id}`, review);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/reviews/${id}`);
  },
};

