import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export interface StockInfo {
  productId: string;
  quantity: number;
  reserved: number;
  available: number;
}

export const inventoryService = {
  getStock: async (productId: string) => {
    const response = await api.get<StockInfo>(`/inventory/${productId}`);
    return response.data;
  },

  checkAvailability: async (productId: string, quantity: number) => {
    const response = await api.post<{ available: boolean }>('/inventory/check', {
      productId,
      quantity,
    });
    return response.data;
  },
};

