import React, { useEffect, useMemo, useState } from 'react';
import { FileText, Eye, DollarSign, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DataTable, Column } from '../components/common/DataTable';
import { Pagination } from '../components/common/Pagination';
import { getOrdersPaging, searchOrders } from '../services/ordersService';
import { getCustomerById } from '../services/customersService';
import { Order } from '../types';

const formatCurrency = (value?: number) => {
  if (value === undefined || value === null) return 'N/A';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
};

const formatDate = (dateString?: string) => {
  if (!dateString) return 'N/A';
  try {
    return new Date(dateString).toLocaleDateString('vi-VN');
  } catch {
    return dateString;
  }
};

export const Revenue: React.FC = () => {
  const navigate = useNavigate();

  const [items, setItems] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [filters, setFilters] = useState({ search: '' });

  // Stats
  const [stats, setStats] = useState<{ total: number; totalRevenue: number }>({
    total: 0,
    totalRevenue: 0,
  });
  const [statsLoading, setStatsLoading] = useState(true);

  const itemsPerPage = 10;
  const totalPages = useMemo(() => Math.ceil(totalItems / itemsPerPage), [totalItems]);

  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      // Tính toán từ danh sách đơn hàng đã thanh toán (Paid)
      const allOrders = await getOrdersPaging(1, 1000); // Lấy tất cả đơn hàng
      const paidOrders = allOrders.items.filter((order: Order) =>
        order.paymentStatus === 'Paid'
      );

      const totalRevenue = paidOrders.reduce((sum: number, order: Order) =>
        sum + (order.totalAmount || 0), 0
      );

      setStats({
        total: paidOrders.length,
        totalRevenue: totalRevenue,
      });
    } catch (e) {
      console.error('Error fetching stats:', e);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      let orders: Order[] = [];

      if (filters.search.trim()) {
        orders = await searchOrders(filters.search.trim());
        setTotalItems(orders.length);
      } else {
        const paging = await getOrdersPaging(currentPage, itemsPerPage);
        orders = paging.items;
        setTotalItems(paging.totalRecords || paging.items.length);
      }

      // Fetch customer information for each order
      const ordersWithCustomers = await Promise.all(
        orders.map(async (order) => {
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

      setItems(ordersWithCustomers);
    } catch (e: any) {
      console.error('Error fetching orders:', e);
      const errorMessage = e?.message || 'Lỗi khi tải dữ liệu đơn hàng';
      setError(`${errorMessage}. Vui lòng kiểm tra xem API backend có đang chạy không.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchData();
  };

  const columns: Column<Order>[] = [
    { key: 'orderId', label: '#', render: (v) => <span className="text-gray-700">{v}</span>, width: '80px' },
    {
      key: 'orderCode',
      label: 'Mã đơn hàng',
      render: (v) => <span className="text-blue-600 font-medium">{v || 'N/A'}</span>,
      width: '140px',
    },
    {
      key: 'customer',
      label: 'Khách hàng',
      render: (_v, row) => <span className="text-gray-700">{row.customer?.fullName || 'N/A'}</span>,
      width: '150px',
    },
    {
      key: 'orderDate',
      label: 'Ngày đặt',
      render: (v) => <span className="text-sm">{formatDate(v)}</span>,
      width: '120px',
    },
    {
      key: 'totalAmount',
      label: 'Tổng tiền',
      render: (v) => <span className="font-semibold text-green-600">{formatCurrency(v)}</span>,
      width: '160px',
    },
    {
      key: 'paymentMethod',
      label: 'Phương thức',
      render: (v) => <span className="text-gray-700">{v || 'N/A'}</span>,
      width: '120px',
    },
    {
      key: 'paymentStatus',
      label: 'Trạng thái TT',
      render: (v) => {
        const statusColors: Record<string, string> = {
          Paid: 'bg-green-100 text-green-700',
          Pending: 'bg-yellow-100 text-yellow-700',
          Cancelled: 'bg-red-100 text-red-700',
        };
        const colorClass = statusColors[v] || 'bg-gray-100 text-gray-700';
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
            {v === 'Paid' ? 'Đã thanh toán' : v === 'Pending' ? 'Chờ thanh toán' : v || 'N/A'}
          </span>
        );
      },
      width: '140px',
    },
    {
      key: 'notes',
      label: 'Ghi chú',
      render: (v) => (
        <span className="text-gray-600 text-sm truncate max-w-[150px] inline-block">
          {v || '-'}
        </span>
      ),
      width: '150px',
    },
    {
      key: 'orderId',
      label: 'Thao tác',
      render: (_v, row) => (
        <div className="flex items-center gap-2">
          <button
            title="Xem chi tiết"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/orders/${row.orderId}`);
            }}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      ),
      width: '120px',
    },
  ];

  // Calculate total revenue from current items (only paid orders)
  const currentPageRevenue = items
    .filter(item => item.paymentStatus === 'Paid')
    .reduce((sum, item) => sum + (item.totalAmount || 0), 0);

  // Calculate total amount from all current items (including pending)
  const currentPageTotal = items.reduce((sum, item) => sum + (item.totalAmount || 0), 0);

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-gray-700" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Báo cáo doanh thu</h1>
            <p className="text-sm text-gray-500 mt-1">Quản lý đơn hàng đã thanh toán và theo dõi doanh thu</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 flex-1 min-w-48"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? 'Đang tìm...' : 'Tìm kiếm'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Tổng đơn hàng</p>
              <p className="text-2xl font-semibold tracking-tight">
                {statsLoading ? (
                  <span className="inline-block animate-pulse bg-gray-200 h-8 w-20 rounded"></span>
                ) : (
                  stats.total.toLocaleString('vi-VN')
                )}
              </p>
              <p className="text-xs mt-2 flex items-center gap-1 text-blue-600">
                <TrendingUp className="w-3 h-3" />
                Tổng số đơn đã thanh toán
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
              <FileText className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Tổng doanh thu</p>
              <p className="text-2xl font-semibold tracking-tight text-green-600">
                {statsLoading ? (
                  <span className="inline-block animate-pulse bg-gray-200 h-8 w-32 rounded"></span>
                ) : (
                  formatCurrency(stats.totalRevenue)
                )}
              </p>
              <p className="text-xs mt-2 flex items-center gap-1 text-green-600">
                <TrendingUp className="w-3 h-3" />
                Từ các đơn hàng đã thanh toán
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-600 to-rose-500 rounded-xl p-5 shadow-sm text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm opacity-90 mb-1">Doanh thu trang này</p>
              <p className="text-2xl font-semibold tracking-tight">
                {loading ? '...' : formatCurrency(currentPageRevenue)}
              </p>
              <p className="text-xs mt-2 opacity-80">
                Từ {items.length} đơn hàng hiện tại
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <DataTable
          columns={columns as any}
          data={items}
          loading={loading}
          emptyMessage={error || 'Không có dữ liệu'}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

