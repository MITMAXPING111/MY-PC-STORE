import React, { useEffect, useMemo, useState } from 'react';
import { Eye, Edit2, Trash2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Customer } from '../../types';
import { getCustomersPaging, searchCustomers, deleteCustomer } from '../../services/customersService';
import { getAllOrders } from '../../services/ordersService';
import { useToast } from '../../components/common/ToastProvider';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

const formatCurrency = (value: number = 0) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
};

export const CustomerList: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmState, setConfirmState] = useState<{ open: boolean; customer: Customer | null; message: string; variant: 'primary' | 'danger' }>(
    { open: false, customer: null, message: '', variant: 'danger' }
  );
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [refresh, setRefresh] = useState(0);

  const itemsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        let list: Customer[] = [];
        let total = 0;

        if (searchQuery.trim()) {
          const searchList = await searchCustomers(searchQuery.trim());
          list = (searchList || []) as Customer[];
          total = list.length;
        } else {
          const pageData = await getCustomersPaging(currentPage, itemsPerPage);
          list = pageData.items || [];
          total = pageData.totalRecords || 0;
        }

        // Lấy đơn hàng và tính tổng chi tiêu/đơn hàng theo customerId
        try {
          const orders = await getAllOrders();
          const statsMap = new Map<number, { totalOrders: number; totalSpent: number }>();
          for (const od of orders || []) {
            const cid = Number((od as any).customerId);
            if (!cid) continue;
            const cur = statsMap.get(cid) || { totalOrders: 0, totalSpent: 0 };
            cur.totalOrders += 1;
            const amount = Number((od as any).totalAmount || 0);
            cur.totalSpent += isNaN(amount) ? 0 : amount;
            statsMap.set(cid, cur);
          }
          // Ghép vào danh sách khách hàng
          list = list.map((c) => {
            const cid = Number((c as any).customerId);
            const st = statsMap.get(cid) || { totalOrders: 0, totalSpent: 0 };
            return { ...c, totalOrders: st.totalOrders, totalSpent: st.totalSpent } as Customer;
          });
        } catch (aggErr) {
          // Nếu tính toán thất bại thì vẫn hiển thị list cơ bản
          console.warn('Không thể thống kê đơn hàng theo khách hàng:', aggErr);
        }

        setCustomers(list);
        setTotalItems(total);
      } catch (e) {
        console.error('Error loading customers:', e);
        setError('Lỗi khi tải danh sách khách hàng');
        setCustomers([]);
        setTotalItems(0);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage, searchQuery, refresh]);

  const totalPages = useMemo(() => Math.ceil((totalItems || 0) / itemsPerPage), [totalItems]);

  const paginatedData = useMemo(() => {
    if (searchQuery.trim()) {
      const start = (currentPage - 1) * itemsPerPage;
      const end = currentPage * itemsPerPage;
      return customers.slice(start, end);
    }
    return customers;
  }, [customers, currentPage, itemsPerPage, searchQuery]);

  const handleCreate = () => navigate('/customers/new');
  const handleView = (id: number) => navigate(`/customers/${id}`);
  const handleEdit = (id: number) => navigate(`/customers/${id}/edit`);
  const openDelete = (customer: Customer) => setConfirmState({ open: true, customer, message: `Xóa khách hàng ${customer.fullName}?`, variant: 'danger' });
  const closeDialog = () => setConfirmState({ open: false, customer: null, message: '', variant: 'danger' });
  const executeDelete = async () => {
    if (!confirmState.customer) return;
    try {
      setConfirmLoading(true);
      await deleteCustomer(confirmState.customer.customerId);
      showToast({ type: 'success', message: 'Xóa khách hàng thành công' });
      setRefresh((v) => v + 1);
    } catch (e) {
      console.error(e);
      showToast({ type: 'error', message: 'Xóa khách hàng thất bại' });
    } finally {
      setConfirmLoading(false);
      closeDialog();
    }
  };

  const customerColumns: Column<Customer>[] = [
    {
      key: 'fullName',
      label: 'Tên khách hàng',
      render: (_value, row: Customer) => (
        <div>
          <p className="text-sm font-medium">{row.fullName || '-'}</p>
          {row.email && <p className="text-xs text-gray-500">{row.email}</p>}
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'Điện thoại',
      render: (value, row) => <span className="text-sm">{value || row.phoneNumber || '-'}</span>,
    },
    {
      key: 'totalOrders',
      label: 'Đơn hàng',
      render: (value) => <span className="text-sm font-medium">{value ?? '-'}</span>,
    },
    {
      key: 'totalSpent',
      label: 'Tổng chi tiêu',
      render: (value) => (
        <span className="text-sm font-semibold">{value != null ? formatCurrency(Number(value)) : '-'}</span>
      ),
    },
    {
      key: 'isActive',
      label: 'Trạng thái',
      render: (_value, row) => (
        <StatusBadge status={row.isActive ? 'active_general' : 'inactive_general'} />
      ),
    },
    {
      key: 'customerId',
      label: 'Thao tác',
      render: (_val, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); handleView((row as any).customerId); }}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Xem chi tiết"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleEdit((row as any).customerId); }}
            className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded-lg transition"
            title="Chỉnh sửa"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); openDelete(row as Customer); }}
            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Xóa"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Quản lý khách hàng</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý thông tin khách hàng</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCreate}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition w-fit"
          >
            <Plus className="w-4 h-4" /> Thêm khách hàng
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Tìm khách hàng (tên, email, điện thoại)..."
            value={searchQuery}
            onChange={(e) => {
              setCurrentPage(1);
              setSearchQuery(e.target.value);
            }}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500"
          />
          {/* Optional: button to clear search */}
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="px-3 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50"
            >
              Xóa
            </button>
          )}
        </div>
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <DataTable
          columns={customerColumns}
          data={paginatedData}
          selectable
          selectedRows={selectedRows}
          onSelectRows={setSelectedRows}
          loading={loading}
        />

        <ConfirmDialog
          open={confirmState.open}
          title="Xóa khách hàng"
          message={confirmState.message}
          variant={confirmState.variant}
          loading={confirmLoading}
          onCancel={closeDialog}
          onConfirm={executeDelete}
        />

        {/* Pagination */}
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

