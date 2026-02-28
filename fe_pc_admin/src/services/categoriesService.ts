import { ApiResponse, PageData } from './ordersService';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/categories';

export interface CategoryItem {
  categoryId: number;
  categoryName?: string;
  name?: string;
  code?: string;
  description?: string | null;
  isActive?: boolean | null;
  createdDate?: string | null;
  parentCategoryId?: number | null;
  storeId?: number | null;
  icon?: string | null;
  displayOrder?: number | null;
}

export interface CategoryAddPayload {
  storeId: number;
  categoryName: string;
  categoryCode?: string | null;
  description?: string | null;
  parentCategoryId?: number | null;
  icon?: string | null;
  displayOrder?: number | null;
  isActive?: boolean | null;
}

export interface CategoryUpdatePayload extends CategoryAddPayload {
  categoryId: number;
}

const normalizeCategoryName = (c: any) => c?.categoryName || c?.name || c?.code || `Category #${c?.categoryId || c?.id}`;

export const getCategoryById = async (id: number): Promise<CategoryItem | null> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${id}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data || null;
    const category = (data && data.data) ? data.data : data;
    if (!category) return null;

    const normalized: CategoryItem = {
      ...(category as any),
      categoryId: (category as any).categoryId ?? (category as any).id,
      categoryName: normalizeCategoryName(category),
      description: (category as any).description ?? null,
      isActive: (category as any).isActive ?? null,
      createdDate: (category as any).createdDate ?? (category as any).createdAt ?? null,
      parentCategoryId: (category as any).parentCategoryId ?? null,
      storeId: (category as any).storeId ?? null,
      icon: (category as any).icon ?? null,
      displayOrder: (category as any).displayOrder ?? null,
    };
    return normalized;
  } catch (error: any) {
    if (error.message.includes('404')) return null;
    console.error(`Error fetching category ${id}:`, error);
    throw error;
  }
};

export const getCategories = async (): Promise<CategoryItem[]> => {
  try {
    const response = await apiGet(API_BASE_URL);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data || [];
    const arr: any[] = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);

    return arr.map((c) => ({
      ...(c as any),
      categoryId: (c as any).categoryId ?? (c as any).id,
      categoryName: normalizeCategoryName(c),
      description: (c as any).description ?? null,
      isActive: (c as any).isActive ?? null,
      createdDate: (c as any).createdDate ?? (c as any).createdAt ?? null,
      parentCategoryId: (c as any).parentCategoryId ?? null,
      storeId: (c as any).storeId ?? null,
      icon: (c as any).icon ?? null,
      displayOrder: (c as any).displayOrder ?? null,
    }));
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const getCategoriesPaging = async (pageNumber = 1, pageSize = 10): Promise<PageData<CategoryItem>> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const apiData = result.data || {};
    const arr: any[] = Array.isArray(apiData?.data) ? apiData.data : [];

    return {
      items: arr.map((c) => ({
        ...(c as any),
        categoryId: (c as any).categoryId ?? (c as any).id,
        categoryName: normalizeCategoryName(c),
        description: (c as any).description ?? null,
        isActive: (c as any).isActive ?? null,
        createdDate: (c as any).createdDate ?? (c as any).createdAt ?? null,
        parentCategoryId: (c as any).parentCategoryId ?? null,
        storeId: (c as any).storeId ?? null,
        icon: (c as any).icon ?? null,
        displayOrder: (c as any).displayOrder ?? null,
      })),
      pageNumber: apiData?.current ?? pageNumber,
      pageSize: apiData?.pageSize ?? pageSize,
      totalRecords: apiData?.total ?? 0,
    };
  } catch (error) {
    console.error('Error fetching categories with pagination:', error);
    throw error;
  }
};

export const searchCategories = async (keyword: string): Promise<CategoryItem[]> => {
  try {
    const url = keyword ? `${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}` : API_BASE_URL;
    const response = await apiGet(url);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data || {};
    const arr: any[] = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);

    return arr.map((c) => ({
      ...(c as any),
      categoryId: (c as any).categoryId ?? (c as any).id,
      categoryName: normalizeCategoryName(c),
      description: (c as any).description ?? null,
      isActive: (c as any).isActive ?? null,
      createdDate: (c as any).createdDate ?? (c as any).createdAt ?? null,
      parentCategoryId: (c as any).parentCategoryId ?? null,
      storeId: (c as any).storeId ?? null,
      icon: (c as any).icon ?? null,
      displayOrder: (c as any).displayOrder ?? null,
    }));
  } catch (error) {
    console.error('Error searching categories:', error);
    throw error;
  }
};

export const addCategory = async (payload: CategoryAddPayload): Promise<CategoryItem> => {
  try {
    const response = await apiPost(API_BASE_URL, payload);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data || {};
    const c = data.data || data;

    return {
      ...(c as any),
      categoryId: (c as any).categoryId ?? (c as any).id,
      categoryName: normalizeCategoryName(c),
    } as CategoryItem;
  } catch (error) {
    console.error('Error adding category:', error);
    throw error;
  }
};

export const updateCategory = async (id: number, payload: CategoryUpdatePayload): Promise<CategoryItem> => {
  try {
    const response = await apiPut(`${API_BASE_URL}/${id}`, payload);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = result.data || {};
    const c = data.data || data;

    return {
      ...(c as any),
      categoryId: (c as any).categoryId ?? (c as any).id,
      categoryName: normalizeCategoryName(c),
    } as CategoryItem;
  } catch (error) {
    console.error(`Error updating category ${id}:`, error);
    throw error;
  }
};

export const deleteCategory = async (id: number): Promise<void> => {
  try {
    const response = await apiDelete(`${API_BASE_URL}/${id}`);
    await handleApiResponse(response);
  } catch (error) {
    console.error(`Error deleting category ${id}:`, error);
    throw error;
  }
};
