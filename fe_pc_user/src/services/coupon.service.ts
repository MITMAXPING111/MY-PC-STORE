import axios from 'axios';
import { Coupon } from '@/types/coupon';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const couponService = {
  getAll: async () => {
    const response = await api.get<Coupon[]>('/coupons');
    return response.data;
  },

  validate: async (code: string) => {
    const response = await api.post<Coupon>('/coupons/validate', { code });
    return response.data;
  },

  apply: async (code: string, orderId: string) => {
    const response = await api.post('/coupons/apply', { code, orderId });
    return response.data;
  },
};

