import axios from 'axios';
import { Customer, Address } from '@/types/customer';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const customerService = {
  getProfile: async (id: string) => {
    const response = await api.get<Customer>(`/customers/${id}`);
    return response.data;
  },

  updateProfile: async (id: string, customer: Partial<Customer>) => {
    const response = await api.put<Customer>(`/customers/${id}`, customer);
    return response.data;
  },

  getAddresses: async (customerId: string) => {
    const response = await api.get<Address[]>(`/customers/${customerId}/addresses`);
    return response.data;
  },

  addAddress: async (customerId: string, address: Omit<Address, 'id'>) => {
    const response = await api.post<Address>(`/customers/${customerId}/addresses`, address);
    return response.data;
  },

  updateAddress: async (customerId: string, addressId: string, address: Partial<Address>) => {
    const response = await api.put<Address>(`/customers/${customerId}/addresses/${addressId}`, address);
    return response.data;
  },

  deleteAddress: async (customerId: string, addressId: string) => {
    await api.delete(`/customers/${customerId}/addresses/${addressId}`);
  },
};

