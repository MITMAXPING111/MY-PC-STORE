import React, { useMemo, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { mockCurrentUser, mockOrders, mockAddresses } from '@/data';
import { useUserStore } from '@/store/user.store';
import { useNavigate } from 'react-router-dom';
import type { Address } from '@/types/customer';

export const AccountPage: React.FC = () => {
  const user = mockCurrentUser;
  const orders = mockOrders.slice(0, 5);
  const logout = useUserStore((s) => s.logout);
  const navigate = useNavigate();

  // Profile form state
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
  });

  // Mock addresses for current customer (demo)
  const initialAddresses = useMemo(
    () => mockAddresses.filter((a) => a.customerId === 'customer-001'),
    []
  );
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);

  const handleSaveProfile = () => {
    // Chỉ mock lưu local state
    setEditing(false);
  };

  const handleAddAddress = () => {
    const newAddr: Address = {
      id: `addr-${Math.random().toString(36).slice(2, 7)}`,
      customerId: 'customer-001',
      street: 'Nhập địa chỉ mới',
      ward: '',
      district: '',
      city: '',
      zipCode: '',
      isDefault: addresses.length === 0,
    };
    setAddresses([newAddr, ...addresses]);
  };

  const handleUpdateAddress = (id: string, patch: Partial<Address>) => {
    setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const handleRemoveAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSetDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Tài khoản" />

        {/* Profile */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src={user.avatar} alt={user.firstName} className="w-16 h-16 rounded-full bg-gray-100" />
              <div>
                <div className="text-lg font-semibold">{user.firstName} {user.lastName}</div>
                <div className="text-sm text-gray-600">{user.email}</div>
                <div className="text-sm text-gray-600">SĐT: {user.phone}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing((v) => !v)} className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition">
                {editing ? 'Hủy' : 'Chỉnh sửa'}
              </button>
              <button onClick={handleLogout} className="px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition">
                Đăng xuất
              </button>
            </div>
          </div>

          {editing && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Họ</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  value={profile.lastName}
                  onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Tên</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  value={profile.firstName}
                  onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Số điện thoại</label>
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <button onClick={handleSaveProfile} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
                  Lưu thay đổi
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Addresses */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Địa chỉ nhận hàng</h3>
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex justify-between items-center mb-3">
              <div className="text-sm text-gray-600">Quản lý sổ địa chỉ mặc định khi thanh toán</div>
              <button onClick={handleAddAddress} className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition">+ Thêm địa chỉ</button>
            </div>
            <div className="space-y-3">
              {addresses.map((a) => (
                <div key={a.id} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm">
                      <div className="font-medium">{a.street}</div>
                      <div className="text-gray-600">
                        {a.ward && `${a.ward}, `}{a.district && `${a.district}, `}{a.city}
                      </div>
                      <div className="text-gray-500">Mã bưu chính: {a.zipCode || '-'}</div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      {a.isDefault ? (
                        <span className="px-2 py-1 rounded bg-green-100 text-green-700">Mặc định</span>
                      ) : (
                        <button onClick={() => handleSetDefault(a.id)} className="px-2 py-1 rounded border hover:bg-gray-50">Đặt mặc định</button>
                      )}
                      <button onClick={() => handleUpdateAddress(a.id, { street: prompt('Cập nhật địa chỉ', a.street) || a.street })} className="px-2 py-1 rounded border hover:bg-gray-50">Sửa</button>
                      <button onClick={() => handleRemoveAddress(a.id)} className="px-2 py-1 rounded border hover:bg-gray-50 text-red-600">Xóa</button>
                    </div>
                  </div>
                </div>
              ))}
              {addresses.length === 0 && (
                <div className="text-sm text-gray-500">Chưa có địa chỉ nào.</div>
              )}
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Đơn hàng gần đây</h3>
          <div className="bg-white rounded-xl border border-gray-100 divide-y">
            {orders.map((o) => (
              <div key={o.id} className="p-4 flex items-center justify-between text-sm">
                <div className="space-y-1">
                  <div className="font-medium">Mã đơn: {o.id}</div>
                  <div className="text-gray-600">Trạng thái: {o.status}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{o.finalPrice.toLocaleString('vi-VN')}₫</div>
                  <div className="text-gray-500">{new Date(o.createdAt).toLocaleDateString('vi-VN')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

