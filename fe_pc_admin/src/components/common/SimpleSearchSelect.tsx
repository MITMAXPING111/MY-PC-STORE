import React, { useEffect, useRef, useState } from 'react';

export interface OptionItem {
  id: number;
  label: string;
}

interface SimpleSearchSelectProps {
  label: string;
  placeholder?: string;
  value: OptionItem | null;
  onChange: (v: OptionItem | null) => void;
  fetchOptions: (keyword: string) => Promise<OptionItem[]>;
  disabled?: boolean;
  required?: boolean;
}

export const SimpleSearchSelect: React.FC<SimpleSearchSelectProps> = ({
  label,
  placeholder,
  value,
  onChange,
  fetchOptions,
  disabled = false,
  required = false,
}) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [options, setOptions] = useState<OptionItem[]>([]);
  const timer = useRef<any>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await fetchOptions(keyword.trim());
        setOptions(data);
      } finally {
        setLoading(false);
      }
    }, 300);
  }, [keyword, open, fetchOptions]);

  return (
    <div className="w-full" ref={ref}>
      <label className="text-sm text-gray-600">{label}</label>
      <div
        className={`mt-1 border rounded-lg px-3 py-2 bg-white ${disabled ? 'bg-gray-50' : ''}`}
        onClick={() => !disabled && setOpen(true)}
      >
        <input
          value={open ? keyword : value?.label || ''}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          required={required && !value}
          className="w-full outline-none bg-transparent"
        />
      </div>
      {open && (
        <div className="relative z-50">
          <div className="absolute left-0 right-0 bg-white border rounded-lg shadow mt-1 max-h-56 overflow-auto">
            {loading ? (
              <div className="p-3 text-sm text-gray-500">Đang tải...</div>
            ) : options.length === 0 ? (
              <div className="p-3 text-sm text-gray-500">Không có dữ liệu</div>
            ) : (
              options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                    setKeyword('');
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                    value?.id === opt.id ? 'bg-gray-50' : ''
                  }`}
                >
                  {opt.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

