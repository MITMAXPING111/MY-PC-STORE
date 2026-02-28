import { OrderItem } from '../types';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/order-items';

// Helper: Build payload for Add/Update
export const buildOrderItemPayload = (data: Partial<OrderItem> & { orderId: number; productId: number; quantity: number; unitPrice?: number; discountPrice?: number; }) => {
  const unitPrice = Number(data.unitPrice ?? 0);
  const discountPrice = Number(data.discountPrice ?? 0);
  const totalPrice = Number(data.totalPrice ?? (unitPrice * (data.quantity ?? 0) - discountPrice));
  return {
    orderId: data.orderId,
    productId: data.productId,
    quantity: data.quantity,
    unitPrice,
    discountPrice,
    totalPrice,
  };
};

// Thêm OrderItem
export const addOrderItem = async (data: Partial<OrderItem> & { orderId: number; productId: number; quantity: number; unitPrice?: number; discountPrice?: number; }): Promise<OrderItem> => {
  const payload = buildOrderItemPayload(data);
  const response = await apiPost(API_BASE_URL, payload);
  const result = await handleApiResponse(response);
  return (result.data as any)?.data ?? (result.data as any) ?? (result as any);
};

// Cập nhật OrderItem
export const updateOrderItem = async (itemId: number, data: Partial<OrderItem> & { orderId: number; productId: number; quantity: number; unitPrice?: number; discountPrice?: number; }): Promise<OrderItem> => {
  const payload = { itemId, ...buildOrderItemPayload(data) } as any;
  const response = await apiPut(`${API_BASE_URL}/${itemId}`, payload);
  const result = await handleApiResponse(response);
  return (result.data as any)?.data ?? (result.data as any) ?? (result as any);
};

// Lấy danh sách sản phẩm theo ID đơn hàng
export const getOrderItemsByOrderId = async (orderId: number): Promise<OrderItem[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/order/${orderId}`);
    const result = await handleApiResponse(response);
    // Backend gói dữ liệu trong result.data (có thể lồng thêm .data)
    const data: any = result.data as any;
    if (Array.isArray((data as any)?.data)) return (data as any).data as OrderItem[];
    return (data as any) || [];
  } catch (error) {
    console.error(`Error fetching items for order ${orderId}:`, error);
    throw error;
  }
};

// Lấy danh sách OrderItems phân trang
export const getOrderItemsPaging = async (pageNumber = 1, pageSize = 10) => {
  try {
    const response = await apiGet(`${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`);
    const result = await handleApiResponse(response);
    const data = result.data as any;
    return {
      items: (data?.data as OrderItem[]) || [],
      pageNumber: data?.current ?? pageNumber,
      pageSize: data?.pageSize ?? pageSize,
      totalRecords: data?.total ?? 0,
    };
  } catch (error) {
    console.error('Error fetching order items paging:', error);
    throw error;
  }
};

// Tìm kiếm OrderItems
export const searchOrderItems = async (keyword: string): Promise<OrderItem[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    const result = await handleApiResponse(response);
    const data = (result.data as any)?.data ?? result.data;
    return (data || []) as OrderItem[];
  } catch (error) {
    console.error('Error searching order items:', error);
    throw error;
  }
};

// Lấy tổng số OrderItem
export const getOrderItemsTotal = async (): Promise<{ total: number }> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/total`);
    const result = await handleApiResponse(response);
    return result.data || { total: 0 };
  } catch (error) {
    console.error('Error fetching order items total:', error);
    throw error;
  }
};

// Xóa OrderItem
export const deleteOrderItem = async (itemId: number): Promise<void> => {
  const response = await apiDelete(`${API_BASE_URL}/${itemId}`);
  await handleApiResponse(response);
};
