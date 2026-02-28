import React, { useEffect, useMemo, useState } from 'react';
import { Check, X, Edit3, Plus, Eye, Trash2 } from 'lucide-react';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useToast } from '../../components/common/ToastProvider';
import { SimpleSearchSelect, OptionItem } from '../../components/common/SimpleSearchSelect';
import { getReviewsPaging, updateReview, addReview } from '../../services/reviewsService';
import { searchProducts, getProductById } from '../../services/productsService';
import { searchCustomers, getCustomerById } from '../../services/customersService';
import { searchStores, getStoreById } from '../../services/storesService';
import { getAllOrders, getOrderById } from '../../services/ordersService';
import { deleteReview } from '../../services/reviewsService';

import { ConfirmDialog } from '../../components/common/ConfirmDialog';

import type { PageData } from '../../services/ordersService';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-lg ${i < (rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
        >
          ★
        </span>
      ))}
      <span className="text-sm text-gray-600 ml-2">({rating || 0}/5)</span>
    </div>
  );
};

const StarSelector: React.FC<{ value: number; onChange: (v: number) => void; disabled?: boolean }> = ({ value, onChange, disabled }) => {
  return (
    <div className="flex items-center gap-1 select-none">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => !disabled && onChange(n)}
          className={`p-1 rounded transition ${disabled ? 'cursor-not-allowed opacity-60' : 'hover:scale-105'} `}
          aria-label={`${n} sao`}
        >
          <span className={`text-2xl leading-none ${n <= (value || 0) ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
        </button>
      ))}
      <span className="ml-2 text-sm text-gray-500">{value || 0}/5</span>
    </div>
  );
};


// Kiểu dữ liệu dùng cho bảng (đã map từ BE)
interface ReviewRow {
  id: number;
  customerName: string;
  title?: string;
  rating: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  customerId?: number | null;
  productId?: number | null;
  storeId?: number | null;
  orderId?: number | null;
  raw: any; // dữ liệu gốc từ BE để thao tác nếu cần
}

export const ReviewList: React.FC = () => {
  const { showToast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<ReviewRow[]>([]);
  const [filters, setFilters] = useState({
    status: '',
    rating: '',
  });
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<ReviewRow | null>(null);

  const [viewDetailNames, setViewDetailNames] = useState<{ customerName?: string | null; productName?: string | null; storeName?: string | null; orderCode?: string | null }>({});

  const [pageData, setPageData] = useState<PageData<any>>({ items: [], pageNumber: 1, pageSize: 10, totalRecords: 0 });
  const [loading, setLoading] = useState(false);

  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);
  const [nameMaps, setNameMaps] = useState<{ customers: Record<number, string>; products: Record<number, string>; stores: Record<number, string>; orders: Record<number, string> }>({ customers: {}, products: {}, stores: {}, orders: {} });


  // Modal chỉnh sửa
  const [editOpen, setEditOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<ReviewRow | null>(null);
  const [editFields, setEditFields] = useState<{ title: string; content: string; rating: number }>({
    title: '',
    content: '',
    rating: 0,
  });
  const [savingEdit, setSavingEdit] = useState(false);

  // Modal xác nhận xóa
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; ids: number[] }>({ open: false, ids: [] });
  const [deleting, setDeleting] = useState(false);


  // Modal thêm mới
  const [addOpen, setAddOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addStore, setAddStore] = useState<OptionItem | null>(null);
  const [addProduct, setAddProduct] = useState<OptionItem | null>(null);
  const [addCustomer, setAddCustomer] = useState<OptionItem | null>(null);
  const [addOrder, setAddOrder] = useState<OptionItem | null>(null);
  const [addTitle, setAddTitle] = useState('');
  const [addContent, setAddContent] = useState('');
  const [addRating, setAddRating] = useState<number>(5);

  // Fetch option helpers
  const fetchStoreOptions = async (kw: string): Promise<OptionItem[]> => {
    const list = await searchStores(kw);
    return list.map((s: any) => ({ id: Number(s.storeId ?? s.id), label: s.name || s.storeName || `Store #${s.storeId}` }));
  };
  const fetchProductOptions = async (kw: string): Promise<OptionItem[]> => {
    const list = await searchProducts(kw);
    return list.map((p: any) => ({ id: Number(p.productId ?? p.id), label: p.productName || p.name }));
  };
  const fetchCustomerOptions = async (kw: string): Promise<OptionItem[]> => {
    const list = await searchCustomers(kw);
    return list.map((c: any) => ({ id: Number(c.customerId ?? c.id), label: c.fullName || c.name }));
  };
  const fetchOrderOptions = async (kw: string): Promise<OptionItem[]> => {
    const list = await getAllOrders();
    const filtered = kw
      ? list.filter(o => o.orderCode?.toLowerCase().includes(kw.toLowerCase()))
      : list;
    return filtered.map((o: any) => ({ id: Number(o.orderId ?? o.id), label: o.orderCode || `Order #${o.orderId}` }));
  };

  const openAdd = () => {
    setAddOpen(true);
    setAddStore(null);
    setAddProduct(null);
    setAddCustomer(null);
    setAddOrder(null);
    setAddTitle('');
    setAddContent('');
    setAddRating(5);
  };

  const saveAdd = async () => {
    if (!addStore || !addProduct || !addCustomer || !addRating) {
      showToast({ type: 'warning', message: 'Vui lòng chọn cửa hàng, sản phẩm, khách hàng và số sao' });
      return;
    }
    try {
      setAdding(true);
      await addReview({
        storeId: addStore.id,
        productId: addProduct.id,
        customerId: addCustomer.id,
        orderId: addOrder?.id ?? null,
        rating: Number(addRating) || 0,
        title: addTitle || null,
        content: addContent || null,
      });
      showToast({ type: 'success', message: 'Thêm đánh giá thành công' });
      setAddOpen(false);
      await fetchData(1);
      setCurrentPage(1);
    } catch (e) {
      showToast({ type: 'error', message: 'Thêm đánh giá thất bại' });
    } finally {
      setAdding(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteConfirm.ids.length) return;
    try {
      setDeleting(true);
      await Promise.all(deleteConfirm.ids.map((id) => deleteReview(id)));
      showToast({ type: 'success', message: `Đã xóa ${deleteConfirm.ids.length} đánh giá` });
      setDeleteConfirm({ open: false, ids: [] });
      setSelectedRows([]);
      await fetchData(currentPage);
    } catch (e) {
      showToast({ type: 'error', message: 'Xóa đánh giá thất bại' });
    } finally {
      setDeleting(false);
    }
  };


  const itemsPerPage = pageData.pageSize || 10;
  const totalItems = pageData.totalRecords || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  // Map từ dữ liệu BE -> dữ liệu hiển thị
  const rows: ReviewRow[] = useMemo(() => {
    const mapStatus = (isApproved: any): ReviewRow['status'] => {
      if (isApproved === true) return 'approved';
      if (isApproved === false) return 'rejected';
      return 'pending';
    };

    const toName = (r: any): string => {
      const id = Number(r.customerId ?? r.customer?.customerId ?? r.customer?.id);
      const cached = id ? nameMaps.customers[id] : undefined;
      return (
        cached ||
        r.customerName || r.fullName || r.customerFullName || r.customer?.fullName || r.customer?.name || `KH #${id || ''}` || 'Khách hàng'
      );
    };

    const toCreated = (r: any): string =>
      r.createdAt || r.createdDate || r.created || r.created_time || new Date().toISOString();

    return (pageData.items || []).map((r: any) => ({
      id: Number(r.reviewId ?? r.id ?? r.reviewID ?? r.ReviewId ?? r.ReviewID ?? Math.random() * 1e6),
      customerName: toName(r),
      title: r.title ?? r.reviewTitle ?? '',
      rating: Number(r.rating ?? r.stars ?? 0),
      status: mapStatus(r.isApproved ?? r.approved ?? r.status ?? null),
      createdAt: toCreated(r),
      raw: r,
    }));
  }, [pageData.items, nameMaps]);

  // Áp dụng filter cục bộ (status, rating)
  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      const okStatus = filters.status ? r.status === (filters.status as any) : true;
      const okRating = filters.rating ? String(r.rating) === String(filters.rating) : true;
      return okStatus && okRating;
    });
  }, [rows, filters]);

  const fetchData = async (page: number) => {
    try {
      setLoading(true);
      const res = await getReviewsPaging(page, itemsPerPage);
      setPageData(res);

    } catch (err: any) {
      showToast({ type: 'error', message: 'Không tải được danh sách đánh giá từ API' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  // Close modals with ESC key
  useEffect(() => {
    if (!editOpen && !addOpen && !deleteConfirm.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (addOpen && !adding) setAddOpen(false);
        if (editOpen && !savingEdit) setEditOpen(false);
        if (deleteConfirm.open && !deleting) setDeleteConfirm({ open: false, ids: [] });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editOpen, addOpen, deleteConfirm.open, savingEdit, adding, deleting]);

  // Prefetch and cache customer names for current page
  useEffect(() => {
    const items: any[] = pageData.items || [];
    const ids = Array.from(
      new Set(
        items
          .map((r: any) => Number(r.customerId ?? r.customer?.customerId ?? r.customer?.id))
          .filter((v) => !!v)
      )
    );
    const missing = ids.filter((id) => !nameMaps.customers[id]);
    if (!missing.length) return;
    let cancelled = false;
    (async () => {
      const updates: Record<number, string> = {};
      await Promise.all(
        missing.map(async (id) => {
          try {
            let customer: any = await getCustomerById(id);
            if (!customer) {
              try {
                const arr = await searchCustomers(String(id));
                customer = arr?.[0] ?? null;
              } catch { }
            }
            if (customer) {
              updates[id] = customer.fullName || customer.name || `KH #${id}`;
            }
          } catch { }
        })
      );
      if (!cancelled && Object.keys(updates).length) {
        setNameMaps((prev) => ({ ...prev, customers: { ...prev.customers, ...updates } }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pageData.items]);


  const handleViewDetails = async (row: ReviewRow) => {
    setSelectedReview(row);
    setViewOpen(true);

    const customerId = Number(row.raw?.customerId);
    const productId = Number(row.raw?.productId);
    const storeId = Number(row.raw?.storeId);
    const orderId = row.raw?.orderId != null ? Number(row.raw.orderId) : null;

    // Fallback hiển thị theo ID trong lúc chờ fetch tên
    setViewDetailNames({
      customerName: customerId ? `KH #${customerId}` : null,
      productName: productId ? `SP #${productId}` : null,
      storeName: storeId ? `CH #${storeId}` : null,
      orderCode: orderId ? `#${orderId}` : null,
    });

    try {
      let [customer, product, store, order] = await Promise.all([
        customerId ? getCustomerById(customerId) : Promise.resolve(null),
        productId ? getProductById(productId) : Promise.resolve(null),
        storeId ? getStoreById(storeId) : Promise.resolve(null),
        orderId ? getOrderById(orderId) : Promise.resolve(null),
      ]);

      // Fallback: nếu getById không có dữ liệu, thử search theo id
      if (!customer && customerId) {
        try {
          const arr = await searchCustomers(String(customerId));
          customer = arr?.[0] ?? null;
        } catch { }
      }
      if (!product && productId) {
        try {
          const arr = await searchProducts(String(productId));
          product = arr?.[0] ?? null;
        } catch { }
      }
      if (!store && storeId) {
        try {
          const arr = await searchStores(String(storeId));
          store = arr?.[0] ?? null;
        } catch { }
      }

      setViewDetailNames({
        customerName: (customer as any)?.fullName || (customerId ? `KH #${customerId}` : null),
        productName: (product as any)?.productName || (product as any)?.name || (productId ? `SP #${productId}` : null),
        storeName: (store as any)?.name || (store as any)?.storeName || (storeId ? `CH #${storeId}` : null),
        orderCode: (order as any)?.orderCode || (orderId ? `#${orderId}` : null),
      });
    } catch (err) {
      // giữ fallback theo ID nếu có lỗi
    }
  };

  const handleApprove = async (row: ReviewRow, isApproved: boolean) => {
    try {














      setActionLoadingId(row.id);
      await updateReview(row.id, {
        reviewId: row.id,
        rating: row.rating,
        title: row.title ?? null,
        content: row.raw?.content ?? null,
        isApproved,
      });
      showToast({ type: 'success', message: isApproved ? 'Đã duyệt đánh giá' : 'Đã từ chối đánh giá' });
      await fetchData(currentPage);
    } catch (e) {
      showToast({ type: 'error', message: 'Cập nhật trạng thái thất bại' });
    } finally {
      setActionLoadingId(null);
    }
  };

  const openEdit = (row: ReviewRow) => {
    setEditingRow(row);
    setEditFields({
      title: row.title ?? '',
      content: row.raw?.content ?? '',
      rating: row.rating ?? 0,
    });
    setEditOpen(true);
  };

  const saveEdit = async () => {
    if (!editingRow) return;
    try {
      setSavingEdit(true);
      // Lưu ý: BE sẽ set isApproved=false nếu gửi null.
      // Để tránh đang Pending bị chuyển thành Rejected khi sửa, nếu đang pending thì ta approve luôn.
      const defaultApprovedForPending = editingRow.status === 'pending' ? true : undefined;
      const currentApproved = typeof editingRow.raw?.isApproved === 'boolean' ? editingRow.raw.isApproved : undefined;
      const isApproved =
        currentApproved !== undefined
          ? currentApproved
          : editingRow.status === 'approved'
            ? true
            : editingRow.status === 'rejected'
              ? false
              : defaultApprovedForPending ?? true;

      await updateReview(editingRow.id, {
        reviewId: editingRow.id,
        rating: Number(editFields.rating) || 0,
        title: editFields.title || null,
        content: editFields.content || null,
        isApproved,
      });
      showToast({ type: 'success', message: 'Cập nhật đánh giá thành công' });
      setEditOpen(false);
      setEditingRow(null);
      await fetchData(currentPage);
    } catch (e) {
      showToast({ type: 'error', message: 'Cập nhật đánh giá thất bại' });
    } finally {
      setSavingEdit(false);
    }
  };


  const reviewColumns: Column<ReviewRow>[] = [
    {
      key: 'customerName',
      label: 'Khách hàng',
      render: (value) => <span className="font-medium">{value}</span>,
    },
    {
      key: 'title',
      label: 'Tiêu đề',
      render: (value) => <span className="text-sm">{value}</span>,
    },
    {
      key: 'rating',
      label: 'Đánh giá',
      render: (value) => <StarRating rating={value} />,
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (value) => <StatusBadge status={value} />,
    },
    {
      key: 'createdAt',
      label: 'Ngày đánh giá',
      render: (value) => new Date(value).toLocaleDateString('vi-VN'),
    },
    {
      key: 'id',
      label: 'Thao tác',
      render: (_value, row) => {
        const approveDisabled = row.status === 'approved' || actionLoadingId === row.id;
        const rejectDisabled = row.status === 'rejected' || actionLoadingId === row.id;
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); handleViewDetails(row); }}
              className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition"
              title="Xem chi tiết"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              className={`p-1.5 text-blue-600 rounded-lg transition ${actionLoadingId ? 'opacity-50' : 'hover:bg-blue-50'}`}
              title="Chỉnh sửa"
              onClick={(e) => { e.stopPropagation(); openEdit(row); }}
              disabled={!!actionLoadingId}
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              className={`p-1.5 rounded-lg transition ${approveDisabled ? 'text-gray-400 cursor-not-allowed' : 'text-green-600 hover:bg-green-50'}`}
              title="Duyệt"
              onClick={(e) => { e.stopPropagation(); !approveDisabled && handleApprove(row, true); }}
              disabled={approveDisabled}
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              className={`p-1.5 rounded-lg transition ${rejectDisabled ? 'text-gray-400 cursor-not-allowed' : 'text-red-600 hover:bg-red-50'}`}
              title="Từ chối"
              onClick={(e) => { e.stopPropagation(); !rejectDisabled && handleApprove(row, false); }}
              disabled={rejectDisabled}
            >
              <X className="w-4 h-4" />
            </button>
            <button
              className={`p-1.5 text-red-600 rounded-lg transition ${actionLoadingId || deleting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-50'}`}
              title="Xóa"
              onClick={(e) => { e.stopPropagation(); if (!deleting && !actionLoadingId) setDeleteConfirm({ open: true, ids: [row.id] }); }}
              disabled={!!actionLoadingId || deleting}
            >
              <Trash2 className="w-4 h-4" />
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
          <h1 className="text-2xl font-semibold tracking-tight">Quản lý đánh giá</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý và duyệt đánh giá sản phẩm
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-500 text-white px-4 py-2 rounded-xl text-sm font-medium shadow hover:shadow-md hover:opacity-95 transition ring-1 ring-white/10"
            onClick={openAdd}
          >
            <Plus className="w-4 h-4" />
            Thêm đánh giá
          </button>
          {selectedRows.length > 0 && (
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border text-rose-600 border-rose-200 hover:bg-rose-50"
              onClick={() => setDeleteConfirm({ open: true, ids: selectedRows.map(r => r.id) })}
              title="Xóa các mục đã chọn"
            >
              Xóa đã chọn
            </button>
          )}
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
            <option value="pending">Chờ duyệt</option>
            <option value="approved">Đã duyệt</option>
            <option value="rejected">Từ chối</option>
          </select>

          <select
            value={filters.rating}
            onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500"
          >
            <option value="">Tất cả đánh giá</option>
            <option value="5">5 sao</option>
            <option value="4">4 sao</option>
            <option value="3">3 sao</option>
            <option value="2">2 sao</option>
            <option value="1">1 sao</option>
          </select>

          <button
            className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition ml-auto"
            onClick={() => setCurrentPage(1)}
          >
            Tìm kiếm
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <DataTable
          columns={reviewColumns}
          data={filteredRows}
          selectable
          selectedRows={selectedRows}
          onSelectRows={setSelectedRows}
          loading={loading}
          onRowClick={handleViewDetails}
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

      {/* Modal chỉnh sửa */}
      {editOpen && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => !savingEdit && setEditOpen(false)} />
          <div className="relative bg-white w-[92%] max-w-md rounded-xl shadow-lg p-5">
            <button
              onClick={() => setEditOpen(false)}
              title="Đóng"
              className="absolute top-3 right-3 w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
              aria-label="Đóng"
            >
              <X className="w-4 h-4" strokeWidth={2.5} />
            </button>

            <h3 className="text-lg font-semibold mb-3">Chỉnh sửa đánh giá</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Tiêu đề</label>
                <input
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  value={editFields.title}
                  onChange={(e) => setEditFields((f) => ({ ...f, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Nội dung</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm min-h-[100px]"
                  value={editFields.content}
                  onChange={(e) => setEditFields((f) => ({ ...f, content: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Đánh giá</label>
                <StarSelector value={editFields.rating} onChange={(v) => setEditFields((f) => ({ ...f, rating: v }))} />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
                onClick={() => setEditOpen(false)}
                disabled={savingEdit}
              >
                Hủy
              </button>
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-50"
                onClick={saveEdit}
                disabled={savingEdit}
              >
                {savingEdit ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal thêm đánh giá */}
      {addOpen && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => !adding && setAddOpen(false)} />
          <div className="relative w-[92%] max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-br from-white to-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-red-600 to-rose-500 text-white flex items-center justify-center shadow">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold leading-6">Thêm đánh giá</h3>
                  <p className="text-xs text-gray-500">Tạo đánh giá mới cho sản phẩm</p>
                </div>
              </div>
              <button
                onClick={() => setAddOpen(false)}
                title="Đóng"
                className="w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SimpleSearchSelect
                  label="Cửa hàng"
                  value={addStore}
                  onChange={setAddStore}
                  fetchOptions={fetchStoreOptions}
                  required
                />
                <SimpleSearchSelect
                  label="Sản phẩm"
                  value={addProduct}
                  onChange={setAddProduct}
                  fetchOptions={fetchProductOptions}
                  required
                />
                <SimpleSearchSelect
                  label="Khách hàng"
                  value={addCustomer}
                  onChange={setAddCustomer}
                  fetchOptions={fetchCustomerOptions}
                  required
                />
                <SimpleSearchSelect
                  label="Đơn hàng (tuỳ chọn)"
                  value={addOrder}
                  onChange={setAddOrder}
                  fetchOptions={fetchOrderOptions}
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Tiêu đề</label>
                  <input
                    className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm"
                    value={addTitle}
                    onChange={(e) => setAddTitle(e.target.value)}
                    placeholder="Nhập tiêu đề (tuỳ chọn)"
                  />

                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Nội dung</label>
                  <textarea
                    className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm min-h-[110px]"
                    value={addContent}
                    onChange={(e) => setAddContent(e.target.value)}
                    placeholder="Viết cảm nhận của bạn..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Đánh giá</label>
                  <StarSelector value={addRating} onChange={setAddRating} />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                onClick={() => setAddOpen(false)}
                disabled={adding}
              >
                Đóng
              </button>
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-red-600 to-rose-500 hover:opacity-95 shadow disabled:opacity-50"
                onClick={saveAdd}
                disabled={adding}
              >


                {adding ? 'Đang lưu...' : 'Lưu đánh giá'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal xác nhận xóa (giống sản phẩm) */}
      <ConfirmDialog
        open={deleteConfirm.open}
        title="Xác nhận xóa"
        message={deleteConfirm.ids.length === 1 ? 'Bạn có chắc chắn muốn xóa đánh giá này?' : `Bạn có chắc chắn muốn xóa ${deleteConfirm.ids.length} đánh giá đã chọn?`}
        confirmText="Xóa"
        cancelText="Hủy"
        variant="danger"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ open: false, ids: [] })}
      />


      {/* Modal xem chi tiết - đặt đúng cấp độ root */}
      {viewOpen && selectedReview && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setViewOpen(false)} />
          <div className="relative w-[92%] max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-br from-white to-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-sky-600 to-blue-500 text-white flex items-center justify-center shadow">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold leading-6">Chi tiết đánh giá</h3>
                  <p className="text-xs text-gray-500">Xem thông tin đầy đủ của đánh giá</p>
                </div>
              </div>
              <button
                onClick={() => setViewOpen(false)}
                title="Đóng"
                className="w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <div>
                  <p className="text-xs text-gray-500">Khách hàng</p>
                  <p className="font-medium">{viewDetailNames.customerName || selectedReview.raw?.customer?.fullName || (selectedReview.raw?.customerId ? `KH #${selectedReview.raw.customerId}` : 'N/A')}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Sản phẩm</p>
                  <p className="font-medium">{viewDetailNames.productName || (selectedReview.raw?.productId ? `SP #${selectedReview.raw.productId}` : 'N/A')}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Cửa hàng</p>
                  <p className="font-medium">{viewDetailNames.storeName || selectedReview.raw?.store?.name || selectedReview.raw?.store?.storeName || (selectedReview.raw?.storeId ? `CH #${selectedReview.raw.storeId}` : 'N/A')}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Đơn hàng</p>
                  <p className="font-medium">{viewDetailNames.orderCode || selectedReview.raw?.order?.orderCode || (selectedReview.raw?.orderId ? `#${selectedReview.raw.orderId}` : 'N/A')}</p>
                </div>
              </div>
              <hr />
              <div>
                <p className="text-xs text-gray-500">Đánh giá</p>
                <div className="flex items-center">
                  <StarRating rating={selectedReview.rating} />
                  <span className="ml-2 text-gray-600">({selectedReview.rating}/5)</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Tiêu đề</p>
                <p className="font-semibold text-base">{selectedReview.title || '(Không có tiêu đề)'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Nội dung</p>
                <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-3 rounded-lg border">{selectedReview.raw.content || '(Không có nội dung)'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Ngày tạo</p>
                <p className="font-medium">{(() => { const d = new Date(selectedReview.createdAt); return isNaN(d.getTime()) ? String(selectedReview.createdAt) : d.toLocaleString('vi-VN'); })()}</p>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end">
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                onClick={() => setViewOpen(false)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};
