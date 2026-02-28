import { apiGet, handleApiResponse } from '../utils/apiHelper';

const API_BASE_URL = '/api/v1';

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  lowStockProducts: number;
}

export interface TopProduct {
  productId: number;
  productName: string;
  salesCount: number;
  price: number;
  discountPrice?: number;
  categoryId?: number;
  categoryName?: string;
  featuredImage?: string;
  rating?: number;
}

export interface RevenueByDay {
  date: string;
  revenue: number;
  orderCount: number;
}

// Lấy tổng số đơn hàng
export const getOrdersTotal = async (): Promise<number> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/orders/total`);
    const result = await handleApiResponse(response);
    return result.data?.total || 0;
  } catch (error) {
    console.error('Error fetching orders total:', error);
    return 0;
  }
};

// Lấy tổng số khách hàng
export const getCustomersTotal = async (): Promise<number> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/customers/total`);
    const result = await handleApiResponse(response);
    return result.data?.total || 0;
  } catch (error) {
    console.error('Error fetching customers total:', error);
    return 0;
  }
};

// Lấy tổng số sản phẩm
export const getProductsTotal = async (): Promise<number> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/products/total`);
    const result = await handleApiResponse(response);
    return result.data?.total || 0;
  } catch (error) {
    console.error('Error fetching products total:', error);
    return 0;
  }
};

// Lấy danh sách sản phẩm bán chạy
export const getTopSellingProducts = async (topN: number = 5): Promise<TopProduct[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/products/top-selling?topN=${topN}`);
    const result = await handleApiResponse(response);
    const data = result.data?.data || result.data || [];
    return data;
  } catch (error) {
    console.error('Error fetching top selling products:', error);
    return [];
  }
};

// Lấy số lượng sản phẩm sắp hết hàng (tồn kho < 10)
export const getLowStockProductsCount = async (): Promise<number> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/inventory/paging?pageNumber=1&pageSize=1000`);
    const result = await handleApiResponse(response);
    const items = result.data?.data || [];
    // Đếm số sản phẩm có quantity < 10
    const lowStockCount = items.filter((item: any) => item.quantity < 10).length;
    return lowStockCount;
  } catch (error) {
    console.error('Error fetching low stock products:', error);
    return 0;
  }
};

// Tính tổng doanh thu từ các đơn hàng đã thanh toán
export const getTotalRevenue = async (): Promise<number> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/orders/paging?pageNumber=1&pageSize=1000`);
    const result = await handleApiResponse(response);
    const orders = result.data?.data || [];
    // Tính tổng doanh thu từ các đơn đã thanh toán
    const totalRevenue = orders
      .filter((order: any) => order.paymentStatus === 'Paid')
      .reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0);
    return totalRevenue;
  } catch (error) {
    console.error('Error calculating total revenue:', error);
    return 0;
  }
};

// Lấy doanh thu theo ngày (7 ngày gần nhất)
export const getRevenueByDays = async (days: number = 7): Promise<RevenueByDay[]> => {
  try {
    const response = await apiGet(`${API_BASE_URL}/orders/paging?pageNumber=1&pageSize=1000`);
    const result = await handleApiResponse(response);
    const orders = result.data?.data || [];

    // Tạo map để nhóm doanh thu theo ngày
    const revenueMap = new Map<string, { revenue: number; count: number }>();

    // Lấy ngày hiện tại và 6 ngày trước
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      revenueMap.set(dateStr, { revenue: 0, count: 0 });
    }

    // Tính doanh thu cho mỗi ngày
    orders
      .filter((order: any) => order.paymentStatus === 'Paid')
      .forEach((order: any) => {
        const orderDate = new Date(order.orderDate).toISOString().split('T')[0];
        if (revenueMap.has(orderDate)) {
          const current = revenueMap.get(orderDate)!;
          revenueMap.set(orderDate, {
            revenue: current.revenue + (order.totalAmount || 0),
            count: current.count + 1,
          });
        }
      });

    // Chuyển đổi map thành array
    return Array.from(revenueMap.entries()).map(([date, data]) => ({
      date,
      revenue: data.revenue,
      orderCount: data.count,
    }));
  } catch (error) {
    console.error('Error fetching revenue by days:', error);
    return [];
  }
};

// Lấy tất cả thống kê cho dashboard
export const getDashboardStats = async (): Promise<DashboardStats> => {
  try {
    const [totalOrders, totalRevenue, totalCustomers, lowStockProducts] = await Promise.all([
      getOrdersTotal(),
      getTotalRevenue(),
      getCustomersTotal(),
      getLowStockProductsCount(),
    ]);

    return {
      totalOrders,
      totalRevenue,
      totalCustomers,
      lowStockProducts,
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return {
      totalOrders: 0,
      totalRevenue: 0,
      totalCustomers: 0,
      lowStockProducts: 0,
    };
  }
};

