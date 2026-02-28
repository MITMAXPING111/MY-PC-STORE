import axios from 'axios';
import { Order } from '@/types/order';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const orderService = {
  getAll: async () => {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Order>(`/orders/${id}`);
    return response.data;
  },

  getByCustomerId: async (customerId: string) => {
    const response = await api.get<Order[]>(`/orders/customer/${customerId}`);
    return response.data;
  },

  create: async (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const response = await api.post<Order>('/orders', order);
    return response.data;
  },

  update: async (id: string, order: Partial<Order>) => {
    const response = await api.put<Order>(`/orders/${id}`, order);
    return response.data;
  },

  cancel: async (id: string) => {
    const response = await api.patch<Order>(`/orders/${id}/cancel`);
    return response.data;
  },
};

