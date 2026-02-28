import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Product } from '../../types';
import { deleteProduct, listProductsPaging, ListPagingParams } from '../../services/productsService';
import { getCategories, CategoryItem } from '../../services/categoriesService';
import { useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { useToast } from '../../components/common/ToastProvider';

const formatCurrency = (value: number) => {
  if (value === undefined || value === null) return '-';
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
};

export const ProductList: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRows, setSelectedRows] = useState<Product[]>([]);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
  });
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [items, setItems] = useState<Product[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalRecords / pageSize)), [totalRecords, pageSize]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const params: ListPagingParams = {
        pageNumber: currentPage,
        pageSize,
        keyword: filters.search || undefined,
        isActive: statusFilter === 'all' ? undefined : statusFilter === 'active',
        categoryId: filters.category ? Number(filters.category) : undefined,
      };
      const page = await listProductsPaging(params);
      setItems(page.items as Product[]);
      setTotalRecords(page.totalRecords);
    } catch (e) {
      console.error(e);
      setItems([]);
      setTotalRecords(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await getCategories();
        setCategories(cats);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageSize, statusFilter, filters.category]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchData();
  };

  const onDelete = (id: number) => {
    setDeletingId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingId) return;
    try {
      await deleteProduct(deletingId);
      showToast({ type: 'success', message: 'Xóa sản phẩm thành công' });
      setConfirmOpen(false);
      setDeletingId(null);
      fetchData();
    } catch (e: any) {
      showToast({ type: 'error', message: 'Xóa sản phẩm thất bại' });
    }
  };

  const productColumns: Column<Product>[] = [
    {
      key: 'productName',
      label: 'Tên sản phẩm',
      render: (value, row: Product) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
            {row.featuredImage ? (
              <img
                src={row.featuredImage}
                alt={value}
                className="w-10 h-10 rounded-lg object-cover"
              />
            ) : (
              <div className="w-10 h-10 bg-gray-200 rounded-lg" />
            )}
          </div>
          <div>
            <p className="text-sm font-medium">{value || '-'}</p>
            {Boolean((row as any).categoryName) && (
              <p className="text-xs text-gray-500">{(row as any).categoryName}</p>
            )}
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Giá',
      render: (value) => <span className="font-semibold">{formatCurrency(value)}</span>,
    },
    {
      key: 'stockQuantity',
      label: 'Kho',
      render: (value: any, row: Product) => (
        <div>
          <p className="text-sm font-medium">{value ?? (row as any).quantity ?? '-'}</p>
          <p className="text-xs text-gray-500">Còn lại</p>
        </div>
      ),
    },
    {
      key: 'productId',
      label: 'Trạng thái',
      render: (_: any, row: Product) => (
        <StatusBadge status={row.isActive ? 'active' : 'inactive'} />
      ),
    },
    {
      key: 'productId',
      label: 'Thao tác',
      render: (_: any, row: Product) => (
        <div className="flex items-center gap-2">
          <button
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Xem chi tiết"
            onClick={(e) => { e.stopPropagation(); navigate(`/products/${row.productId}`); }}
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded-lg transition"
            title="Chỉnh sửa"
            onClick={(e) => { e.stopPropagation(); navigate(`/products/${row.productId}/edit`); }}
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Xóa"
            onClick={(e) => { e.stopPropagation(); onDelete(row.productId); }}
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
          <h1 className="text-2xl font-semibold tracking-tight">Quản lý sản phẩm</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý danh sách sản phẩm của cửa hàng
          </p>
        </div>
        <button
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition w-fit"
          onClick={() => navigate('/products/new')}
        >
          <Plus className="w-4 h-4" />
          Thêm sản phẩm
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500"
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((cat) => (
              <option key={cat.categoryId} value={cat.categoryId}>
                {cat.categoryName}
              </option>
            ))}
          </select>

          {/* Status Tabs */}
          <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-gray-50 gap-1">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 text-sm rounded-md transition ${statusFilter === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-700 hover:bg-gray-100'}`}>
              Tất cả
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-3 py-1.5 text-sm rounded-md transition ${statusFilter === 'active' ? 'bg-green-600 text-white shadow-sm' : 'text-gray-700 hover:bg-gray-100'}`}>
              Đang bán
            </button>
            <button
              onClick={() => setStatusFilter('inactive')}
              className={`px-3 py-1.5 text-sm rounded-md transition ${statusFilter === 'inactive' ? 'bg-yellow-500 text-white shadow-sm' : 'text-gray-700 hover:bg-gray-100'}`}>
              Tạm ngưng
            </button>
          </div>

          <input
            type="text"
            placeholder="Tìm sản phẩm..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 flex-1 min-w-48"
          />

          <button
            onClick={handleSearch}
            className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
          >
            Tìm kiếm
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <DataTable
          columns={productColumns}
          data={items}
          selectable
          selectedRows={selectedRows}
          onSelectRows={setSelectedRows}
          loading={loading}
          onRowClick={(row) => navigate(`/products/${(row as Product).productId}`)}
        />

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalRecords}
          itemsPerPage={pageSize}
          onPageChange={setCurrentPage}
        />
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa sản phẩm này?"
        confirmText="Xóa"
        cancelText="Hủy"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
