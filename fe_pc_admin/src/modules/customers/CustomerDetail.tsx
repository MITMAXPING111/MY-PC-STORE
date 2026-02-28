import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Customer } from '../../types';
import { getCustomerById } from '../../services/customersService';
import { getAllOrders } from '../../services/ordersService';
import { getUserById } from '../../services/usersService';

const formatCurrency = (value: number = 0) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

export const CustomerDetail: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [ordersStats, setOrdersStats] = useState<{ totalOrders: number; totalSpent: number }>({ totalOrders: 0, totalSpent: 0 });
  const [userInfo, setUserInfo] = useState<any | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        if (!customerId) return;
        const [cus, allOrders] = await Promise.all([
          getCustomerById(Number(customerId)),
          getAllOrders(),
        ]);
        setCustomer(cus);
        if (cus && (cus as any).userId) {
          try {
            const u = await getUserById(Number((cus as any).userId));
            setUserInfo(u);
          } catch (_) { /* ignore */ }
        }
        const stats = (allOrders || []).reduce(
          (acc, o: any) => {
            if (Number(o.customerId) === Number(customerId)) {
              acc.totalOrders += 1;
              acc.totalSpent += Number(o.totalAmount || 0) || 0;
            }
            return acc;
          },
          { totalOrders: 0, totalSpent: 0 }
        );
        setOrdersStats(stats);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [customerId]);

  const phone = useMemo(() => customer?.phone || customer?.phoneNumber || '-', [customer]);
  const genderLabel = useMemo(() => {
    const g = (customer as any)?.gender ? String((customer as any).gender).toLowerCase().trim() : '';
    if (['male', 'nam', 'm'].includes(g)) return 'Nam';
    if (['female', 'nu', 'nữ', 'f'].includes(g)) return 'Nữ';
    if (['other', 'khac', 'khác'].includes(g)) return 'Khác';
    return '-';
  }, [customer]);

  if (loading) return <div className="p-6">Đang tải...</div>;
  if (!customer) return <div className="p-6">Không tìm thấy khách hàng.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-400">Chi tiết khách hàng</p>
          <h1 className="text-2xl font-semibold text-gray-900 mt-1">{customer.fullName}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200"
            onClick={() => navigate(-1)}
          >
            Quay lại
          </button>
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700"
            onClick={() => navigate(`/customers/${customer.customerId}/edit`)}
          >
            Chỉnh sửa
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="grid grid-cols-1 gap-3">
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm font-medium">{customer.email || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Điện thoại</p>
              <p className="text-sm font-medium">{phone}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Giới tính</p>
              <p className="text-sm font-medium">{genderLabel}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">User gán</p>
              <p className="text-sm font-medium">{(customer as any).userId ? `${(customer as any).userId} - ${userInfo?.displayName || userInfo?.username || userInfo?.email || ''}` : 'Không có'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Địa chỉ</p>
              <p className="text-sm font-medium">{customer.address || '-'}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="text-xs text-gray-500">Thành phố</p>
                <p className="text-sm font-medium">{customer.city || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Quận/Huyện</p>
                <p className="text-sm font-medium">{customer.district || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Mã bưu điện</p>
                <p className="text-sm font-medium">{customer.postalCode || '-'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-500">Tổng đơn hàng</p>
              <p className="text-xl font-semibold">{ordersStats.totalOrders}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Tổng chi tiêu</p>
              <p className="text-xl font-semibold text-blue-600">{formatCurrency(ordersStats.totalSpent)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

