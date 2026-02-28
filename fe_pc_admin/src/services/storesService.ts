import { ApiResponse } from './ordersService';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/stores';

export interface StoreItem {
  storeId: number;
  name?: string; // This will be the normalized name for display
  storeName?: string; // from API
  storeCode?: string; // from API
}

const normalizeStore = (s: any): StoreItem => ({
  ...s,
  name: s?.storeName || s?.name || `Store #${s?.storeId}`,
  code: s?.storeCode, // Keep original code field for backward compatibility if needed elsewhere
});

export const getStoreById = async (id: number): Promise<StoreItem | null> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${id}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data || null;
    const store = (data && data.data) ? data.data : data;
    if (!store) return null;
    return normalizeStore(store);
  } catch (error: any) {
    if (error.message.includes('404')) return null;
    console.error(`Error fetching store ${id}:`, error);
    throw error;
  }
};

export const getStores = async (): Promise<StoreItem[]> => {
  try {
    const response = await apiGet(API_BASE_URL);
    const result: ApiResponse<any> = await handleApiResponse(response);
    // API returns data inside a 'data' property
    const arr: any[] = Array.isArray(result.data) ? result.data : [];
    return arr.map(normalizeStore);
  } catch (error) {
    console.error('Error fetching stores:', error);
    throw error;
  }
};

export const searchStores = async (keyword: string): Promise<StoreItem[]> => {
  try {
    const url = keyword ? `${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}` : API_BASE_URL;
    const response = await apiGet(url);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const arr: any[] = Array.isArray(result.data) ? result.data : [];
    return arr.map(normalizeStore);
  } catch (error) {
    console.error('Error searching stores:', error);
    throw error;
  }
};

export type StorePayload = Omit<StoreItem, 'storeId'> & {
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  description?: string;
  logo?: string;
  isActive?: boolean;
};

export const addStore = async (store: StorePayload): Promise<StoreItem> => {
  try {
    const response = await apiPost(API_BASE_URL, store);
    const result: ApiResponse<any> = await handleApiResponse(response);
    return normalizeStore(result.data);
  } catch (error) {
    console.error('Error adding store:', error);
    throw error;
  }
};

export const updateStore = async (id: number, store: Partial<StorePayload>): Promise<StoreItem> => {
  try {
    const response = await apiPut(`${API_BASE_URL}/${id}`, store);
    const result: ApiResponse<any> = await handleApiResponse(response);
    return normalizeStore(result.data);
  } catch (error) {
    console.error(`Error updating store ${id}:`, error);
    throw error;
  }
};

export const deleteStore = async (id: number): Promise<void> => {
  try {
    const response = await apiDelete(`${API_BASE_URL}/${id}`);
    await handleApiResponse(response);
  } catch (error) {
    console.error(`Error deleting store ${id}:`, error);
    throw error;
  }
};
