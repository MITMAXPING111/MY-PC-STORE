import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Save, Edit3, Plus, X } from 'lucide-react';
import { Order } from '../../types';
import {
  addOrder,
  updateOrder,
  buildOrderAddPayload,
  buildOrderUpdatePayload,
  getOrderById,
} from '../../services/ordersService';
import { useToast } from '../../components/common/ToastProvider';
import { SimpleSearchSelect, OptionItem } from '../../components/common/SimpleSearchSelect';
import { searchCustomers, getCustomerById } from '../../services/customersService';
import { searchStores, getStoreById } from '../../services/storesService';

const currencyVN = (n: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n || 0);

export const OrderForm: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const isEdit = !!orderId;

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<Partial<Order>>({
    storeId: undefined,
    customerId: undefined,
    orderCode: '',
    shippingAddress: '',
    shippingCity: '',
    shippingDistrict: '',
    shippingPostalCode: '',
    subTotal: 0,
    shippingFee: 0,
    discountAmount: 0,
    totalAmount: 0,
    paymentMethod: 'VNPAY',
    paymentStatus: 'Pending',
    orderStatus: 'Pending',
    isActive: true,
    notes: '',
  });

  // Selected display values
  const [storeOpt, setStoreOpt] = useState<OptionItem | null>(null);
  const [customerOpt, setCustomerOpt] = useState<OptionItem | null>(null);

  // auto compute totalAmount
  const computedTotal = useMemo(() => {
    const sub = Number(form.subTotal || 0);
    const ship = Number(form.shippingFee || 0);
    const disc = Number(form.discountAmount || 0);
    return sub + ship - disc;
  }, [form.subTotal, form.shippingFee, form.discountAmount]);

  useEffect(() => {
    setForm((f) => ({ ...f, totalAmount: computedTotal }));
  }, [computedTotal]);

  // load data when edit
  useEffect(() => {
    const load = async () => {
      if (!isEdit) return;
      try {
        setLoading(true);
        const id = parseInt(orderId!, 10);
        const data = await getOrderById(id);
        setForm({ ...data });
        // hydrate selects
        if (data.storeId) {
          const s = await getStoreById(data.storeId);
          if (s) setStoreOpt({ id: s.storeId, label: `${s.name ?? s.storeName ?? `Cửa hàng #${s.storeId}`}` });
        }
        if (data.customerId) {
          const c = await getCustomerById(data.customerId);
          if (c) setCustomerOpt({ id: c.customerId, label: c.fullName || `Khách hàng #${c.customerId}` });
        }
      } catch (e) {
        showToast({ type: 'error', message: 'Không tải được dữ liệu đơn hàng.' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isEdit, orderId, showToast]);

  const updateField = (k: keyof Order, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const fetchCustomerOptions = async (kw: string): Promise<OptionItem[]> => {
    const items = await searchCustomers(kw || '');
    return items.map((c) => ({ id: c.customerId, label: c.fullName + (c.phone ? ` — ${c.phone}` : '') }));
  };

  const fetchStoreOptions = async (kw: string): Promise<OptionItem[]> => {
    const items = await searchStores(kw || '');
    return items.map((s: any) => ({ id: s.storeId, label: `${s.name ?? s.storeName ?? `Store #${s.storeId}`}` }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.storeId || !form.customerId) {
      showToast({ type: 'warning', message: 'Vui lòng chọn Cửa hàng và Khách hàng.' });
      return;
    }
    try {
      setLoading(true);
      if (isEdit) {
        const payload = buildOrderUpdatePayload(form as Order);
        await updateOrder((form.orderId as number) || parseInt(orderId!, 10), payload);
        showToast({ type: 'success', message: 'Cập nhật đơn hàng thành công.' });
        navigate('/orders');
      } else {
        // orderCode để null để BE tự sinh
        const payload = buildOrderAddPayload({ ...form, orderCode: undefined });
        const created = await addOrder(payload);
        showToast({ type: 'success', message: 'Tạo đơn hàng thành công.' });
        navigate(`/orders/${created.orderId}`);
      }
    } catch (err: any) {
      console.error(err);
      showToast({ type: 'error', message: err?.message || 'Lưu đơn hàng thất bại.' });
    } finally {
      setLoading(false);
    }
  };
  // ESC to navigate back to orders list
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!loading) navigate('/orders');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [loading, navigate]);


  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-red-600 to-rose-500 text-white flex items-center justify-center shadow">
              {isEdit ? <Edit3 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </div>
            <div>
              <h1 className="text-2xl font-semibold leading-6">{isEdit ? 'Cập nhật đơn hàng' : 'Tạo đơn hàng'}</h1>
              <p className="text-sm text-gray-500">Nhập thông tin cơ bản của đơn hàng</p>
            </div>
          </div>
          <Link
            to="/orders"
            title="Đóng"
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 space-y-6">
          {/* Basic */}
          <div>
            <h2 className="font-semibold mb-3">Thông tin cơ bản</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {isEdit ? (
                <div>
                  <label className="block text-sm font-medium mb-1">Mã đơn hàng</label>
                  <input value={form.orderCode || ''} disabled className="w-full border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:ring-2 focus:ring-red-500 focus:border-red-500" />
                </div>
              ) : (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-600">Mã đơn hàng</p>
                  <p className="text-sm text-gray-500">BE sẽ tự động sinh mã khi tạo đơn.</p>
                </div>
              )}

              <SimpleSearchSelect
                label="Cửa hàng"
                placeholder="Nhập tên cửa hàng để tìm..."
                value={storeOpt}
                onChange={(opt) => {
                  setStoreOpt(opt);
                  updateField('storeId', opt?.id || undefined);
                }}
                fetchOptions={async (kw) => {
                  const opts = await fetchStoreOptions(kw);
                  return opts;
                }}
                required
              />

              <SimpleSearchSelect
                label="Khách hàng"
                placeholder="Nhập tên/điện thoại để tìm..."
                value={customerOpt}
                onChange={(opt) => {
                  setCustomerOpt(opt);
                  updateField('customerId', opt?.id || undefined);
                }}
                fetchOptions={async (kw) => {
                  const opts = await fetchCustomerOptions(kw);
                  return opts;
                }}
                required
              />

              <div>
                <label className="block text-sm font-medium mb-1">Trạng thái đơn</label>
                <div className="relative">
                  <select
                    value={form.orderStatus || 'Pending'}
                    onChange={(e) => updateField('orderStatus', e.target.value)}
                    disabled={isEdit && form.orderStatus === 'Pending'}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-500 text-sm"
                  >
                    <option value="Pending">Chờ xác nhận</option>
                    <option value="Confirmed">Đã xác nhận</option>
                    <option value="Shipping">Đang giao</option>
                    <option value="Completed">Hoàn thành</option>
                    <option value="Cancelled">Đã hủy</option>
                  </select>
                  {isEdit && form.orderStatus === 'Pending' && (
                    <p className="text-xs text-gray-500 mt-1">⚠️ Vui lòng xác nhận đơn hàng trước khi thay đổi trạng thái</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div>
            <h2 className="font-semibold mb-3">Địa chỉ giao hàng</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Địa chỉ</label>
                <input value={form.shippingAddress || ''} onChange={(e) => updateField('shippingAddress', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Thành phố</label>
                <input value={form.shippingCity || ''} onChange={(e) => updateField('shippingCity', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Quận/Huyện</label>
                <input value={form.shippingDistrict || ''} onChange={(e) => updateField('shippingDistrict', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mã bưu điện</label>
                <input value={form.shippingPostalCode || ''} onChange={(e) => updateField('shippingPostalCode', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div>
            <h2 className="font-semibold mb-3">Thanh toán</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Phương thức</label>
                <input value={form.paymentMethod || ''} onChange={(e) => updateField('paymentMethod', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Trạng thái</label>
                <select value={form.paymentStatus || 'Pending'} onChange={(e) => updateField('paymentStatus', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500">
                  <option value="Pending">Chưa thanh toán</option>
                  <option value="Paid">Đã thanh toán</option>
                  <option value="Failed">Thất bại</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ghi chú</label>
                <input value={form.notes || ''} onChange={(e) => updateField('notes', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
            </div>
          </div>

          {/* Amounts */}
          <div>
            <h2 className="font-semibold mb-3">Chi phí</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium mb-1">Tổng phụ (subTotal)</label>
                <input type="number" min={0} value={form.subTotal ?? 0} onChange={(e) => updateField('subTotal', Number(e.target.value))} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phí ship</label>
                <input type="number" min={0} value={form.shippingFee ?? 0} onChange={(e) => updateField('shippingFee', Number(e.target.value))} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giảm giá</label>
                <input type="number" min={0} value={form.discountAmount ?? 0} onChange={(e) => updateField('discountAmount', Number(e.target.value))} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tổng cộng (tự tính)</p>
                <p className="text-lg font-semibold">{currencyVN(computedTotal)}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate('/orders')} className="px-4 py-2 rounded-lg bg-white text-gray-700 border border-gray-200 hover:bg-gray-100">Hủy</button>
            <button type="submit" disabled={loading} className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-red-600 to-rose-500 hover:opacity-95 shadow disabled:opacity-50 flex items-center gap-2">
              <Save className="w-4 h-4" /> {loading ? 'Đang lưu...' : isEdit ? 'Cập nhật' : 'Tạo đơn'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

