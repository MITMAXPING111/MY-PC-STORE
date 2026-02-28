import { ApiResponse, PageData } from './ordersService';
import { Product } from '../types';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/products';

/**
 * Lấy thông tin sản phẩm theo ID.
 */
export const getProductById = async (productId: number): Promise<Product | null> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${productId}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const apiData = result.data as any;
    const product = apiData && typeof apiData === 'object' && 'data' in apiData ? apiData.data : apiData;
    return product || null;
  } catch (error: any) {
    if (error.message.includes('404')) {
      console.warn(`Product with ID ${productId} not found.`);
      return null;
    }
    console.error(`Error fetching product ${productId}:`, error);
    throw error;
  }
};

/**
 * Thêm sản phẩm mới
 */
export interface ProductAddPayload {
  storeId: number;
  categoryId: number;
  brandId?: number | null;
  productName: string;
  productCode?: string | null;
  description?: string | null;
  specifications?: any; // object hoặc string JSON
  price: number;
  discountPrice?: number | null;
  quantity?: number | null;
  sku?: string | null;
  featuredImage?: string | null;
  isActive?: boolean | null;
}

export const addProduct = async (payload: ProductAddPayload): Promise<Product> => {
  const response = await apiPost(API_BASE_URL, payload);
  const result: ApiResponse<Product> = await handleApiResponse(response);
  return result.data as Product;
};

/**
 * Cập nhật sản phẩm
 */
export interface ProductUpdatePayload extends ProductAddPayload {
  productId: number;
}

export const updateProduct = async (productId: number, payload: ProductUpdatePayload): Promise<Product> => {
  const response = await apiPut(`${API_BASE_URL}/${productId}`, payload);
  const result: ApiResponse<Product> = await handleApiResponse(response);
  return result.data as Product;
};

/**
 * Xóa sản phẩm
 */
export const deleteProduct = async (productId: number): Promise<void> => {
  const response = await apiDelete(`${API_BASE_URL}/${productId}`);
  await handleApiResponse(response);
};

/**
 * Lấy danh sách sản phẩm phân trang
 * GET /api/v1/products/paging?pageNumber=&pageSize=
 */
export const getProductsPaging = async (
  pageNumber: number = 1,
  pageSize: number = 10
): Promise<PageData<Product>> => {
  try {
    const response = await apiGet(
      `${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    const result: ApiResponse<{ data: Product[]; current: number; pageSize: number; total: number }> = await handleApiResponse(response);
    const apiData = result.data as any;

    return {
      items: apiData?.data || [],
      pageNumber: apiData?.current || pageNumber,
      pageSize: apiData?.pageSize || pageSize,
      totalRecords: apiData?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching products (paging):', error);
    throw error;
  }
};

/**
 * Tìm kiếm sản phẩm theo từ khóa (tên, mã) - không phân trang
 */
export const searchProducts = async (keyword: string): Promise<Product[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    const result: ApiResponse<any> = await handleApiResponse(response);
    const data = (result.data as any)?.data ?? result.data;
    return (data || []) as Product[];
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

/**
 * Danh sách sản phẩm có filter nâng cao (list-paging)
 * POST /api/v1/products/list-paging
 */
export interface ListPagingParams {
  storeId?: number;
  categoryId?: number;
  includeChildren?: boolean;
  brandId?: number;
  keyword?: string;
  priceMin?: number;
  priceMax?: number;
  onlyInStock?: boolean;
  isActive?: boolean;
  sort?: number; // 0: default
  pageNumber?: number;
  pageSize?: number;
}

export const listProductsPaging = async (params: ListPagingParams): Promise<PageData<Product>> => {
  try {
    const body = {
      storeId: params.storeId ?? null,
      categoryId: params.categoryId ?? null,
      includeChildren: params.includeChildren ?? true,
      brandId: params.brandId ?? null,
      keyword: params.keyword ?? null,
      priceMin: params.priceMin ?? null,
      priceMax: params.priceMax ?? null,
      onlyInStock: params.onlyInStock ?? false,
      isActive: params.isActive === undefined ? null : params.isActive,
      sort: params.sort ?? 0,
      pageNumber: params.pageNumber ?? 1,
      pageSize: params.pageSize ?? 10,
    };

    const response = await apiPost(`${API_BASE_URL}/list-paging`, body);
    const result: ApiResponse<{ data: Product[]; current: number; pageSize: number; total: number }> = await handleApiResponse(response);
    const apiData = result.data as any;

    return {
      items: apiData?.data || [],
      pageNumber: apiData?.current ?? body.pageNumber,
      pageSize: apiData?.pageSize ?? body.pageSize,
      totalRecords: apiData?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching products (list-paging):', error);
    throw error;
  }
};

/**
 * Lấy tổng số sản phẩm
 * GET /api/v1/products/total
 */
export const getProductsTotal = async (): Promise<{ total: number }> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/total`);
    const result: ApiResponse<{ total: number }> = await handleApiResponse(response);
    return result.data || { total: 0 };
  } catch (error) {
    console.error('Error fetching products total:', error);
    throw error;
  }
};
