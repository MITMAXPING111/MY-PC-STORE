import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '../../components/common/ToastProvider';
import { SimpleSearchSelect, OptionItem } from '../../components/common/SimpleSearchSelect';
import { addCustomer, updateCustomer, getCustomerById, CustomerAddPayload, CustomerUpdatePayload } from '../../services/customersService';
import { searchStores, getStoreById } from '../../services/storesService';
import { searchUsers, getUserById } from '../../services/usersService';

export const CustomerForm: React.FC = () => {
  const { customerId } = useParams();
  const isEdit = useMemo(() => Boolean(customerId), [customerId]);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);

  const [form, setForm] = useState<Partial<CustomerAddPayload & CustomerUpdatePayload>>({
    storeId: undefined,
    userId: undefined,
    fullName: '',
    email: '',
    phoneNumber: '',
    gender: '',
    dateOfBirth: '',
    address: '',
    city: '',
    district: '',
    postalCode: '',
    customerCode: '',
    isActive: true,
  });

  const [selectedStore, setSelectedStore] = useState<OptionItem | null>(null);
  const [selectedUser, setSelectedUser] = useState<OptionItem | null>(null);

  // Chuẩn hóa giới tính về các giá trị chuẩn của select
  const normalizeGender = (raw: any): string => {
    if (!raw) return '';
    const g = String(raw).toLowerCase().trim();
    if (['male', 'nam', 'm'].includes(g)) return 'Male';
    if (['female', 'nu', 'nữ', 'f'].includes(g)) return 'Female';
    if (['other', 'khac', 'khác', 'o'].includes(g)) return 'Other';
    return '';
  };

  useEffect(() => {
    const load = async () => {
      if (!isEdit || !customerId) return;
      try {
        setInitialLoading(true);
        const data = await getCustomerById(Number(customerId));
        if (data) {
          const storeId = (data as any).storeId ?? 1;
          setForm({
            customerId: data.customerId,
            storeId,
            userId: (data as any).userId,
            fullName: data.fullName || '',
            email: data.email || '',
            phoneNumber: data.phoneNumber || (data as any).phone || '',
            gender: normalizeGender((data as any).gender),
            dateOfBirth: (data as any).dateOfBirth || '',
            address: (data as any).address || '',
            city: (data as any).city || '',
            district: (data as any).district || '',
            postalCode: (data as any).postalCode || '',
            customerCode: (data as any).customerCode || '',
            isActive: (data as any).isActive ?? true,
          });
          try {
            const [store, user] = await Promise.all([
              getStoreById(Number(storeId)),
              (data as any).userId ? getUserById(Number((data as any).userId)) : Promise.resolve(null),
            ]);
            if (store) setSelectedStore({ id: store.storeId, label: store.name || store.storeName || `Store #${store.storeId}` });
            if (user) setSelectedUser({ id: (user as any).userId, label: (user as any).displayName || (user as any).username || `User #${(user as any).userId}` });
          } catch (_) { }
        }
      } finally {
        setInitialLoading(false);
      }
    };
    load();
  }, [isEdit, customerId]);

  const onChange = (field: string, value: any) => setForm((prev) => ({ ...prev, [field]: value }));

  const fetchStoreOptions = async (keyword: string): Promise<OptionItem[]> => {
    const list = await searchStores(keyword);
    return list.map((s) => ({ id: s.storeId, label: s.name || s.storeName || `Store #${s.storeId}` }));
  };

  const fetchUserOptions = async (keyword: string): Promise<OptionItem[]> => {
    const list = await searchUsers(keyword);
    return list.map((u: any) => ({ id: u.userId, label: u.displayName || u.username || u.email || `User #${u.userId}` }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);

      const storeId = selectedStore?.id ?? form.storeId;
      if (!storeId) {
        showToast({ type: 'warning', message: 'Vui lòng chọn Cửa hàng' });
        setLoading(false);
        return;
      }
      if (!form.fullName || !form.fullName.trim()) {
        showToast({ type: 'warning', message: 'Vui lòng nhập Tên khách hàng' });
        setLoading(false);
        return;
      }
      if (!form.email || !form.email.trim()) {
        showToast({ type: 'warning', message: 'Vui lòng nhập Email' });
        setLoading(false);
        return;
      }

      const payload: CustomerAddPayload = {
        storeId: Number(storeId),
        userId: (selectedUser?.id as any) ?? (form.userId as any) ?? null,
        fullName: String(form.fullName).trim(),
        email: String(form.email).trim(),
        phoneNumber: (form.phoneNumber || undefined) as any,
        gender: (form.gender || undefined) as any,
        dateOfBirth: (form.dateOfBirth || undefined) as any,
        address: (form.address || undefined) as any,
        city: (form.city || undefined) as any,
        district: (form.district || undefined) as any,
        postalCode: (form.postalCode || undefined) as any,
        customerCode: (form.customerCode || undefined) as any,
        isActive: form.isActive ?? true,
      };

      if (isEdit && customerId) {
        await updateCustomer(Number(customerId), { ...(payload as any), customerId: Number(customerId) });
        showToast({ type: 'success', message: 'Cập nhật khách hàng thành công' });
        navigate('/customers');
      } else {
        await addCustomer(payload);
        showToast({ type: 'success', message: 'Thêm khách hàng thành công' });
        navigate('/customers');
      }
    } catch (err) {
      showToast({ type: 'error', message: 'Lưu khách hàng thất bại' });
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="animate-pulse h-6 bg-gray-200 w-40 rounded" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-400">{isEdit ? 'Cập nhật thông tin khách hàng' : 'Tạo khách hàng mới'}</p>
          <h1 className="text-2xl font-semibold text-gray-900 mt-1">
            {isEdit ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng'}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
            onClick={() => navigate(-1)}
            type="button"
          >
            Hủy bỏ
          </button>
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
            onClick={onSubmit as any}
            disabled={loading}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Đang lưu...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Lưu khách hàng
              </>
            )}
          </button>
        </div>
      </div>

      <form id="customer-form" onSubmit={onSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-lg font-semibold text-gray-900">Thông tin cơ bản</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <SimpleSearchSelect
              label="Cửa hàng"
              placeholder="Nhập tên/mã cửa hàng để tìm..."
              value={selectedStore}
              onChange={(opt) => {
                setSelectedStore(opt);
                onChange('storeId', opt?.id ?? undefined);
              }}
              fetchOptions={fetchStoreOptions}
              required
            />

            <SimpleSearchSelect
              label="Người dùng (tùy chọn)"
              placeholder="Nhập tên/username/email để tìm..."
              value={selectedUser}
              onChange={(opt) => {
                setSelectedUser(opt);
                onChange('userId', opt?.id ?? undefined);
              }}
              fetchOptions={fetchUserOptions}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tên khách hàng<span className="text-red-500"> *</span></label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.fullName ?? ''} onChange={(e) => onChange('fullName', e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email<span className="text-red-500"> *</span></label>
              <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.email ?? ''} onChange={(e) => onChange('email', e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.phoneNumber ?? ''} onChange={(e) => onChange('phoneNumber', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Giới tính</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.gender ?? ''} onChange={(e) => onChange('gender', e.target.value)}>
                <option value="">-- Chọn --</option>
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
                <option value="Other">Khác</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ngày sinh</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.dateOfBirth ?? ''} onChange={(e) => onChange('dateOfBirth', e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.address ?? ''} onChange={(e) => onChange('address', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tỉnh/Thành phố</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.city ?? ''} onChange={(e) => onChange('city', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quận/Huyện</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.district ?? ''} onChange={(e) => onChange('district', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã bưu điện</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.postalCode ?? ''} onChange={(e) => onChange('postalCode', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã khách hàng</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent" value={form.customerCode ?? ''} onChange={(e) => onChange('customerCode', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            <h2 className="text-lg font-semibold text-gray-900">Trạng thái</h2>
          </div>
          <div className="p-6">
            <label className="inline-flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={!!form.isActive}
                  onChange={(e) => onChange('isActive', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition-colors"></div>
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-900">Hoạt động</span>
                <p className="text-xs text-gray-500">Khách hàng đang hoạt động</p>
              </div>
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};

