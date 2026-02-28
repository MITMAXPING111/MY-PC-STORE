import { ShippingMethod } from '@/types/shipping';

export const mockShippingMethods: ShippingMethod[] = [
  {
    id: 'shipping-001',
    name: 'Giao hàng tiêu chuẩn',
    description: 'Giao hàng trong 3-5 ngày làm việc',
    cost: 50000,
    estimatedDays: 5,
    isActive: true,
  },
  {
    id: 'shipping-002',
    name: 'Giao hàng nhanh',
    description: 'Giao hàng trong 1-2 ngày làm việc',
    cost: 100000,
    estimatedDays: 2,
    isActive: true,
  },
  {
    id: 'shipping-003',
    name: 'Giao hàng siêu tốc',
    description: 'Giao hàng cùng ngày hoặc hôm sau',
    cost: 200000,
    estimatedDays: 1,
    isActive: true,
  },
  {
    id: 'shipping-004',
    name: 'Giao hàng quốc tế',
    description: 'Giao hàng ra nước ngoài trong 7-14 ngày',
    cost: 500000,
    estimatedDays: 14,
    isActive: true,
  },
  {
    id: 'shipping-005',
    name: 'Nhận tại cửa hàng',
    description: 'Nhận hàng tại cửa hàng gần nhất',
    cost: 0,
    estimatedDays: 1,
    isActive: true,
  },
];

