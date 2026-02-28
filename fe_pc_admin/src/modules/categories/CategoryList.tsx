import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { useToast } from '../../components/common/ToastProvider';
import { CategoryItem, getCategoriesPaging, searchCategories, deleteCategory } from '../../services/categoriesService';
import { useNavigate } from 'react-router-dom';

export const CategoryList: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [selectedRows, setSelectedRows] = useState<CategoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [items, setItems] = useState<CategoryItem[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalRecords / pageSize)), [totalRecords, pageSize]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const keyword = searchQuery.trim();
      if (keyword) {
        const arr = await searchCategories(keyword);
        setTotalRecords(arr.length);
        const start = (currentPage - 1) * pageSize;
        setItems(arr.slice(start, start + pageSize));
      } else {
        const page = await getCategoriesPaging(currentPage, pageSize);
        setItems(page.items);
        setTotalRecords(page.totalRecords);
      }
    } catch (e) {
      console.error(e);
      setItems([]);
      setTotalRecords(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, pageSize]);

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
      await deleteCategory(deletingId);
      showToast({ type: 'success', message: 'Xóa danh mục thành công' });
      setConfirmOpen(false);
      setDeletingId(null);
      fetchData();
    } catch (e) {
      showToast({ type: 'error', message: 'Xóa danh mục thất bại' });
    }
  };

  const categoryColumns: Column<CategoryItem>[] = [
    {
      key: 'categoryName',
      label: 'Tên danh mục',
      render: (value) => <span className="font-medium">{value}</span>,
    },
    {
      key: 'description',
      label: 'Mô tả',
      render: (value) => <span className="text-gray-600">{value || '-'}</span>,
    },
    {
      key: 'isActive',
      label: 'Trạng thái',
      render: (value) => <StatusBadge status={value ? 'active' : 'inactive'} />,
    },
    {
      key: 'createdDate',
      label: 'Ngày tạo',
      render: (value) => (value ? new Date(value).toLocaleDateString('vi-VN') : '-'),
    },
    {
      key: 'categoryId',
      label: 'Thao tác',
      render: (_: any, row: CategoryItem) => (
        <div className="flex items-center gap-2">
          <button
            className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded-lg transition"
            title="Chỉnh sửa"
            onClick={(e) => { e.stopPropagation(); navigate(`/categories/${row.categoryId}/edit`); }}
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Xóa"
            onClick={(e) => { e.stopPropagation(); onDelete(row.categoryId); }}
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
          <h1 className="text-2xl font-semibold tracking-tight">Quản lý danh mục</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý các danh mục sản phẩm
          </p>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition w-fit" onClick={() => navigate('/categories/new')}>
          <Plus className="w-4 h-4" />
          Thêm danh mục
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <input
            type="text"
            placeholder="Tìm danh mục..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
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
          columns={categoryColumns}
          data={items}
          selectable
          selectedRows={selectedRows}
          onSelectRows={setSelectedRows}
          loading={loading}
          onRowClick={(row) => navigate(`/categories/${(row as CategoryItem).categoryId}/edit`)}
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
        message="Bạn có chắc chắn muốn xóa danh mục này?"
        confirmText="Xóa"
        cancelText="Hủy"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

