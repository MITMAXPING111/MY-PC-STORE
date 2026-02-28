import api from './api';
import { Product, ProductListPagingRequest, PaginatedResponse, ProductFilter, ProductSort } from '@/types/product';
import { ApiResponse } from '@/types/api'; // Assuming a generic ApiResponse type exists or should be created

// Map API response to Product type
const mapApiProductToProduct = (apiProduct: any): Product => {
  // Determine image URL - use placeholder if no image
  let imageUrl = '/assets/images/pc-gaming-placeholder.svg';
  if (apiProduct.featuredImage) {
    // If it's already a full URL, use it as is
    if (apiProduct.featuredImage.startsWith('http')) {
      imageUrl = apiProduct.featuredImage;
    } else {
      // Otherwise, construct the path
      imageUrl = `/images/products/${apiProduct.featuredImage}`;
    }
  }

  return {
    id: String(apiProduct.productId),
    name: apiProduct.productName,
    category: apiProduct.categoryId ? String(apiProduct.categoryId) : 'Unknown',
    price: apiProduct.discountPrice || apiProduct.price,
    originalPrice: apiProduct.price,
    discount: apiProduct.discountPrice
      ? Math.round(((apiProduct.price - apiProduct.discountPrice) / apiProduct.price) * 100)
      : 0,
    image: imageUrl,
    rating: apiProduct.rating || 0,
    reviewCount: 0,
    inStock: apiProduct.quantity > 0,
    quantity: apiProduct.quantity,
    soldCount: apiProduct.salesCount || 0,
    description: apiProduct.description,
  };
};

export const productService = {
  listPaging: async (request: ProductListPagingRequest): Promise<PaginatedResponse<Product>> => {
    const response = await api.post<ApiResponse<PaginatedResponse<Product>>>('/products/list-paging', request);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to fetch products');
  },
  getAll: async (filters?: ProductFilter, sort?: ProductSort) => {
    const response = await api.get<Product[]>('/products', { params: { ...filters, ...sort } });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  search: async (query: string) => {
    const response = await api.get<Product[]>('/products/search', { params: { q: query } });
    return response.data;
  },

  getByCategory: async (categoryId: string) => {
    const response = await api.get<Product[]>(`/products/category/${categoryId}`);
    return response.data;
  },

  getByCategoryPaging: async (categoryId: string, pageNumber: number = 1, pageSize: number = 12) => {
    const request: ProductListPagingRequest = {
      categoryId: Number(categoryId),
      pageNumber,
      pageSize
    };
    return await productService.listPaging(request);
  },

  getFlashSale: async (topN: number = 5) => {
    const response = await api.get<ApiResponse<any[]>>('/products/flash-sale', {
      params: { topN }
    });
    if (response.data.success && response.data.data) {
      return response.data.data.map(mapApiProductToProduct);
    }
    throw new Error(response.data.message || 'Failed to fetch flash sale products');
  },

  getFeatured: async () => {
    const response = await api.get<Product[]>('/products/featured');
    return response.data;
  },

  getTopSelling: async (topN: number = 5, categoryId?: number) => {
    const response = await api.get<ApiResponse<any[]>>('/products/top-selling', {
      params: { topN, categoryId }
    });
    if (response.data.success && response.data.data) {
      return response.data.data.map(mapApiProductToProduct);
    }
    throw new Error(response.data.message || 'Failed to fetch top selling products');
  },

  create: async (product: Omit<Product, 'id'>) => {
    const response = await api.post<Product>('/products', product);
    return response.data;
  },

  update: async (id: string, product: Partial<Product>) => {
    const response = await api.put<Product>(`/products/${id}`, product);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/products/${id}`);
  },
};

