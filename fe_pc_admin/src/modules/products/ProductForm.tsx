import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addProduct, getProductById, updateProduct, ProductAddPayload } from '../../services/productsService';
import { useToast } from '../../components/common/ToastProvider';
import { Product } from '../../types';
import { SimpleSearchSelect, OptionItem } from '../../components/common/SimpleSearchSelect';
import { searchStores, getStoreById } from '../../services/storesService';
import { searchCategories, getCategoryById } from '../../services/categoriesService';

const formatNumberVi = (n?: number | null) => {
  if (n === undefined || n === null || isNaN(Number(n))) return '';
  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(Number(n));
};
const unformatToNumber = (s: string) => {
  const num = parseInt(s.replace(/[^0-9]/g, ''), 10);
  return isNaN(num) ? undefined : num;
};

export const ProductForm: React.FC = () => {
  const { productId } = useParams();
  const isEdit = useMemo(() => Boolean(productId), [productId]);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);

  const [form, setForm] = useState<Partial<Product & ProductAddPayload>>({
    storeId: undefined,
    categoryId: undefined,
    brandId: undefined,
    productName: '',
    productCode: '',
    description: '',
    price: undefined,
    discountPrice: undefined,
    quantity: undefined,
    sku: '',
    featuredImage: '',
    isActive: true,
  });

  const [priceText, setPriceText] = useState('');
  const [discountPriceText, setDiscountPriceText] = useState('');

  const [selectedStore, setSelectedStore] = useState<OptionItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<OptionItem | null>(null);
  const [specText, setSpecText] = useState<string>('');

  useEffect(() => {
    const load = async () => {
      if (!isEdit || !productId) return;
      try {
        setInitialLoading(true);
        const data = await getProductById(Number(productId));
        if (data) {
          const storeId = (data as any).storeId ?? 1;
          const categoryId = data.categoryId ?? 1;
          setForm({
            productId: data.productId,
            storeId,
            categoryId,
            brandId: data.brandId,
            productName: data.productName,
            productCode: data.productCode ?? '',
            description: data.description ?? '',
            price: data.price ?? 0,
            discountPrice: (data as any).discountPrice,
            quantity: data.stockQuantity ?? (data as any).quantity,
            sku: (data as any).sku ?? '',
            featuredImage: data.featuredImage ?? '',
            isActive: data.isActive ?? true,
          });
          setPriceText(formatNumberVi(data.price as any));
          setDiscountPriceText(formatNumberVi((data as any).discountPrice as any));
          // Prefill specifications text if available
          try {
            const specs = (data as any).specifications;
            if (specs) {
              if (typeof specs === 'string') setSpecText(specs);
              else setSpecText(JSON.stringify(specs, null, 2));
            } else {
              setSpecText('');
            }
          } catch (_) { setSpecText(''); }

          try {
            const [store, category] = await Promise.all([
              getStoreById(Number(storeId)),
              getCategoryById(Number(categoryId)),
            ]);
            if (store) setSelectedStore({ id: store.storeId, label: store.name || store.storeName || `Store #${store.storeId}` });
            if (category) setSelectedCategory({ id: category.categoryId, label: category.categoryName || `Category #${category.categoryId}` });
          } catch (_) { }
        }
      } finally {
        setInitialLoading(false);
      }
    };
    load();
  }, [isEdit, productId]);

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
      const categoryId = selectedCategory?.id ?? form.categoryId;
      if (!storeId || !categoryId) {
        showToast({ type: 'warning', message: 'Vui lòng chọn Store và Category' });
        setLoading(false);
        return;
      }

      // Build payloads (ensure numbers)
      const priceNum = form.price ?? unformatToNumber(priceText) ?? 0;
      const discountNum = (form.discountPrice ?? unformatToNumber(discountPriceText));
      const payload: ProductAddPayload = {
        storeId: Number(storeId),
        categoryId: Number(categoryId),
        brandId: form.brandId !== undefined ? (form.brandId as any) : undefined,
        productName: form.productName || '',
        productCode: form.productCode || undefined,
        description: form.description || undefined,
        price: Number(priceNum) || 0,
        discountPrice: discountNum !== undefined && discountNum !== null ? Number(discountNum) : undefined,
        quantity: form.quantity !== undefined && form.quantity !== null ? Number(form.quantity) : undefined,
        sku: form.sku || undefined,
        featuredImage: form.featuredImage || undefined,
        isActive: form.isActive ?? true,
      };

      // Attach specifications if provided (validate JSON)
      const specTrim = (specText || '').trim();
      if (specTrim.length > 0) {
        try {
          const parsed = JSON.parse(specTrim);
          (payload as any).specifications = parsed; // backend accepts object or string JSON
        } catch (e) {
          showToast({ type: 'warning', message: 'Thông số kỹ thuật (JSON) không hợp lệ' });
          setLoading(false);
          return;
        }
      }

      if (isEdit && productId) {
        await updateProduct(Number(productId), { ...payload, productId: Number(productId) } as any);
        showToast({ type: 'success', message: 'Cập nhật sản phẩm thành công' });
        navigate(`/products/${productId}`);
      } else {
        const created = await addProduct(payload);
        showToast({ type: 'success', message: 'Thêm sản phẩm thành công' });
        navigate(`/products/${created?.productId ?? ''}`.replace(/\/$/, ''));
      }
    } catch (err) {
      showToast({ type: 'error', message: 'Lưu sản phẩm thất bại' });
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEdit ? 'Cập nhật thông tin sản phẩm' : 'Điền thông tin để tạo sản phẩm mới'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="px-5 py-2.5 rounded-lg text-sm font-medium bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
            onClick={() => navigate(-1)}
            type="button"
          >
            Hủy bỏ
          </button>
          <button
            className="px-5 py-2.5 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onSubmit as any}
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Đang lưu...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Lưu sản phẩm
              </span>
            )}
          </button>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Basic Information Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Thông tin cơ bản
            </h2>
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
              label="Danh mục"
              placeholder="Nhập tên/mã danh mục để tìm..."
              value={selectedCategory}
              onChange={(opt) => {
                setSelectedCategory(opt);
                onChange('categoryId', opt?.id ?? undefined);
              }}
              fetchOptions={fetchCategoryOptions}
              required
            />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên sản phẩm <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="Nhập tên sản phẩm..."
                value={form.productName ?? ''}
                onChange={(e) => onChange('productName', e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã sản phẩm</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="VD: LAPTOP-001"
                value={form.productCode ?? ''}
                onChange={(e) => onChange('productCode', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="VD: SKU-12345"
                value={form.sku ?? ''}
                onChange={(e) => onChange('sku', e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả sản phẩm</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                rows={5}
                placeholder="Nhập mô tả chi tiết về sản phẩm..."
                value={form.description ?? ''}
                onChange={(e) => onChange('description', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Pricing & Inventory Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Giá & Tồn kho
            </h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giá bán <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  className="w-full border border-gray-300 rounded-lg pl-4 pr-12 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  value={priceText}
                  placeholder="0"
                  onChange={(e) => {
                    const num = unformatToNumber(e.target.value) ?? 0;
                    setPriceText(formatNumberVi(num));
                    onChange('price', num);
                  }}
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">₫</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Giá khuyến mãi</label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  className="w-full border border-gray-300 rounded-lg pl-4 pr-12 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  value={discountPriceText}
                  placeholder="0"
                  onChange={(e) => {
                    const num = unformatToNumber(e.target.value);
                    setDiscountPriceText(num === undefined ? '' : formatNumberVi(num));
                    onChange('discountPrice', num);
                  }}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">₫</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Số lượng tồn kho</label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="0"
                value={form.quantity ?? ''}
                onChange={(e) => onChange('quantity', e.target.value ? Number(e.target.value) : undefined)}
                min="0"
              />
            </div>
          </div>
        </div>

        {/* Media Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Hình ảnh
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">URL ảnh đại diện</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  placeholder="https://example.com/image.jpg"
                  value={form.featuredImage ?? ''}
                  onChange={(e) => onChange('featuredImage', e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-2">Nhập URL hình ảnh sản phẩm</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Xem trước</label>
                <div className="aspect-square rounded-lg border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50">
                  {form.featuredImage ? (
                    <img
                      src={form.featuredImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23f3f4f6" width="100" height="100"/%3E%3Ctext fill="%239ca3af" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EError%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Thông số kỹ thuật
            </h2>
          </div>
          <div className="p-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Specifications (JSON format)</label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all font-mono text-sm bg-gray-50 resize-none"
              rows={8}
              placeholder='{\n  "cpu": "AMD Ryzen 7 5700X",\n  "gpu": "Radeon RX 6700 XT",\n  "ram": "16GB DDR4",\n  "storage": "512GB SSD"\n}'
              value={specText}
              onChange={(e) => setSpecText(e.target.value)}
            />
            <div className="flex items-start gap-2 mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-xs text-blue-800">
                <p className="font-medium mb-1">Hướng dẫn:</p>
                <ul className="list-disc list-inside space-y-0.5 text-blue-700">
                  <li>Nhập dữ liệu theo định dạng JSON hợp lệ</li>
                  <li>Để trống nếu không muốn thay đổi thông số kỹ thuật</li>
                  <li>Ví dụ: {`{"key": "value", "key2": "value2"}`}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Status Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Trạng thái
            </h2>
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
                <span className="text-sm font-medium text-gray-900">Đang bán</span>
                <p className="text-xs text-gray-500">Sản phẩm sẽ hiển thị trên website</p>
              </div>
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};

