import { Order } from '../types';
import { apiGet, apiPost, apiPut, apiDelete, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1/orders';

export interface ApiResponse<T> {
  success: boolean;
  data: T; // Dữ liệu được gói trong thuộc tính 'data'
  message: string;
  statusCode: number;
}

export interface PageData<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
}

// Lấy tất cả đơn hàng (không phân trang)
export const getAllOrders = async (): Promise<Order[]> => {
  try {
    const response = await apiGet(API_BASE_URL);
    const result: ApiResponse<any> = await handleApiResponse(response);

    // BE có thể trả về data trong result.data hoặc result.data.data
    const data = result.data;
    if (data && Array.isArray(data.data)) {
      return data.data as Order[];
    }
    if (Array.isArray(data)) {
      return data as Order[];
    }
    return [];
  } catch (error) {
    console.error('Error fetching all orders:', error);
    throw error;
  }
};

// Lấy đơn hàng phân trang
export const getOrdersPaging = async (pageNumber: number = 1, pageSize: number = 10): Promise<PageData<Order>> => {
  try {
    const response = await apiGet(
      `${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    const result: ApiResponse<{ data: Order[]; total: number; current: number; pageSize: number; }> = await handleApiResponse(response);
    const apiData = result.data;

    return {
      items: apiData?.data || [],
      pageNumber: apiData?.current || pageNumber,
      pageSize: apiData?.pageSize || pageSize,
      totalRecords: apiData?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching orders with pagination:', error);
    throw error;
  }
};

// Lấy đơn hàng theo store ID phân trang
export const getOrdersByStoreIdPaging = async (
  storeId: number,
  pageNumber: number = 1,
  pageSize: number = 10
): Promise<PageData<Order>> => {
  try {
    const response = await apiGet(
      `${API_BASE_URL}/store/${storeId}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    const result: ApiResponse<PageData<Order>> = await handleApiResponse(response);
    return result.data || { items: [], pageNumber, pageSize, totalRecords: 0 };
  } catch (error) {
    console.error('Error fetching store orders with pagination:', error);
    throw error;
  }
};

// Lấy đơn hàng theo ID
export const getOrderById = async (orderId: number): Promise<Order> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/${orderId}`);
    const result: ApiResponse<Order> = await handleApiResponse(response);
    // The order object is expected directly in result.data
    return result.data;
  } catch (error) {
    console.error('Error fetching order by ID:', error);
    throw error;
  }
};

// Tìm kiếm đơn hàng
export const searchOrders = async (keyword: string): Promise<Order[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    const result: ApiResponse<{ data: Order[] }> = await handleApiResponse(response);
    return result.data?.data || [];
  } catch (error) {
    console.error('Error searching orders:', error);
    throw error;
  }
};

// Tìm kiếm đơn hàng theo mã (cho các dropdown)
export const searchOrdersByCode = async (code: string): Promise<Order[]> => {
  if (!code) return [];
  try {
    const response = await apiGet(`${API_BASE_URL}/search?keyword=${encodeURIComponent(code)}`);
    const result: ApiResponse<{ data: Order[] }> = await handleApiResponse(response);
    return result.data?.data || [];
  } catch (error) {
    console.error('Error searching orders by code:', error);
    return []; // Trả về mảng rỗng khi có lỗi
  }
};

// Lấy tổng số đơn hàng
export const getOrdersTotal = async (): Promise<{ total: number }> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/total`);
    const result: ApiResponse<{ total: number }> = await handleApiResponse(response);
    return result.data || { total: 0 };
  } catch (error) {
    console.error('Error fetching orders total:', error);
    throw error;
  }
};

// Thêm đơn hàng
export const addOrder = async (orderData: any): Promise<Order> => {
  try {
    const response = await apiPost(API_BASE_URL, orderData);
    const result: ApiResponse<Order> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error('Error adding order:', error);
    throw error;
  }
};

// Tiện ích: chuẩn hóa payload tạo mới theo OrdersAddRequest
export const buildOrderAddPayload = (input: Partial<Order>) => {
  if (!input.storeId) throw new Error('storeId là bắt buộc');
  if (!input.customerId) throw new Error('customerId là bắt buộc');
  // orderCode có thể null để BE tự sinh
  if (input.totalAmount === undefined && input.subTotal === undefined)
    throw new Error('Cần có subTotal hoặc totalAmount');

  const subTotal = input.subTotal ?? input.totalAmount ?? 0;
  const shippingFee = input.shippingFee ?? 0;
  const discountAmount = input.discountAmount ?? 0;
  const totalAmount = input.totalAmount ?? subTotal + shippingFee - discountAmount;

  return {
    storeId: input.storeId,
    customerId: input.customerId,
    orderCode: input.orderCode ?? null,
    shippingAddress: input.shippingAddress ?? null,
    shippingCity: input.shippingCity ?? null,
    shippingDistrict: input.shippingDistrict ?? null,
    shippingPostalCode: input.shippingPostalCode ?? null,
    subTotal,
    shippingFee,
    discountAmount,
    totalAmount,
    paymentMethod: input.paymentMethod ?? null,
    paymentStatus: input.paymentStatus ?? 'Pending',
    orderStatus: input.orderStatus ?? 'Pending',
    isActive: input.isActive ?? true,
    notes: input.notes ?? null,
  };
};

// Cập nhật đơn hàng (gửi đầy đủ payload theo OrdersUpdateRequest của BE)
export const updateOrder = async (orderId: number, orderData: any): Promise<Order> => {
  try {
    const response = await apiPut(`${API_BASE_URL}/${orderId}`, orderData);
    const result: ApiResponse<Order> = await handleApiResponse(response);
    return result.data;
  } catch (error) {
    console.error('Error updating order:', error);
    throw error;
  }
};

// Tiện ích: chuẩn hóa payload cập nhật theo OrdersUpdateRequest
export const buildOrderUpdatePayload = (order: Order, overrides?: Partial<Order>) => {
  const merged = { ...order, ...(overrides || {}) } as Order;
  return {
    orderId: merged.orderId,
    storeId: merged.storeId ?? 1, // Backend yêu cầu số, đảm bảo có giá trị
    customerId: merged.customerId,
    orderCode: merged.orderCode,
    shippingAddress: merged.shippingAddress ?? null,
    shippingCity: merged.shippingCity ?? null,
    shippingDistrict: merged.shippingDistrict ?? null,
    shippingPostalCode: merged.shippingPostalCode ?? null,
    subTotal: merged.subTotal ?? merged.totalAmount,
    shippingFee: merged.shippingFee ?? 0,
    discountAmount: merged.discountAmount ?? 0,
    totalAmount: merged.totalAmount,
    paymentMethod: merged.paymentMethod ?? null,
    paymentStatus: merged.paymentStatus ?? 'Pending',
    orderStatus: merged.orderStatus,
    isActive: merged.isActive ?? true,
    notes: merged.notes ?? null,
  };
};

// API: cập nhật trạng thái đơn hàng nhanh
export const updateOrderStatus = async (order: Order, newStatus: string, notes?: string): Promise<Order> => {
  const payload = buildOrderUpdatePayload(order, { orderStatus: newStatus, notes: notes ?? order.notes });
  return updateOrder(order.orderId, payload);
};

// Xóa đơn hàng
export const deleteOrder = async (orderId: number): Promise<void> => {
  try {
    const response = await apiDelete(`${API_BASE_URL}/${orderId}`);
    await handleApiResponse(response);
  } catch (error) {
    console.error('Error deleting order:', error);
    throw error;
  }
};

