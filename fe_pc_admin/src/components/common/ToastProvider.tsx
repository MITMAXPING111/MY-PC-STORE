import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  type?: ToastType;
  title?: string;
  message: string;
  duration?: number; // ms
}

interface Toast extends Required<ToastOptions> {
  id: string;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const typeStyles: Record<ToastType, { bg: string; text: string; icon: JSX.Element }> = {
  success: { bg: 'bg-green-600', text: 'text-white', icon: <span>✓</span> },
  error: { bg: 'bg-red-600', text: 'text-white', icon: <span>⚠</span> },
  warning: { bg: 'bg-yellow-600', text: 'text-white', icon: <span>!</span> },
  info: { bg: 'bg-blue-600', text: 'text-white', icon: <span>ℹ</span> },
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Record<string, any>>({});

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current[id];
    if (timer) {
      clearTimeout(timer);
      delete timers.current[id];
    }
  }, []);

  const showToast = useCallback((opts: ToastOptions) => {
    const toast: Toast = {
      id: Math.random().toString(36).slice(2),
      type: opts.type ?? 'info',
      title: opts.title ?? '',
      message: opts.message,
      duration: opts.duration ?? 2500,
    };
    setToasts((prev) => [...prev, toast]);
    timers.current[toast.id] = setTimeout(() => removeToast(toast.id), toast.duration);
  }, [removeToast]);

  const ctx = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      {/* Container */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3">
        {toasts.map((t) => {
          const styles = typeStyles[t.type];
          return (
            <div key={t.id} className={`w-80 shadow-lg rounded-lg overflow-hidden ${styles.bg} ${styles.text}`}>
              <div className="p-3 flex items-start gap-3">
                <div className="mt-0.5">{styles.icon}</div>
                <div className="flex-1">
                  {t.title && <p className="text-sm font-semibold leading-5">{t.title}</p>}
                  <p className="text-sm leading-5">{t.message}</p>
                </div>
                <button
                  onClick={() => removeToast(t.id)}
                  className="ml-2 text-white/80 hover:text-white"
                  aria-label="Đóng"
                >
                  ×
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

