import { create } from 'zustand';
import { Product, ProductFilter, ProductSort } from '@/types/product';
import { productService } from '@/services/product.service';

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  filters: ProductFilter;
  sort: ProductSort;
  
  fetchProducts: (filters?: ProductFilter, sort?: ProductSort) => Promise<void>;
  setFilters: (filters: ProductFilter) => void;
  setSort: (sort: ProductSort) => void;
  clearError: () => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  loading: false,
  error: null,
  filters: {},
  sort: { field: 'newest', order: 'desc' },

  fetchProducts: async (filters, sort) => {
    set({ loading: true, error: null });
    try {
      const products = await productService.getAll(filters, sort);
      set({ products, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch products', loading: false });
    }
  },

  setFilters: (filters) => set({ filters }),
  setSort: (sort) => set({ sort }),
  clearError: () => set({ error: null }),
}));

