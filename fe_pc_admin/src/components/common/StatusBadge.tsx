import React from 'react';

interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  label?: string;
}

const statusConfig: Record<string, { color: string; bgColor: string; label: string }> = {
  // Order statuses
  pending: { color: 'text-yellow-700', bgColor: 'bg-yellow-100', label: 'Chờ xác nhận' },
  confirmed: { color: 'text-blue-700', bgColor: 'bg-blue-100', label: 'Đã xác nhận' },
  shipping: { color: 'text-blue-700', bgColor: 'bg-blue-100', label: 'Đang giao' },
  completed: { color: 'text-green-700', bgColor: 'bg-green-100', label: 'Hoàn thành' },
  cancelled: { color: 'text-red-700', bgColor: 'bg-red-100', label: 'Đã hủy' },

  // Payment statuses
  paid: { color: 'text-green-700', bgColor: 'bg-green-100', label: 'Đã thanh toán' },
  failed: { color: 'text-red-700', bgColor: 'bg-red-100', label: 'Thất bại' },

  // Product statuses
  active: { color: 'text-green-700', bgColor: 'bg-green-100', label: 'Đang bán' },
  inactive: { color: 'text-gray-700', bgColor: 'bg-gray-100', label: 'Ẩn' },
  discontinued: { color: 'text-red-700', bgColor: 'bg-red-100', label: 'Ngừng bán' },

  // Review statuses
  approved: { color: 'text-green-700', bgColor: 'bg-green-100', label: 'Đã duyệt' },
  rejected: { color: 'text-red-700', bgColor: 'bg-red-100', label: 'Từ chối' },

  // General statuses
  active_general: { color: 'text-green-700', bgColor: 'bg-green-100', label: 'Hoạt động' },
  inactive_general: { color: 'text-gray-700', bgColor: 'bg-gray-100', label: 'Không hoạt động' },
};

const variantConfig: Record<string, { color: string; bgColor: string }> = {
  default: { color: 'text-gray-700', bgColor: 'bg-gray-100' },
  success: { color: 'text-green-700', bgColor: 'bg-green-100' },
  warning: { color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
  error: { color: 'text-red-700', bgColor: 'bg-red-100' },
  info: { color: 'text-blue-700', bgColor: 'bg-blue-100' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  variant = 'default',
  label,
}) => {
  const config = statusConfig[status] || variantConfig[variant];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}
    >
      {label || config.label || status}
    </span>
  );
};

