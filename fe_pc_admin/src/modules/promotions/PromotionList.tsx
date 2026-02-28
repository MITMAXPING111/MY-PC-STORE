import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, X } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Promotion } from '../../types';
import { getPromotionsPaging, deletePromotion, addPromotion, updatePromotion } from '../../services/promotionsService';
import { useToast } from '../../components/common/ToastProvider';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { getStores, StoreItem } from '../../services/storesService';
import { ToggleSwitch } from '../../components/common/ToggleSwitch';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
};

// Main List Component
export const PromotionList: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  // Delete confirmation state
  const [confirmDelete, setConfirmDelete] = useState({ open: false, promotion: null as Promotion | null });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null);
  const [storeMap, setStoreMap] = useState<Record<number, string>>({});

  const itemsPerPage = 10;

  const fetchData = async (page: number) => {
    setLoading(true);
    try {
      const data = await getPromotionsPaging(page, itemsPerPage);
      setPromotions(data.items);
      setTotalItems(data.totalRecords);
    } catch (err) {
      showToast({ type: 'error', message: 'Lỗi khi tải danh sách khuyến mãi.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  useEffect(() => {
    // Fetch all stores once to create a map for display
    getStores().then(stores => {
      const newMap: Record<number, string> = {};
      stores.forEach(store => {
        newMap[store.storeId] = store.name || `Store #${store.storeId}`;
      });
      setStoreMap(newMap);
    });
  }, []);

  const handleOpenModal = (promotion: Promotion | null) => {
    setEditingPromotion(promotion);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPromotion(null);
  };

  const handleSaveSuccess = () => {
    handleCloseModal();
    fetchData(currentPage); // Refresh data
  };

  const handleDelete = async () => {
    if (!confirmDelete.promotion) return;
    try {
      await deletePromotion(confirmDelete.promotion.promotionId);
      showToast({ type: 'success', message: 'Xóa khuyến mãi thành công!' });
      fetchData(currentPage); // Refresh data
    } catch (error) {
      showToast({ type: 'error', message: 'Xóa thất bại.' });
    } finally {
      setConfirmDelete({ open: false, promotion: null });
    }
  };

  const promotionColumns: Column<Promotion>[] = [
    { key: 'promotionName', label: 'Tên khuyến mãi' },
    { key: 'promotionCode', label: 'Mã' },
    { key: 'storeId', label: 'Cửa hàng', render: (_, r) => <span>{storeMap[r.storeId] ?? '—'}</span> },
    {
      key: 'discountValue', label: 'Giảm giá', render: (_, r) => (
        <span>
          {(r.discountType === 'Percent' || r.discountType === 'Phần trăm')
            ? `${r.discountValue}%`
            : formatCurrency(r.discountValue)}
        </span>
      )
    },
    { key: 'startDate', label: 'Ngày bắt đầu', render: (_, r) => new Date(r.startDate!).toLocaleDateString('vi-VN') },
    { key: 'endDate', label: 'Ngày kết thúc', render: (_, r) => new Date(r.endDate!).toLocaleDateString('vi-VN') },
    { key: 'isActive', label: 'Trạng thái', render: (_, r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    {
      key: 'promotionId',
      label: 'Thao tác',
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleOpenModal(record)} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"><Edit3 className="w-4 h-4" /></button>
          <button onClick={() => setConfirmDelete({ open: true, promotion: record })} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Quản lý khuyến mãi</h1>
          <p className="text-sm text-gray-500 mt-1">Thêm, sửa và quản lý các chương trình khuyến mãi.</p>
        </div>
        <button onClick={() => handleOpenModal(null)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
          <Plus className="w-4 h-4" /> Tạo khuyến mãi
        </button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <DataTable columns={promotionColumns} data={promotions} loading={loading} />
        <Pagination currentPage={currentPage} totalPages={Math.ceil(totalItems / itemsPerPage)} onPageChange={setCurrentPage} totalItems={totalItems} itemsPerPage={itemsPerPage} />
      </div>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Xác nhận xóa"
        message={`Bạn có chắc muốn xóa khuyến mãi "${confirmDelete.promotion?.promotionName}"?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete({ open: false, promotion: null })}
        variant="danger"
      />

      {isModalOpen && (
        <PromotionFormModal
          promotion={editingPromotion}
          onClose={handleCloseModal}
          onSaveSuccess={handleSaveSuccess}
        />
      )}
    </div>
  );
};

// Helper components for Form
const InputField = ({ name, label, control, rules, errors, type = 'text' }: any) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => <input type={type} {...field} value={field.value ?? ''} className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm" />}
    />
    {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>}
  </div>
);

const SelectField = ({ name, label, control, rules, errors, children }: any) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => <select {...field} className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm">{children}</select>}
    />
    {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>}
  </div>
);

// Form Modal Component
interface PromotionFormModalProps {
  promotion: Promotion | null;
  onClose: () => void;
  onSaveSuccess: () => void;
}

const PromotionFormModal: React.FC<PromotionFormModalProps> = ({ promotion, onClose, onSaveSuccess }) => {
  const isEditMode = Boolean(promotion);
  const { control, handleSubmit, reset, formState: { errors } } = useForm<Promotion>();
  const { showToast } = useToast();

  // Close modal with ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const [stores, setStores] = useState<StoreItem[]>([]);

  useEffect(() => {
    getStores().then(setStores);
    if (promotion) {
      const normalizedPromotion = { ...promotion };
      if (normalizedPromotion.discountType === 'Phần trăm') {
        normalizedPromotion.discountType = 'Percent';
      }
      reset({
        ...normalizedPromotion,
        startDate: promotion.startDate ? promotion.startDate.slice(0, 16) : null,
        endDate: promotion.endDate ? promotion.endDate.slice(0, 16) : null,
      });
    } else {
      reset({ isActive: true }); // Default to active for new promotions
    }
  }, [promotion, reset]);

  const onSubmit = async (data: Promotion) => {
    const payload = {
      ...data,
      storeId: Number(data.storeId),
      discountValue: Number(data.discountValue) || 0,
      minimumOrderAmount: Number(data.minimumOrderAmount) || 0,
      maximumDiscount: data.maximumDiscount ? Number(data.maximumDiscount) : null,
      maxUsageCount: Number(data.maxUsageCount) || 0,
      startDate: data.startDate ? new Date(data.startDate).toISOString().slice(0, 19) : null,
      endDate: data.endDate ? new Date(data.endDate).toISOString().slice(0, 19) : null,
    };

    try {
      if (isEditMode) {
        await updatePromotion(promotion!.promotionId, { ...payload, promotionId: promotion!.promotionId });
        showToast({ type: 'success', message: 'Cập nhật thành công!' });
      } else {
        await addPromotion(payload);
        showToast({ type: 'success', message: 'Tạo mới thành công!' });
      }
      onSaveSuccess();
    } catch (error) {
      showToast({ type: 'error', message: 'Đã có lỗi xảy ra.' });
    }
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-[92%] max-w-3xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-br from-white to-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-red-600 to-rose-500 text-white flex items-center justify-center shadow">
              {isEditMode ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-base font-semibold leading-6">{isEditMode ? 'Cập nhật khuyến mãi' : 'Thêm khuyến mãi'}</h3>
              <p className="text-xs text-gray-500">{isEditMode ? 'Sửa thông tin chương trình khuyến mãi' : 'Tạo chương trình khuyến mãi mới'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            title="Đóng"
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                <InputField name="promotionName" label="Tên khuyến mãi" control={control} rules={{ required: 'Tên là bắt buộc' }} errors={errors} />
              </div>
              <InputField name="promotionCode" label="Mã khuyến mãi" control={control} rules={{ required: 'Mã là bắt buộc' }} errors={errors} />

              <SelectField name="storeId" label="Cửa hàng" control={control} rules={{ required: 'Cửa hàng là bắt buộc' }} errors={errors}>
                <option value="">Chọn cửa hàng</option>
                {stores.map(s => <option key={s.storeId} value={s.storeId}>{s.name}</option>)}
              </SelectField>
              <SelectField name="discountType" label="Loại giảm giá" control={control} errors={errors}>
                <option value="Percent">Phần trăm</option>
                <option value="FixedAmount">Số tiền cố định</option>
              </SelectField>
              <InputField name="discountValue" label="Giá trị giảm" type="number" control={control} rules={{ required: 'Giá trị là bắt buộc' }} errors={errors} />

              <InputField name="minimumOrderAmount" label="Đơn hàng tối thiểu" type="number" control={control} errors={errors} />
              <InputField name="maximumDiscount" label="Giảm tối đa" type="number" control={control} errors={errors} />
              <InputField name="maxUsageCount" label="Lượt sử dụng" type="number" control={control} errors={errors} />

              <InputField name="startDate" label="Ngày bắt đầu" type="datetime-local" control={control} rules={{ required: 'Ngày bắt đầu là bắt buộc' }} errors={errors} />
              <InputField name="endDate" label="Ngày kết thúc" type="datetime-local" control={control} rules={{ required: 'Ngày kết thúc là bắt buộc' }} errors={errors} />

              <div className="lg:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                <Controller name="description" control={control} render={({ field }) => <textarea {...field} value={field.value ?? ''} rows={3} className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm" />} />
              </div>

              <div className="lg:col-span-3 flex items-center">
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700 mr-3">Kích hoạt</label>
                <Controller
                  name="isActive"
                  control={control}
                  render={({ field }) => (
                    <ToggleSwitch
                      checked={!!field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:bg-gray-100">
              Đóng
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-red-600 to-rose-500 hover:opacity-95 shadow disabled:opacity-50">
              {isEditMode ? 'Cập nhật' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

