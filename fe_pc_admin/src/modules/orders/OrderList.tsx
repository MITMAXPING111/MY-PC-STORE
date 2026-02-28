import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Eye, Check, X, Edit3, Plus } from 'lucide-react';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Order } from '../../types';
import { getOrdersPaging, searchOrders, updateOrderStatus, getAllOrders } from '../../services/ordersService';
import { getCustomerById } from '../../services/customersService';

import { useToast } from '../../components/common/ToastProvider';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { exportToExcel } from '../../utils/exportUtils';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
};

export const OrderList: React.FC = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Order[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    status: '',
    dateRange: '',
    search: '',
  });

  const { showToast } = useToast();
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    order: Order | null;
    action: 'confirm' | 'cancel' | null;
    message: string;
    variant: 'primary' | 'danger';
  }>({ open: false, order: null, action: null, message: '', variant: 'primary' });
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [exporting, setExporting] = useState(false);


  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const [searchTrigger, setSearchTrigger] = useState(0);

  // Fetch orders and their customer details
  useEffect(() => {
    const fetchOrdersAndCustomers = async () => {
      setLoading(true);
      setError(null);
      try {
        let orderData;
        if (filters.search.trim()) {
          const searchResult = await searchOrders(filters.search);
          orderData = { items: searchResult, totalRecords: searchResult.length };
        } else {
          orderData = await getOrdersPaging(currentPage, itemsPerPage);
        }

        const ordersWithCustomers = await Promise.all(
          (orderData.items || []).map(async (order) => {
            try {
              const customer = await getCustomerById(order.customerId);
              return { ...order, customer: customer || undefined };
            } catch (customerError) {
              console.error(`Failed to fetch customer ${order.customerId}`, customerError);
              return order; // Return order without customer info on error
            }
          })
        );

        setOrders(ordersWithCustomers);
        setTotalItems(orderData.totalRecords || 0);

      } catch (err) {
        setError('Lỗi khi tải danh sách đơn hàng');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrdersAndCustomers();
  }, [currentPage, searchTrigger]);

  const handleSearch = () => {
    setCurrentPage(1);
    setSearchTrigger(prev => prev + 1);
  };
  const handleCreateOrder = () => navigate('/orders/new');

  const handleEditOrder = (orderId: number) => {
    navigate(`/orders/${orderId}/edit`);
  };


  const handleViewDetails = (orderId: number) => {
    navigate(`/orders/${orderId}`);
  };

  const handleExportExcel = async () => {
    setExporting(true);
    try {
      const allOrders = await getAllOrders();

      // Lấy tên khách hàng cho tất cả đơn hàng
      const ordersWithCustomers = await Promise.all(
        allOrders.map(async (order) => {
          try {
            const customer = await getCustomerById(order.customerId);
            return { ...order, customerName: customer?.fullName || 'N/A' };
          } catch {
            return { ...order, customerName: 'Lỗi tải tên' };
          }
        })
      );

      const headers = {
        orderCode: 'Mã đơn',
        customerName: 'Khách hàng',
        totalAmount: 'Tổng tiền',
        paymentStatus: 'Thanh toán',
        orderStatus: 'Trạng thái',
        orderDate: 'Ngày đặt',
      };

      // Định dạng lại dữ liệu trước khi xuất
      const dataForExport = ordersWithCustomers.map(o => ({
        ...o,
        orderDate: o.orderDate ? new Date(o.orderDate).toLocaleDateString('vi-VN') : 'N/A',
        paymentStatus: o.paymentStatus === 'Paid' ? 'Đã thanh toán' : (o.paymentStatus === 'Failed' ? 'Thất bại' : 'Chưa thanh toán'),
      }));

      exportToExcel(dataForExport, headers, `DanhSachDonHang_${new Date().toISOString().split('T')[0]}`);

      showToast({ type: 'success', message: 'Xuất file Excel thành công!' });

    } catch (err) {
      console.error('Failed to export Excel:', err);
      showToast({ type: 'error', message: 'Có lỗi xảy ra khi xuất file.' });
    } finally {
      setExporting(false);
    }
  };


  // Mở dialog xác nhận với hành động tương ứng
  const openConfirm = (order: Order, action: 'confirm' | 'cancel') => {
    setConfirmState({
      open: true,
      order,
      action,
      message:
        action === 'confirm'
          ? `Xác nhận đơn hàng ${order.orderCode}?`
          : `Bạn chắc chắn muốn hủy đơn ${order.orderCode}?`,
      variant: action === 'confirm' ? 'primary' : 'danger',
    });
  };

  // Xử lý khi nhấn nút Xác nhận trong dialog
  const executeConfirm = async () => {
    if (!confirmState.order || !confirmState.action) return;
    const ord = confirmState.order;
    const action = confirmState.action;
    const nextStatus = action === 'confirm' ? 'Confirmed' : 'Cancelled';
    try {
      setConfirmLoading(true);
      await updateOrderStatus(ord, nextStatus);
      setOrders((prev) =>
        prev.map((o) => (o.orderId === ord.orderId ? { ...o, orderStatus: nextStatus } : o))
      );
      showToast({
        type: 'success',
        message: action === 'confirm' ? 'Xác nhận đơn hàng thành công.' : 'Hủy đơn hàng thành công.',
      });
    } catch (e) {
      console.error(e);
      showToast({ type: 'error', message: 'Cập nhật trạng thái thất bại.' });
    } finally {
      setConfirmLoading(false);
      setConfirmState({ open: false, order: null, action: null, message: '', variant: 'primary' });
    }
  };

  const handleConfirmOrderClick = (order: Order) => openConfirm(order, 'confirm');
  const handleCancelOrderClick = (order: Order) => openConfirm(order, 'cancel');


  const paginatedData = orders;

  const orderColumns: Column<Order>[] = [
    {
      key: 'orderCode',
      label: 'Mã đơn',
      render: (_, record) => <span className="text-red-600 font-medium">{record.orderCode}</span>,
    },
    {
      key: 'customer',
      label: 'Khách hàng',
      render: (_, record) => (
        <div>
          <p className="text-sm font-medium">
            {record.customer ? record.customer.fullName : 'Đang tải...'}
          </p>
          {record.customer?.phone && <p className="text-xs text-gray-500">{record.customer.phone}</p>}
        </div>
      ),
    },
    {
      key: 'totalAmount',
      label: 'Tổng tiền',
      render: (_, record) => <span className="font-semibold">{formatCurrency(record.totalAmount || 0)}</span>,
    },
    {
      key: 'paymentStatus',
      label: 'Thanh toán',
      render: (_, record) => {
        const statusMap: Record<string, string> = {
          'Paid': 'Đã thanh toán',
          'Pending': 'Chưa thanh toán',
          'Failed': 'Thất bại',
        };
        return <span className="text-xs text-gray-600">{statusMap[record.paymentStatus as string] || record.paymentStatus || 'N/A'}</span>;
      },
    },
    {
      key: 'orderStatus',
      label: 'Trạng thái',
      render: (_, record) => <StatusBadge status={(record.orderStatus || '').toLowerCase()} />,
    },
    {
      key: 'orderDate',
      label: 'Ngày đặt',
      render: (_, record) => {
        if (!record.orderDate) return 'N/A';
        try {
          return new Date(record.orderDate).toLocaleDateString('vi-VN');
        } catch {
          return 'N/A';
        }
      },
    },
    {
      key: 'orderId',
      label: 'Thao tác',
      render: (_: any, record) => {
        const orderId = record.orderId as number;
        const status = record.orderStatus as string;
        const canConfirm = (status || '') === 'Pending';
        const canCancel = !['Completed', 'Cancelled'].includes(status || '');
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleViewDetails(orderId)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
              title="Xem chi tiết"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleEditOrder(orderId)}
              className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition"
              title="Chỉnh sửa"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => canConfirm && handleConfirmOrderClick(record as Order)}
              disabled={!canConfirm}
              className={`p-1.5 rounded-lg transition ${canConfirm ? 'text-green-600 hover:bg-green-50' : 'text-gray-300 cursor-not-allowed'}`}
              title="Xác nhận"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={() => canCancel && handleCancelOrderClick(record as Order)}
              disabled={!canCancel}
              className={`p-1.5 rounded-lg transition ${canCancel ? 'text-red-600 hover:bg-red-50' : 'text-gray-300 cursor-not-allowed'}`}
              title="Hủy"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Quản lý đơn hàng</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý và xử lý các đơn hàng của khách hàng
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCreateOrder}
            className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition w-fit"
          >
            <Plus className="w-4 h-4" /> Tạo đơn hàng
          </button>
          <button
            onClick={handleExportExcel}
            disabled={exporting}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition w-fit disabled:opacity-50 disabled:cursor-wait"
          >
            {exporting ? (
              <>
                <Download className="w-4 h-4 animate-pulse" />
                Đang xuất...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Xuất Excel
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="Pending">Chờ xác nhận</option>
            <option value="Confirmed">Đã xác nhận</option>
            <option value="Shipping">Đang giao</option>
            <option value="Completed">Hoàn thành</option>
            <option value="Cancelled">Đã hủy</option>
          </select>

          <select
            value={filters.dateRange}
            onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500"
          >
            <option value="">Thời gian</option>
            <option value="today">Hôm nay</option>
            <option value="7days">7 ngày qua</option>
            <option value="30days">30 ngày qua</option>
            <option value="custom">Tùy chọn</option>
          </select>

          <input
            type="text"
            placeholder="Tìm mã đơn, khách hàng..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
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
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <p className="text-gray-500">Đang tải dữ liệu...</p>
          </div>
        ) : paginatedData.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500">Không có dữ liệu</p>
          </div>
        ) : (
          <>
            <DataTable
              columns={orderColumns}
              data={paginatedData}
              selectable
              selectedRows={selectedRows}
              onSelectRows={setSelectedRows}
            />

            <ConfirmDialog
              open={confirmState.open}
              title={confirmState.action === 'cancel' ? 'Hủy đơn hàng' : 'Xác nhận đơn hàng'}
              message={confirmState.message}
              variant={confirmState.variant}
              loading={confirmLoading}
              onCancel={() =>
                setConfirmState({ open: false, order: null, action: null, message: '', variant: 'primary' })
              }
              onConfirm={executeConfirm}
            />

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
};

