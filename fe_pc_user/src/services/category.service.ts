import api from './api';
import { Category, CategoriesResponse } from '@/types/category';

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get<any>('/categories');
    if (response.data && response.data.success) {
      const rawList: any[] = response.data.data || [];
      // Chuẩn hóa key để FE luôn có { id, name, slug }
      return rawList.map((c: any) => ({
        id: c.id ?? c.categoryId ?? c.CategoryID ?? c.category_id,
        name: c.name ?? c.categoryName ?? c.CategoryName ?? '',
        slug: (c.slug ?? c.Slug ?? '').toString(),
        icon: c.icon ?? c.Icon,
        color: c.color ?? c.Color,
        description: c.description ?? c.Description,
        productCount: c.productCount ?? c.ProductCount,
        image: c.image ?? c.Image,
      }));
    }
    throw new Error(response.data?.message || 'Failed to fetch categories');
  },

  getById: async (id: number) => {
    const response = await api.get<{ data: any }>(`/categories/${id}`);
    const c: any = response.data.data;
    return {
      id: c.id ?? c.categoryId ?? c.CategoryID ?? c.category_id,
      name: c.name ?? c.categoryName ?? c.CategoryName ?? '',
      slug: (c.slug ?? c.Slug ?? '').toString(),
      icon: c.icon ?? c.Icon,
      color: c.color ?? c.Color,
      description: c.description ?? c.Description,
      productCount: c.productCount ?? c.ProductCount,
      image: c.image ?? c.Image,
    } as Category;
  },

  create: async (category: Omit<Category, 'id'>) => {
    const response = await api.post<Category>('/categories', category);
    return response.data;
  },

  update: async (id: number, category: Partial<Category>) => {
    const response = await api.put<Category>(`/categories/${id}`, category);
    return response.data;
  },

  delete: async (id: number) => {
    await api.delete(`/categories/${id}`);
  },
};

