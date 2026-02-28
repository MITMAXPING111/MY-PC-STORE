import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'primary' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title = 'Xác nhận',
  message,
  confirmText = 'Xác nhận',
  cancelText = 'Hủy',
  variant = 'primary',
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!open) return null;

  // Close with ESC key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!loading) onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, loading, onCancel]);


  const btnBase = 'px-4 py-2 rounded-lg text-sm font-medium focus:outline-none disabled:opacity-50';
  const confirmBtn =
    variant === 'danger'
      ? `${btnBase} bg-red-600 text-white hover:bg-red-700`
      : `${btnBase} bg-gray-900 text-white hover:bg-gray-800`;
  const cancelBtn = `${btnBase} bg-gray-100 text-gray-700 hover:bg-gray-200`;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
      <div className="relative bg-white w-[92%] max-w-md rounded-xl shadow-lg p-5">
        <button
          onClick={onCancel}
          title="Đóng"
          className="absolute top-3 right-3 w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
          aria-label="Đóng"
        >
          <X className="w-4 h-4" strokeWidth={2.5} />
        </button>
        {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
        <p className="text-sm text-gray-600 mb-5">{message}</p>
        <div className="flex items-center justify-end gap-3">
          <button className={cancelBtn} onClick={onCancel} disabled={loading}>
            {cancelText}
          </button>
          <button className={confirmBtn} onClick={onConfirm} disabled={loading}>
            {loading ? 'Đang xử lý...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

