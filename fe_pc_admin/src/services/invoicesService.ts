import { ApiResponse, PageData } from './ordersService';

const API_BASE_URL = 'http://localhost:8080/api/v1/invoices';

export interface Invoice {
  invoiceId: number;
  orderId: number;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;
  totalAmount: number;
  taxAmount?: number;
  discountAmount?: number;
  paidAmount?: number;
  status: string;
  notes?: string;
  isActive?: boolean;
  createdDate?: string;
  updatedDate?: string;
}

/**
 * Lấy tổng số hóa đơn và tổng doanh thu
 * GET /api/v1/invoices/total
 */
export const getInvoicesTotal = async (): Promise<{ total: number; totalRevenue?: number }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/total`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<{ total: number; totalRevenue?: number }> = await response.json();
    return result.data || { total: 0, totalRevenue: 0 };
  } catch (error) {
    console.error('Error fetching invoices total:', error);
    throw error;
  }
};

/**
 * Lấy danh sách hóa đơn phân trang
 * GET /api/v1/invoices/paging?pageNumber=&pageSize=
 */
export const getInvoicesPaging = async (
  pageNumber: number = 1,
  pageSize: number = 10
): Promise<PageData<Invoice>> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/paging?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const result: ApiResponse<{ data: Invoice[]; current: number; pageSize: number; total: number }> =
      await response.json();
    const apiData: any = result.data;

    return {
      items: apiData?.data || [],
      pageNumber: apiData?.current || pageNumber,
      pageSize: apiData?.pageSize || pageSize,
      totalRecords: apiData?.total || 0,
    };
  } catch (error) {
    console.error('Error fetching invoices (paging):', error);
    throw error;
  }
};

/**
 * Lấy hóa đơn theo ID
 */
export const getInvoiceById = async (invoiceId: number): Promise<Invoice | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/${invoiceId}`);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result: ApiResponse<any> = await response.json();
    const data = (result.data as any)?.data ?? result.data;
    return data ?? null;
  } catch (error) {
    console.error(`Error fetching invoice ${invoiceId}:`, error);
    throw error;
  }
};

/**
 * Tìm kiếm hóa đơn
 */
export const searchInvoices = async (keyword: string): Promise<Invoice[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const result: ApiResponse<any> = await response.json();
    const data = (result.data as any)?.data ?? result.data;
    return (data || []) as Invoice[];
  } catch (error) {
    console.error('Error searching invoices:', error);
    throw error;
  }
};

/**
 * Thêm hóa đơn
 */
export const addInvoice = async (payload: any): Promise<Invoice> => {
  const response = await fetch(`${API_BASE_URL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const result: ApiResponse<any> = await response.json();
  return (result.data as any)?.data ?? result.data;
};

/**
 * Cập nhật hóa đơn
 */
export const updateInvoice = async (invoiceId: number, payload: any): Promise<Invoice> => {
  const response = await fetch(`${API_BASE_URL}/${invoiceId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const result: ApiResponse<any> = await response.json();
  return (result.data as any)?.data ?? result.data;
};

/**
 * Xóa hóa đơn
 */
export const deleteInvoice = async (invoiceId: number): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/${invoiceId}`, { method: 'DELETE' });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
};

