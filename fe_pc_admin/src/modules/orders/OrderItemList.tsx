import React, { useEffect, useMemo, useState } from 'react';
import { Eye, Trash2, ListOrdered, Edit3, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { Order, OrderItem, Product } from '../../types';
import { getOrderItemsPaging, searchOrderItems, deleteOrderItem, addOrderItem, updateOrderItem } from '../../services/orderItemsService';
import { getProductById, searchProducts } from '../../services/productsService';
import { searchOrders, getOrdersPaging } from '../../services/ordersService';
import { SimpleSearchSelect, OptionItem } from '../../components/common/SimpleSearchSelect';
import { useToast } from '../../components/common/ToastProvider';

const formatCurrency = (value?: number) => {
  if (value === undefined || value === null) return 'N/A';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
};

// Hiển thị số tiền theo định dạng VN (26.500.000)
const formatMoneyInput = (value?: number) => {
  try {
    const n = Number(value ?? 0);
    return new Intl.NumberFormat('vi-VN').format(n);
  } catch {
    return String(value ?? '');
  }
};

// Parse từ chuỗi có dấu chấm về number
const parseMoneyInput = (str: string) => {
  const raw = (str || '').replace(/[^0-9]/g, '');
  return Number(raw || 0);
};


export const OrderItemList: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [filters, setFilters] = useState({ search: '' });

  // Modal add/update state
  const [openModal, setOpenModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<OrderItem | null>(null);
  const [form, setForm] = useState<{ order: OptionItem | null; product: OptionItem | null; quantity: number; unitPrice: number; discountPrice: number; }>(
    { order: null, product: null, quantity: 1, unitPrice: 0, discountPrice: 0 }
  );


  const itemsPerPage = 10;
  const totalPages = useMemo(() => Math.ceil(totalItems / itemsPerPage), [totalItems]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      if (filters.search.trim()) {
        const list = await searchOrderItems(filters.search.trim());
        const withProducts = await attachProducts(list);
        setItems(withProducts);
        setTotalItems(list.length);
      } else {
        const paging = await getOrderItemsPaging(currentPage, itemsPerPage);
        const withProducts = await attachProducts(paging.items);
        setItems(withProducts);
        setTotalItems(paging.totalRecords || 0);
      }
    } catch (e) {
      console.error(e);
      setError('Lỗi khi tải dữ liệu mục đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  const attachProducts = async (list: OrderItem[]) => {
    return Promise.all(
      list.map(async (it) => {
        try {
          const product = await getProductById(it.productId);
          return { ...it, product: (product || undefined) as Product | undefined };
        } catch {
          return it;
        }
      })
    );
  };


  const openAdd = () => {
    setEditing(null);
    setForm({ order: null, product: null, quantity: 1, unitPrice: 0, discountPrice: 0 });
    setOpenModal(true);
  };

  const openEdit = (row: OrderItem & { product?: Product }) => {
    setEditing(row);
    setForm({
      order: { id: row.orderId, label: `ORD-${String(row.orderId).padStart(4, '0')}` },
      product: { id: row.productId, label: row.product?.productName || `#${row.productId}` },
      quantity: row.quantity,
      unitPrice: Number(row.unitPrice ?? 0),
      discountPrice: Number(row.discountPrice ?? 0),
    });
    setOpenModal(true);
  };

  const onSubmit = async () => {
    if (!form.order || !form.product || form.quantity <= 0) {
      showToast({ type: 'error', message: 'Vui lòng chọn đơn hàng, sản phẩm và số lượng hợp lệ' });
      return;
    }
    try {
      setSaving(true);
      if (editing) {
        await updateOrderItem(editing.itemId, {
          orderId: form.order.id,
          productId: form.product.id,
          quantity: form.quantity,
          unitPrice: form.unitPrice,
          discountPrice: form.discountPrice,
        });
        showToast({ type: 'success', message: 'Cập nhật mục đơn hàng thành công' });
      } else {
        await addOrderItem({
          orderId: form.order.id,
          productId: form.product.id,
          quantity: form.quantity,
          unitPrice: form.unitPrice,
          discountPrice: form.discountPrice,
        });
        showToast({ type: 'success', message: 'Thêm mục đơn hàng thành công' });
      }
      setOpenModal(false);
      fetchData();
    } catch (e) {
      console.error(e);
      showToast({ type: 'error', message: 'Lưu mục đơn hàng thất bại' });
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  // Close modal with ESC key
  useEffect(() => {
    if (!openModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!saving) setOpenModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openModal, saving]);


  const handleSearch = () => {
    setCurrentPage(1);
    fetchData();
  };

  const handleDelete = async (row: OrderItem) => {
    if (!confirm('Xóa mục khỏi đơn hàng?')) return;
    try {
      await deleteOrderItem(row.itemId);
      showToast({ type: 'success', message: 'Xóa mục đơn hàng thành công' });
      fetchData();
    } catch (e) {
      console.error(e);
      showToast({ type: 'error', message: 'Không thể xóa mục đơn hàng' });
    }
  };

  const columns: Column<OrderItem & { product?: Product }>[] = [
    { key: 'itemId', label: '#', render: (v) => <span className="text-gray-700">{v}</span>, width: '80px' },
    {
      key: 'orderId', label: 'Đơn hàng', render: (v, r) => (
        <button onClick={(e) => { e.stopPropagation(); navigate(`/orders/${r.orderId}`); }} className="text-blue-600 hover:underline">
          ORD-{String(r.orderId).padStart(4, '0')}
        </button>
      )
    },
    {
      key: 'productId', label: 'Sản phẩm', render: (_v, r) => (
        <div>
          <p className="text-sm font-medium">{r.product?.productName || `#${r.productId}`}</p>
          {r.product?.productCode && <p className="text-xs text-gray-500">Mã: {r.product.productCode}</p>}
        </div>
      )
    },
    { key: 'quantity', label: 'SL', width: '80px' },
    { key: 'unitPrice', label: 'Đơn giá', render: (v) => <span>{formatCurrency(v)}</span>, width: '140px' },
    { key: 'discountPrice', label: 'Giảm', render: (v) => <span className="text-red-600">{formatCurrency(v)}</span>, width: '140px' },
    { key: 'totalPrice', label: 'Thành tiền', render: (v) => <span className="font-semibold">{formatCurrency(v)}</span>, width: '160px' },
    {
      key: 'itemId', label: 'Thao tác', render: (_v, r) => (
        <div className="flex items-center gap-2">
          <button title="Xem đơn" onClick={(e) => { e.stopPropagation(); navigate(`/orders/${r.orderId}`); }} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
            <Eye className="w-4 h-4" />
          </button>
          <button title="Sửa" onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded">
            <Edit3 className="w-4 h-4" />
          </button>
          <button title="Xóa" onClick={(e) => { e.stopPropagation(); handleDelete(r); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ), width: '160px'
    },
  ];

  const totalCalc = Math.max(0, form.unitPrice * form.quantity - form.discountPrice);


  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <ListOrdered className="w-6 h-6 text-gray-700" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Mục đơn hàng</h1>
            <p className="text-sm text-gray-500 mt-1">Danh sách các sản phẩm thuộc các đơn hàng</p>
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
          <button onClick={handleSearch} disabled={loading} className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50">
            {loading ? 'Đang tìm...' : 'Tìm kiếm'}
          </button>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-500 text-white px-4 py-2 rounded-xl text-sm font-medium shadow hover:shadow-md hover:opacity-95 transition ring-1 ring-white/10"
          >
            <Plus className="w-4 h-4" />
            Thêm mục
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <DataTable columns={columns as any} data={items} loading={loading} emptyMessage={error || 'Không có dữ liệu'} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Modal Add/Update */}
      {openModal && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !saving && setOpenModal(false)}
          />
          <div className="relative w-[92%] max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-br from-white to-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-red-600 to-rose-500 text-white flex items-center justify-center shadow">
                  {editing ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="text-base font-semibold leading-6">{editing ? 'Cập nhật mục đơn hàng' : 'Thêm mục đơn hàng'}</h3>
                  <p className="text-xs text-gray-500">{editing ? 'Sửa thông tin mục trong đơn hàng' : 'Thêm sản phẩm vào đơn hàng'}</p>
                </div>
              </div>
              <button
                onClick={() => setOpenModal(false)}
                title="Đóng"
                className="w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm
                           hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200
                           transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SimpleSearchSelect
                  label="Đơn hàng"
                  placeholder="Tìm theo mã..."
                  value={form.order}
                  onChange={(v) => setForm((f) => ({ ...f, order: v }))}
                  fetchOptions={async (kw) => {
                    try {
                      let rs: Order[] = [];
                      if (kw && kw.trim()) {
                        rs = await searchOrders(kw.trim());
                      } else {
                        const paging = await getOrdersPaging(1, 50);
                        rs = paging.items || [];
                      }
                      return (rs || []).map((o: Order) => ({
                        id: o.orderId,
                        label: o.orderCode || `ORD-${String(o.orderId).padStart(4, '0')}`,
                      }));
                    } catch (error) {
                      console.error('Error fetching orders:', error);
                      return [];
                    }
                  }}
                  required
                />

                <SimpleSearchSelect
                  label="Sản phẩm"
                  placeholder="Tìm theo tên/mã..."
                  value={form.product}
                  onChange={(v) => setForm((f) => ({ ...f, product: v }))}
                  fetchOptions={async (kw) => {
                    const rs = await searchProducts(kw || '');
                    return (rs || []).map((p: Product) => ({ id: p.productId, label: `${p.productName}${p.productCode ? ` - ${p.productCode}` : ''}` }));
                  }}
                  required
                />

                <div>
                  <label className="block text-sm font-medium mb-1">Số lượng</label>
                  <input
                    type="number"
                    min={1}
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                    className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Đơn giá</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatMoneyInput(form.unitPrice)}
                    onChange={(e) => setForm({ ...form, unitPrice: parseMoneyInput(e.target.value) })}
                    className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Giảm giá</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatMoneyInput(form.discountPrice)}
                    onChange={(e) => setForm({ ...form, discountPrice: parseMoneyInput(e.target.value) })}
                    className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div className="md:col-span-2 bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tổng tạm tính</span>
                  <span className="text-lg font-semibold text-blue-600">{formatCurrency(totalCalc)}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
              >
                Đóng
              </button>
              <button
                onClick={onSubmit}
                disabled={saving}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-red-600 to-rose-500 hover:opacity-95 shadow disabled:opacity-50"
              >
                {saving ? 'Đang lưu...' : (editing ? 'Cập nhật' : 'Thêm mới')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

