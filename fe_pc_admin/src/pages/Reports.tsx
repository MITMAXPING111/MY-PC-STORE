import React, { useEffect, useState } from 'react';
import { BarChart3, Package, ShoppingCart, Users, Star, TrendingUp, TrendingDown } from 'lucide-react';
import { getOrdersTotal } from '../services/ordersService';
import { getProductsTotal } from '../services/productsService';
import { getCustomersTotal } from '../services/customersService';
import { getReviewsTotal } from '../services/reviewsService';

interface StatCard {
  title: string;
  value: string;
  loading: boolean;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
  change?: string;
  isPositive?: boolean;
}

export const Reports: React.FC = () => {
  const [stats, setStats] = useState<{
    orders: number;
    products: number;
    customers: number;
    reviews: number;
  }>({
    orders: 0,
    products: 0,
    customers: 0,
    reviews: 0,
  });

  const [loading, setLoading] = useState<{
    orders: boolean;
    products: boolean;
    customers: boolean;
    reviews: boolean;
  }>({
    orders: true,
    products: true,
    customers: true,
    reviews: true,
  });

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch orders total
        try {
          const ordersData = await getOrdersTotal();
          setStats((prev) => ({ ...prev, orders: ordersData.total }));
          setLoading((prev) => ({ ...prev, orders: false }));
        } catch (err) {
          console.error('Error fetching orders total:', err);
          setLoading((prev) => ({ ...prev, orders: false }));
        }

        // Fetch products total
        try {
          const productsData = await getProductsTotal();
          setStats((prev) => ({ ...prev, products: productsData.total }));
          setLoading((prev) => ({ ...prev, products: false }));
        } catch (err) {
          console.error('Error fetching products total:', err);
          setLoading((prev) => ({ ...prev, products: false }));
        }

        // Fetch customers total
        try {
          const customersData = await getCustomersTotal();
          setStats((prev) => ({ ...prev, customers: customersData.total }));
          setLoading((prev) => ({ ...prev, customers: false }));
        } catch (err) {
          console.error('Error fetching customers total:', err);
          setLoading((prev) => ({ ...prev, customers: false }));
        }

        // Fetch reviews total
        try {
          const reviewsData = await getReviewsTotal();
          setStats((prev) => ({ ...prev, reviews: reviewsData.total }));
          setLoading((prev) => ({ ...prev, reviews: false }));
        } catch (err) {
          console.error('Error fetching reviews total:', err);
          setLoading((prev) => ({ ...prev, reviews: false }));
        }
      } catch (err) {
        console.error('Error fetching statistics:', err);
        setError('Lỗi khi tải dữ liệu thống kê');
      }
    };

    fetchStats();
  }, []);

  const statCards: StatCard[] = [
    {
      title: 'Tổng đơn hàng',
      value: loading.orders ? '...' : stats.orders.toLocaleString('vi-VN'),
      loading: loading.orders,
      icon: <ShoppingCart className="w-6 h-6" />,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      change: '+12% so với tháng trước',
      isPositive: true,
    },
    {
      title: 'Tổng sản phẩm',
      value: loading.products ? '...' : stats.products.toLocaleString('vi-VN'),
      loading: loading.products,
      icon: <Package className="w-6 h-6" />,
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600',
      change: '+8% so với tháng trước',
      isPositive: true,
    },
    {
      title: 'Tổng khách hàng',
      value: loading.customers ? '...' : stats.customers.toLocaleString('vi-VN'),
      loading: loading.customers,
      icon: <Users className="w-6 h-6" />,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600',
      change: '+23% so với tháng trước',
      isPositive: true,
    },
    {
      title: 'Tổng đánh giá',
      value: loading.reviews ? '...' : stats.reviews.toLocaleString('vi-VN'),
      loading: loading.reviews,
      icon: <Star className="w-6 h-6" />,
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600',
      change: '+5% so với tháng trước',
      isPositive: true,
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-gray-700" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Thống kê</h1>
            <p className="text-sm text-gray-500 mt-1">Tổng quan về hoạt động kinh doanh</p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                <p className="text-2xl font-semibold tracking-tight">
                  {stat.loading ? (
                    <span className="inline-block animate-pulse bg-gray-200 h-8 w-20 rounded"></span>
                  ) : (
                    stat.value
                  )}
                </p>
                {stat.change && (
                  <p
                    className={`text-xs mt-2 flex items-center gap-1 ${
                      stat.isPositive ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stat.isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {stat.change}
                  </p>
                )}
              </div>
              <div
                className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center ${stat.iconColor} flex-shrink-0`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Summary Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4">Tóm tắt hoạt động</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Đơn hàng</p>
                  <p className="text-xs text-gray-500">Tổng số đơn hàng trong hệ thống</p>
                </div>
              </div>
              <span className="text-lg font-semibold text-blue-600">
                {loading.orders ? '...' : stats.orders.toLocaleString('vi-VN')}
              </span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Sản phẩm</p>
                  <p className="text-xs text-gray-500">Tổng số sản phẩm đang bán</p>
                </div>
              </div>
              <span className="text-lg font-semibold text-purple-600">
                {loading.products ? '...' : stats.products.toLocaleString('vi-VN')}
              </span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Khách hàng</p>
                  <p className="text-xs text-gray-500">Tổng số khách hàng đã đăng ký</p>
                </div>
              </div>
              <span className="text-lg font-semibold text-green-600">
                {loading.customers ? '...' : stats.customers.toLocaleString('vi-VN')}
              </span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Đánh giá</p>
                  <p className="text-xs text-gray-500">Tổng số đánh giá từ khách hàng</p>
                </div>
              </div>
              <span className="text-lg font-semibold text-orange-600">
                {loading.reviews ? '...' : stats.reviews.toLocaleString('vi-VN')}
              </span>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-gradient-to-br from-red-600 to-rose-500 rounded-xl shadow-sm p-6 text-white">
          <h3 className="font-semibold text-lg mb-4">Thông tin hệ thống</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span className="text-sm opacity-90">Phiên bản</span>
              <span className="font-medium">v1.0.0</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span className="text-sm opacity-90">Cập nhật lần cuối</span>
              <span className="font-medium">{new Date().toLocaleDateString('vi-VN')}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span className="text-sm opacity-90">Trạng thái hệ thống</span>
              <span className="font-medium flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Hoạt động
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm opacity-90">Môi trường</span>
              <span className="font-medium">Development</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

