import api from './api';
import { Brand } from '@/types/brand';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  data: T;
}

export const brandService = {
  getAll: async () => {
    const response = await api.get<ApiResponse<Brand[]>>('/brands');
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to fetch brands');
  },

  getById: async (id: string | number) => {
    const response = await api.get<ApiResponse<Brand>>(`/brands/${id}`);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to fetch brand');
  },

  create: async (brand: Omit<Brand, 'id'>) => {
    const response = await api.post<ApiResponse<Brand>>('/brands', brand);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to create brand');
  },

  update: async (id: string | number, brand: Partial<Brand>) => {
    const response = await api.put<ApiResponse<Brand>>(`/brands/${id}`, brand);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to update brand');
  },

  delete: async (id: string | number) => {
    const response = await api.delete<ApiResponse<null>>(`/brands/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete brand');
    }
  },
};

