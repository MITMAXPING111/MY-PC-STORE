import { Customer } from '../types';
import { ApiResponse, PageData } from './ordersService';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/customers';

export interface CustomerAddPayload {
  storeId: number;
  userId?: number | null;
  fullName: string;
  email: string;
  phoneNumber?: string | null;
  gender?: string | null;
  dateOfBirth?: string | null; // yyyy-MM-dd
  address?: string | null;
  city?: string | null;
  district?: string | null;
  postalCode?: string | null;
  customerCode?: string | null;
  isActive?: boolean;
}

export interface CustomerUpdatePayload extends CustomerAddPayload {
  customerId: number;
}

// Lấy khách hàng theo ID
export const getCustomerById = async (customerId: number): Promise<Customer | null> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${customerId}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const apiData: any = result.data;
    if (apiData && apiData.data && typeof apiData.data === 'object') {
      return apiData.data as Customer;
    }
    return apiData || null;
  } catch (error: any) {
    if (error.message.includes('404')) {
      return null; // Not found
    }
    console.error(`Error fetching customer with ID ${customerId}:`, error);
    throw error;
  }
};

// Tìm kiếm khách hàng theo từ khóa (tên, email, điện thoại)
export const searchCustomers = async (keyword: string): Promise<Customer[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = (result.data as any)?.data ?? result.data;
    return (data || []) as Customer[];
  } catch (error) {
    console.error('Error searching customers:', error);
    throw error;
  }
};

// Lấy danh sách khách hàng phân trang
export const getCustomersPaging = async (pageNumber = 1, pageSize = 10): Promise<PageData<Customer>> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const apiData = result.data || {};
    const items = Array.isArray(apiData.data) ? apiData.data : [];

    return {
      items: items as Customer[],
      pageNumber: apiData.current || pageNumber,
      pageSize: apiData.pageSize || pageSize,
      totalRecords: apiData.total || 0,
    };
  } catch (error) {
    console.error('Error fetching customers paging:', error);
    throw error;
  }
};

// Thêm khách hàng
export const addCustomer = async (payload: CustomerAddPayload): Promise<Customer> => {
  try {
    const response = await apiPost(API_BASE_URL, payload);
    const result: ApiResponse<any> = await handleApiResponse(response);
    return (result.data as any)?.data ?? result.data;
  } catch (error) {
    console.error('Error adding customer:', error);
    throw error;
  }
};

// Cập nhật khách hàng
export const updateCustomer = async (customerId: number, payload: CustomerUpdatePayload): Promise<Customer> => {
  try {
    const response = await apiPut(`${API_BASE_URL}/${customerId}`, payload);
    const result: ApiResponse<any> = await handleApiResponse(response);
    return (result.data as any)?.data ?? result.data;
  } catch (error) {
    console.error(`Error updating customer ${customerId}:`, error);
    throw error;
  }
};

// Xóa khách hàng
export const deleteCustomer = async (customerId: number): Promise<void> => {
  try {
    const response = await apiDelete(`${API_BASE_URL}/${customerId}`);
    await handleApiResponse(response);
  } catch (error) {
    console.error(`Error deleting customer ${customerId}:`, error);
    throw error;
  }
};

// Lấy tổng số khách hàng
export const getCustomersTotal = async (): Promise<{ total: number }> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/total`);
    const result: ApiResponse<{ total: number }> = await handleApiResponse(response);
    return result.data || { total: 0 };
  } catch (error) {
    console.error('Error fetching customers total:', error);
    throw error;
  }
};

