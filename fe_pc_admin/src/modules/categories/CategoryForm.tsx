import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '../../components/common/ToastProvider';
import { SimpleSearchSelect, OptionItem } from '../../components/common/SimpleSearchSelect';
import {
  addCategory,
  updateCategory,
  getCategoryById,
  CategoryAddPayload,
  CategoryUpdatePayload,
} from '../../services/categoriesService';
import { searchStores, getStoreById } from '../../services/storesService';
import { searchCategories, getCategoryById as getCatById } from '../../services/categoriesService';

export const CategoryForm: React.FC = () => {
  const { categoryId } = useParams();
  const isEdit = useMemo(() => Boolean(categoryId), [categoryId]);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);

  const [form, setForm] = useState<Partial<CategoryAddPayload & CategoryUpdatePayload>>({
    storeId: undefined,
    categoryName: '',
    categoryCode: '',
    description: '',
    parentCategoryId: undefined,
    icon: '',
    displayOrder: undefined,
    isActive: true,
  });

  const [selectedStore, setSelectedStore] = useState<OptionItem | null>(null);
  const [selectedParentCategory, setSelectedParentCategory] = useState<OptionItem | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!isEdit || !categoryId) return;
      try {
        setInitialLoading(true);
        const data = await getCategoryById(Number(categoryId));
        if (data) {
          const storeId = (data as any).storeId ?? 1;
          const parentId = (data as any).parentCategoryId ?? undefined;
          setForm({
            categoryId: data.categoryId,
            storeId,
            categoryName: data.categoryName || '',
            categoryCode: (data as any).categoryCode || '',
            description: (data as any).description || '',
            parentCategoryId: parentId,
            icon: (data as any).icon || '',
            displayOrder: (data as any).displayOrder ?? undefined,
            isActive: (data as any).isActive ?? true,
          });
          try {
            const [store, parentCat] = await Promise.all([
              getStoreById(Number(storeId)),
              parentId ? getCatById(Number(parentId)) : Promise.resolve(null),
            ]);
            if (store) setSelectedStore({ id: store.storeId, label: store.name || store.storeName || `Store #${store.storeId}` });
            if (parentCat) setSelectedParentCategory({ id: parentCat.categoryId, label: parentCat.categoryName || `Category #${parentCat.categoryId}` });
          } catch (_) { }
        }
      } finally {
        setInitialLoading(false);
      }
    };
    load();
  }, [isEdit, categoryId]);

  // Hotkey: Ctrl/Cmd + S to save
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        const formEl = document.getElementById('category-form') as HTMLFormElement | null;
        formEl?.requestSubmit();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);


  const onChange = (field: string, value: any) => setForm((prev) => ({ ...prev, [field]: value }));

  const fetchStoreOptions = async (keyword: string): Promise<OptionItem[]> => {
    const list = await searchStores(keyword);
    return list.map((s) => ({ id: s.storeId, label: s.name || s.storeName || `Store #${s.storeId}` }));
  };

  const fetchCategoryOptions = async (keyword: string): Promise<OptionItem[]> => {
    const list = await searchCategories(keyword);
    return list.map((c) => ({ id: c.categoryId, label: c.categoryName || `Category #${c.categoryId}` }));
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
      if (!form.categoryName || !form.categoryName.trim()) {
        showToast({ type: 'warning', message: 'Vui lòng nhập Tên danh mục' });
        setLoading(false);
        return;
      }

      const payload: CategoryAddPayload = {
        storeId: Number(storeId),
        categoryName: form.categoryName.trim(),
        categoryCode: (form.categoryCode || undefined) as any,
        description: (form.description || undefined) as any,
        parentCategoryId: (selectedParentCategory?.id ?? form.parentCategoryId) as any,
        icon: (form.icon || undefined) as any,
        displayOrder: form.displayOrder !== undefined && form.displayOrder !== null ? Number(form.displayOrder) : undefined,
        isActive: form.isActive ?? true,
      };

      if (isEdit && categoryId) {
        await updateCategory(Number(categoryId), { ...(payload as any), categoryId: Number(categoryId) });
        showToast({ type: 'success', message: 'Cập nhật danh mục thành công' });
        navigate('/categories');
      } else {
        await addCategory(payload);
        showToast({ type: 'success', message: 'Thêm danh mục thành công' });
        navigate('/categories');
      }
    } catch (err) {
      showToast({ type: 'error', message: 'Lưu danh mục thất bại' });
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
          <p className="text-xs uppercase tracking-wider text-gray-400">{isEdit ? 'Cập nhật thông tin danh mục' : 'Tạo danh mục mới'}</p>
          <h1 className="text-2xl font-semibold text-gray-900 mt-1">
            {isEdit ? 'Chỉnh sửa danh mục' : 'Thêm danh mục'}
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
                Lưu danh mục
              </>
            )}
          </button>
        </div>
      </div>

      <form id="category-form" onSubmit={onSubmit} className="space-y-6">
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
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <SimpleSearchSelect
                    label="Danh mục cha"
                    placeholder="Nhập tên/mã danh mục để tìm..."
                    value={selectedParentCategory}
                    onChange={(opt) => {
                      setSelectedParentCategory(opt);
                      onChange('parentCategoryId', opt?.id ?? undefined);
                    }}
                    fetchOptions={fetchCategoryOptions}
                  />
                </div>
                {selectedParentCategory && (
                  <button
                    type="button"
                    onClick={() => { setSelectedParentCategory(null); onChange('parentCategoryId', undefined); }}
                    className="h-10 px-3 rounded-lg border text-sm text-gray-700 hover:bg-gray-50"
                    title="Xóa chọn"
                  >
                    Xóa chọn
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-500">Tùy chọn nếu danh mục này thuộc một danh mục cha.</p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên danh mục <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="Nhập tên danh mục..."
                value={form.categoryName ?? ''}
                onChange={(e) => onChange('categoryName', e.target.value)}
                required
              />
              <p className="mt-1 text-xs text-gray-500">Slug sẽ được tự động tạo từ tên danh mục.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã danh mục</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="VD: CAT-001"
                value={(form.categoryCode as any) ?? ''}
                onChange={(e) => onChange('categoryCode', e.target.value)}
              />
              <p className="mt-1 text-xs text-gray-500">Có thể để trống, hệ thống vẫn hoạt động bình thường.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Thứ tự hiển thị</label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="0"
                value={form.displayOrder ?? ''}
                onChange={(e) => onChange('displayOrder', e.target.value ? Number(e.target.value) : undefined)}
                min={0}
              />
              <p className="mt-1 text-xs text-gray-500">Số nhỏ hơn sẽ hiển thị trước.</p>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                rows={4}
                placeholder="Nhập mô tả cho danh mục..."
                value={(form.description as any) ?? ''}
                onChange={(e) => onChange('description', e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Icon (URL hoặc class)</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="VD: https://... hoặc fa fa-icon"
                value={(form.icon as any) ?? ''}
                onChange={(e) => onChange('icon', e.target.value)}
              />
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
                <p className="text-xs text-gray-500">Danh mục sẽ hiển thị trên website</p>
              </div>
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};

