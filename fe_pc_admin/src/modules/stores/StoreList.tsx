import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, X } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { DataTable, Column } from '../../components/common/DataTable';
import { Pagination } from '../../components/common/Pagination';
import { StoreItem, getStores, addStore, updateStore, deleteStore, StorePayload } from '../../services/storesService';
import { useToast } from '../../components/common/ToastProvider';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { ToggleSwitch } from '../../components/common/ToggleSwitch';

// Main List Component
export const StoreList: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [allStores, setAllStores] = useState<StoreItem[]>([]);
  const [paginatedStores, setPaginatedStores] = useState<StoreItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const [confirmDelete, setConfirmDelete] = useState({ open: false, store: null as StoreItem | null });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<StoreItem | null>(null);

  const itemsPerPage = 10;

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getStores();
      setAllStores(data);
      setTotalItems(data.length);
    } catch (err) {
      showToast({ type: 'error', message: 'Lỗi khi tải danh sách kho hàng.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const offset = (currentPage - 1) * itemsPerPage;
    const pagedData = allStores.slice(offset, offset + itemsPerPage);
    setPaginatedStores(pagedData);
  }, [currentPage, allStores]);

  const handleOpenModal = (store: StoreItem | null) => {
    setEditingStore(store);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStore(null);
  };

  const handleSaveSuccess = () => {
    handleCloseModal();
    fetchData();
  };

  const handleDelete = async () => {
    if (!confirmDelete.store) return;
    try {
      await deleteStore(confirmDelete.store.storeId);
      showToast({ type: 'success', message: 'Xóa kho hàng thành công!' });
      fetchData();
    } catch (error) {
      showToast({ type: 'error', message: 'Xóa thất bại.' });
    } finally {
      setConfirmDelete({ open: false, store: null });
    }
  };

  const storeColumns: Column<StoreItem>[] = [
    { key: 'storeId', label: 'ID' },
    { key: 'name', label: 'Tên kho hàng' },
    { key: 'storeCode', label: 'Mã kho' },
    {
      key: 'logo',
      label: 'Logo',
      render: (_, r) => r.logo ? <img src={r.logo} alt="logo" className="w-8 h-8 object-contain" /> : '—',
    },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleOpenModal(record)} className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"><Edit3 className="w-4 h-4" /></button>
          <button onClick={() => setConfirmDelete({ open: true, store: record })} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Quản lý kho hàng</h1>
          <p className="text-sm text-gray-500 mt-1">Xem, thêm, sửa và quản lý các kho hàng.</p>
        </div>
        <button onClick={() => handleOpenModal(null)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
          <Plus className="w-4 h-4" /> Tạo kho hàng
        </button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <DataTable columns={storeColumns} data={paginatedStores} loading={loading} />
        <Pagination currentPage={currentPage} totalPages={Math.ceil(totalItems / itemsPerPage)} onPageChange={setCurrentPage} totalItems={totalItems} itemsPerPage={itemsPerPage} />
      </div>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Xác nhận xóa"
        message={`Bạn có chắc muốn xóa kho hàng "${confirmDelete.store?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete({ open: false, store: null })}
        variant="danger"
      />

      {isModalOpen && (
        <StoreFormModal
          store={editingStore}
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

// Form Modal Component
interface StoreFormModalProps {
  store: StoreItem | null;
  onClose: () => void;
  onSaveSuccess: () => void;
}

const StoreFormModal: React.FC<StoreFormModalProps> = ({ store, onClose, onSaveSuccess }) => {
  const isEditMode = Boolean(store);
  const { control, handleSubmit, reset, formState: { errors } } = useForm<StorePayload>();
  const { showToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (store) {
      reset(store);
    } else {
      reset({ isActive: true });
    }
  }, [store, reset]);

  const onSubmit = async (data: StorePayload) => {
    try {
      if (isEditMode) {
        await updateStore(store!.storeId, data);
        showToast({ type: 'success', message: 'Cập nhật kho hàng thành công!' });
      } else {
        await addStore(data);
        showToast({ type: 'success', message: 'Tạo mới kho hàng thành công!' });
      }
      onSaveSuccess();
    } catch (error) {
      showToast({ type: 'error', message: 'Đã có lỗi xảy ra.' });
    }
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-[92%] max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-br from-white to-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-red-600 to-rose-500 text-white flex items-center justify-center shadow">
              {isEditMode ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-base font-semibold leading-6">{isEditMode ? 'Cập nhật kho hàng' : 'Thêm kho hàng'}</h3>
              <p className="text-xs text-gray-500">{isEditMode ? 'Sửa thông tin chi tiết kho hàng' : 'Tạo một kho hàng mới'}</p>
            </div>
          </div>
          <button onClick={onClose} title="Đóng" className="w-8 h-8 inline-flex items-center justify-center rounded-full text-gray-500 bg-white ring-1 ring-gray-200 shadow-sm hover:text-rose-600 hover:bg-rose-50 hover:ring-rose-200 transition-all duration-200 hover:scale-105 active:scale-95">
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField name="storeName" label="Tên kho hàng" control={control} rules={{ required: 'Tên là bắt buộc' }} errors={errors} />
              <InputField name="storeCode" label="Mã kho" control={control} rules={{ required: 'Mã là bắt buộc' }} errors={errors} />
              <div className="md:col-span-2">
                <InputField name="address" label="Địa chỉ" control={control} errors={errors} />
              </div>
              <InputField name="phone" label="Điện thoại" control={control} errors={errors} />
              <InputField name="email" label="Email" control={control} errors={errors} />
              <div className="md:col-span-2">
                <InputField name="website" label="Website" control={control} errors={errors} />
              </div>
              <div className="md:col-span-2">
                <InputField name="logo" label="Logo URL" control={control} errors={errors} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                <Controller name="description" control={control} render={({ field }) => <textarea {...field} value={field.value ?? ''} rows={3} className="w-full border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 rounded-xl px-3 py-2 text-sm" />} />
              </div>
              <div className="md:col-span-2 flex items-center">
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700 mr-3">Kích hoạt</label>
                <Controller
                  name="isActive"
                  control={control}
                  render={({ field }) => <ToggleSwitch checked={!!field.value} onChange={field.onChange} />}
                />
              </div>
            </div>
          </div>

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
