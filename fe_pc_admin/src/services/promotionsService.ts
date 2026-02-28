import { Promotion } from '../types';
import { ApiResponse, PageData } from './ordersService';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/promotions';

// Lấy tất cả khuyến mãi (không phân trang)
export const getAllPromotions = async (): Promise<Promotion[]> => {
  try {
    const response = await apiGet(API_BASE_URL);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data;
    if (data && Array.isArray(data.data)) {
      return data.data as Promotion[];
    }
    if (Array.isArray(data)) {
      return data as Promotion[];
    }
    return [];
  } catch (error) {
    console.error('Error fetching all promotions:', error);
    throw error;
  }
};

// Lấy khuyến mãi phân trang
export const getPromotionsPaging = async (pageNumber: number = 1, pageSize: number = 10): Promise<PageData<Promotion>> => {
  try {
    const response = await apiGet(
      `${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    const result: ApiResponse<any> = await handleApiResponse(response);
    const apiData = result.data;

    return {
      items: apiData?.data || [],
      pageNumber: apiData?.current || pageNumber,
      pageSize: apiData?.pageSize || pageSize,
      totalRecords: apiData?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching promotions with pagination:', error);
    throw error;
  }
};

// Xóa khuyến mãi
export const deletePromotion = async (promotionId: number): Promise<void> => {
  try {
    const response = await apiDelete(`${API_BASE_URL}/${promotionId}`);
    await handleApiResponse(response);
  } catch (error) {
    console.error(`Error deleting promotion ${promotionId}:`, error);
    throw error;
  }
};

// Lấy khuyến mãi theo ID
export const getPromotionById = async (promotionId: number): Promise<Promotion> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${promotionId}`);
    const result: ApiResponse<Promotion> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error(`Error fetching promotion by ID ${promotionId}:`, error);
    throw error;
  }
};

// Thêm khuyến mãi
export const addPromotion = async (promotionData: Partial<Promotion>): Promise<Promotion> => {
  try {
    const response = await apiPost(API_BASE_URL, promotionData);
    const result: ApiResponse<Promotion> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error('Error adding promotion:', error);
    throw error;
  }
};

// Cập nhật khuyến mãi
export const updatePromotion = async (promotionId: number, promotionData: Partial<Promotion>): Promise<Promotion> => {
  try {
    const response = await apiPut(`${API_BASE_URL}/${promotionId}`, promotionData);
    const result: ApiResponse<Promotion> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error(`Error updating promotion ${promotionId}:`, error);
    throw error;
  }
};


