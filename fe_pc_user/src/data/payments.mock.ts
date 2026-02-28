import { PaymentMethod, Payment } from '@/types/payment';

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'payment-method-001',
    name: 'Thẻ tín dụng / Thẻ ghi nợ',
    description: 'Thanh toán bằng thẻ Visa, Mastercard, JCB',
    icon: 'credit-card',
    isActive: true,
  },
  {
    id: 'payment-method-002',
    name: 'Chuyển khoản ngân hàng',
    description: 'Chuyển khoản trực tiếp từ tài khoản ngân hàng',
    icon: 'bank',
    isActive: true,
  },
  {
    id: 'payment-method-003',
    name: 'Ví điện tử',
    description: 'Thanh toán bằng Momo, ZaloPay, PayPal',
    icon: 'wallet',
    isActive: true,
  },
  {
    id: 'payment-method-004',
    name: 'Thanh toán khi nhận hàng',
    description: 'Thanh toán tiền mặt khi nhận hàng',
    icon: 'cash',
    isActive: true,
  },
  {
    id: 'payment-method-005',
    name: 'Cicil / Trả góp',
    description: 'Trả góp 0% lãi suất',
    icon: 'installment',
    isActive: true,
  },
];

export const mockPayments: Payment[] = [
  {
    id: 'payment-001',
    orderId: 'order-001',
    method: 'credit_card',
    amount: 14030000,
    status: 'completed',
    createdAt: '2025-01-01T10:30:00Z',
    updatedAt: '2025-01-01T10:35:00Z',
  },
  {
    id: 'payment-002',
    orderId: 'order-002',
    method: 'bank_transfer',
    amount: 22090000,
    status: 'pending',
    createdAt: '2025-01-18T09:15:00Z',
    updatedAt: '2025-01-18T09:15:00Z',
  },
  {
    id: 'payment-003',
    orderId: 'order-003',
    method: 'e_wallet',
    amount: 24130000,
    status: 'completed',
    createdAt: '2025-01-19T16:45:00Z',
    updatedAt: '2025-01-19T16:50:00Z',
  },
  {
    id: 'payment-004',
    orderId: 'order-004',
    method: 'credit_card',
    amount: 15355000,
    status: 'pending',
    createdAt: '2025-01-20T13:20:00Z',
    updatedAt: '2025-01-20T13:20:00Z',
  },
  {
    id: 'payment-005',
    orderId: 'order-005',
    method: 'bank_transfer',
    amount: 18590000,
    status: 'refunded',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-16T14:30:00Z',
  },
];

