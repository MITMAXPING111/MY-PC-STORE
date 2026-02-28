import React, { useEffect, useState } from 'react';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  Monitor,
  Cpu,
  CircuitBoard,
  Tv,
  Keyboard,
} from 'lucide-react';
import { DataTable, Column } from '../components/common/DataTable';
import { StatusBadge } from '../components/common/StatusBadge';
import { Order } from '../types';
import { getOrdersPaging } from '../services/ordersService';
import { getCustomerById } from '../services/customersService';
import {
  getDashboardStats,
  getTopSellingProducts,
  getRevenueByDays,
  TopProduct,
  RevenueByDay,
} from '../services/dashboardService';

interface StatCard {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
};

const formatCompactCurrency = (value: number) => {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)}B`;
  } else if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
};

export const Dashboard: React.FC = () => {
  // State management
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    lowStockProducts: 0,
  });
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [revenueData, setRevenueData] = useState<RevenueByDay[]>([]);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch all data in parallel
        const [statsData, topProductsData, ordersData, revenueByDays] = await Promise.all([
          getDashboardStats(),
          getTopSellingProducts(5),
          getOrdersPaging(1, 5),
          getRevenueByDays(7),
        ]);

        setStats(statsData);
        setTopProducts(topProductsData);
        setRevenueData(revenueByDays);

        // Fetch customer info for orders
        const ordersWithCustomers = await Promise.all(
          ordersData.items.map(async (order: Order) => {
            if (order.customerId && !order.customer) {
              try {
                const customer = await getCustomerById(order.customerId);
                return { ...order, customer: customer || undefined };
              } catch (error) {
                console.error(`Error fetching customer ${order.customerId}:`, error);
                return order;
              }
            }
            return order;
          })
        );

        setRecentOrders(ordersWithCustomers);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate max revenue for chart scaling
  const maxRevenue = Math.max(...revenueData.map(d => d.revenue), 1);

  const orderColumns: Column<Order>[] = [
    {
      key: 'orderCode',
      label: 'Mã đơn',
      render: (value) => <span className="text-red-600 font-medium">{value}</span>,
    },
    {
      key: 'customer',
      label: 'Khách hàng',
      render: (_value, row: Order) => (
        <div>
          <p className="text-sm font-medium">{row.customer?.fullName || 'N/A'}</p>
          <p className="text-xs text-gray-500">{row.customer?.phoneNumber || ''}</p>
        </div>
      ),
    },
    {
      key: 'totalAmount',
      label: 'Tổng tiền',
      render: (value) => <span className="font-semibold">{formatCurrency(value)}</span>,
    },
    {
      key: 'orderStatus',
      label: 'Trạng thái',
      render: (value) => {
        const statusMap: Record<string, 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled'> = {
          'Pending': 'pending',
          'Confirmed': 'confirmed',
          'Shipping': 'shipping',
          'Delivered': 'completed',
          'Cancelled': 'cancelled',
        };
        return <StatusBadge status={statusMap[value] || 'pending'} />;
      },
    },
  ];

  // Stat cards with real data
  const statCards: StatCard[] = [
    {
      title: 'Tổng doanh thu',
      value: loading ? '...' : formatCompactCurrency(stats.totalRevenue),
      change: 'Từ các đơn đã thanh toán',
      isPositive: true,
      icon: <DollarSign className="w-6 h-6" />,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      title: 'Tổng đơn hàng',
      value: loading ? '...' : stats.totalOrders.toString(),
      change: 'Tất cả đơn hàng',
      isPositive: true,
      icon: <ShoppingCart className="w-6 h-6" />,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Tổng khách hàng',
      value: loading ? '...' : stats.totalCustomers.toString(),
      change: 'Khách hàng đã đăng ký',
      isPositive: true,
      icon: <Users className="w-6 h-6" />,
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      title: 'Sản phẩm sắp hết',
      value: loading ? '...' : stats.lowStockProducts.toString(),
      change: 'Cần nhập thêm hàng',
      isPositive: false,
      icon: <Package className="w-6 h-6" />,
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
  ];

  return (
    <div>
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Xin chào! Đây là tổng quan hoạt động của cửa hàng.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-semibold mt-1 tracking-tight">{stat.value}</p>
                <p
                  className={`text-xs mt-1 flex items-center gap-1 ${stat.isPositive ? 'text-green-600' : 'text-red-600'
                    }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </p>
              </div>
              <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center ${stat.iconColor}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Doanh thu 7 ngày qua</h3>
            <div className="text-sm text-gray-500">
              {loading ? 'Đang tải...' : `Tổng: ${formatCompactCurrency(revenueData.reduce((sum, d) => sum + d.revenue, 0))}`}
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
              </div>
            ) : revenueData.length > 0 ? (
              revenueData.map((data, idx) => {
                const height = maxRevenue > 0 ? (data.revenue / maxRevenue) * 100 : 0;
                const date = new Date(data.date);
                const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
                const dayLabel = dayNames[date.getDay()];

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="relative w-full">
                      <div
                        className="w-full bg-red-500 rounded-t-lg transition-all hover:bg-red-600"
                        style={{ height: `${Math.max(height, 5)}%`, minHeight: '20px' }}
                        title={`${dayLabel}: ${formatCurrency(data.revenue)} (${data.orderCount} đơn)`}
                      ></div>
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {formatCompactCurrency(data.revenue)}
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{dayLabel}</span>
                  </div>
                );
              })
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                Không có dữ liệu
              </div>
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold mb-4">Sản phẩm bán chạy</h3>
          <div className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
              </div>
            ) : topProducts.length > 0 ? (
              topProducts.map((product) => {
                // Determine icon based on category or use default
                const getProductIcon = () => {
                  const categoryName = product.categoryName?.toLowerCase() || '';
                  if (categoryName.includes('cpu') || categoryName.includes('processor')) {
                    return <Cpu className="w-5 h-5 text-gray-400" />;
                  } else if (categoryName.includes('vga') || categoryName.includes('card')) {
                    return <CircuitBoard className="w-5 h-5 text-gray-400" />;
                  } else if (categoryName.includes('monitor') || categoryName.includes('màn')) {
                    return <Tv className="w-5 h-5 text-gray-400" />;
                  } else if (categoryName.includes('keyboard') || categoryName.includes('bàn phím')) {
                    return <Keyboard className="w-5 h-5 text-gray-400" />;
                  } else if (categoryName.includes('pc') || categoryName.includes('case')) {
                    return <Monitor className="w-5 h-5 text-gray-400" />;
                  }
                  return <Package className="w-5 h-5 text-gray-400" />;
                };

                return (
                  <div key={product.productId} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {product.featuredImage ? (
                        <img
                          src={product.featuredImage}
                          alt={product.productName}
                          className="w-full h-full object-cover rounded-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      <div className={product.featuredImage ? 'hidden' : ''}>
                        {getProductIcon()}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" title={product.productName}>
                        {product.productName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {product.salesCount} đã bán
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-green-600">
                      {formatCompactCurrency((product.discountPrice || product.price) * product.salesCount)}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="text-center text-gray-400 py-8">
                Không có dữ liệu
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold">Đơn hàng gần đây</h3>
          <a
            href="/orders"
            className="text-sm text-red-500 hover:text-red-600 font-medium"
          >
            Xem tất cả
          </a>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
          </div>
        ) : recentOrders.length > 0 ? (
          <DataTable columns={orderColumns} data={recentOrders} />
        ) : (
          <div className="text-center text-gray-400 py-12">
            Không có đơn hàng nào
          </div>
        )}
      </div>
    </div>
  );
};

