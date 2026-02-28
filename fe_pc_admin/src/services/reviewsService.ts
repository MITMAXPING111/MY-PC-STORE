import { ApiResponse, PageData } from './ordersService';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';
import { Review } from '../types';

const API_BASE_URL = '/api/v1/reviews';

// Generic helpers to cope with BE returning either raw list or wrapped object
const extractArray = <T = any>(result: ApiResponse<any>): T[] => {
  const data: any = result.data;
  if (!data) return [];
  // Sometimes BE wraps in { data: [...] }
  if (Array.isArray(data)) return data as T[];
  if (Array.isArray(data?.data)) return data.data as T[];
  return [];
};

export interface ReviewAddPayload {
  storeId: number;
  productId: number;
  customerId: number;
  orderId?: number | null;
  rating: number;
  title?: string | null;
  content?: string | null;
}

export interface ReviewUpdatePayload {
  reviewId: number;
  rating: number;
  title?: string | null;
  content?: string | null;
  isApproved?: boolean | null;
}

export const addReview = async (payload: ReviewAddPayload): Promise<Review> => {
  try {
    const response = await apiPost(API_BASE_URL, payload);
    const result: ApiResponse<Review> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error('Error adding review:', error);
    throw error;
  }
};

export const getReviewsPaging = async (
  pageNumber: number = 1,
  pageSize: number = 10
): Promise<PageData<Review>> => {
  try {
    const response = await apiGet(
      `${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    const result: ApiResponse<any> = await handleApiResponse(response);
    const apiData = result.data || {};
    return {
      items: (apiData?.data || []) as Review[],
      pageNumber: apiData?.current ?? pageNumber,
      pageSize: apiData?.pageSize ?? pageSize,
      totalRecords: apiData?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching reviews with pagination:', error);
    throw error;
  }
};

export const getReviewById = async (id: number): Promise<Review | null> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${id}`);
    const result: ApiResponse<Review> = await handleApiResponse(response);
    return result.data ?? null;
  } catch (error: any) {
    if (error.message.includes('404')) {
      return null;
    }
    console.error(`Error fetching review ${id}:`, error);
    throw error;
  }
};

export const updateReview = async (
  reviewId: number,
  payload: ReviewUpdatePayload
): Promise<Review> => {
  try {
    const response = await apiPut(`${API_BASE_URL}/${reviewId}`, payload);
    const result: ApiResponse<Review> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error(`Error updating review ${reviewId}:`, error);
    throw error;
  }
};

export const deleteReview = async (reviewId: number): Promise<void> => {
  try {
    const response = await apiDelete(`${API_BASE_URL}/${reviewId}`);
    await handleApiResponse(response);
  } catch (error) {
    console.error(`Error deleting review ${reviewId}:`, error);
    throw error;
  }
};

export const searchReviews = async (keyword: string): Promise<Review[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    return extractArray<Review>(result);
  } catch (error) {
    console.error('Error searching reviews:', error);
    throw error;
  }
};

// Lấy tổng số đánh giá
export const getReviewsTotal = async (): Promise<{ total: number }> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/total`);
    const result: ApiResponse<{ total: number }> = await handleApiResponse(response);
    return result.data || { total: 0 };
  } catch (error) {
    console.error('Error fetching reviews total:', error);
    throw error;
  }
};

