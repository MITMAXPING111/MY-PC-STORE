import api from './api';
import { Product, ProductListPagingRequest, PaginatedResponse } from '@/types/product';
import { ApiResponse } from '@/types/api';

export type BuildPartType =
  | 'CPU'
  | 'Mainboard'
  | 'VGA'
  | 'RAM'
  | 'SSD'
  | 'PSU'
  | 'Case'
  | 'Tản nhiệt';

export interface BuildPartOption {
  type: BuildPartType;
  options: Product[];
}

export const buildPCService = {
  // Lấy sản phẩm theo danh mục (cho mỗi loại linh kiện)
  getProductsByCategory: async (
    categoryId: number,
    pageNumber: number = 1,
    pageSize: number = 12
  ): Promise<PaginatedResponse<Product>> => {
    try {
      const request: ProductListPagingRequest = {
        categoryId,
        pageNumber,
        pageSize,
        onlyInStock: true,
        isActive: undefined, // Hiển thị cả sản phẩm active và inactive
      };

      const response = await api.post<ApiResponse<PaginatedResponse<any>>>(
        '/products/list-paging',
        request
      );

      if (response.data.success && response.data.data) {
        const responseData = response.data.data;
        const products = responseData.data || [];

        // Debug: Log first product to see actual structure
        if (products.length > 0) {
          console.log('🔍 First product from API:', products[0]);
        }

        // Map API response to Product interface
        const mappedProducts = products.map((item: any) => {
          // Resolve image URL similar to product.service.ts
          let img = '/assets/images/pc-gaming-placeholder.svg';
          const featured = item.featuredImage || item.FeaturedImage;
          const imageUrl = item.imageUrl || item.ImageUrl;
          const image = item.image || item.Image;
          const thumb = item.thumbnail || item.Thumbnail;

          if (typeof featured === 'string' && featured.length) {
            img = featured.startsWith('http') ? featured : `/images/products/${featured}`;
          } else if (typeof imageUrl === 'string' && imageUrl.length) {
            img = imageUrl;
          } else if (typeof image === 'string' && image.length) {
            img = image;
          } else if (typeof thumb === 'string' && thumb.length) {
            img = thumb;
          }

          const price = item.discountPrice || item.DiscountPrice || item.price || item.Price || 0;
          const originalPrice = item.price || item.Price || price;
          const discount = originalPrice && price && originalPrice > price
            ? Math.round(((originalPrice - price) / originalPrice) * 100)
            : 0;

          const mappedProduct = {
            id: String(item.id || item.productId || item.ProductID || ''),
            name: item.name || item.productName || item.ProductName || 'Unknown Product',
            category: String(item.category || item.categoryId || item.CategoryId || item.categoryName || item.CategoryName || ''),
            price: price,
            originalPrice: originalPrice,
            discount: item.discount || item.Discount || discount,
            image: img,
            images: item.images || item.Images || (img ? [img] : []),
            rating: item.rating || item.Rating || 0,
            reviewCount: item.reviewCount || item.ReviewCount || 0,
            description: item.description || item.Description,
            specs: item.specs || item.Specifications,
            inStock: item.inStock !== undefined ? item.inStock : (item.InStock !== undefined ? item.InStock : (item.quantity !== undefined ? item.quantity > 0 : true)),
            quantity: item.quantity || item.Quantity,
            badge: item.badge || item.Badge,
            gift: item.gift || item.Gift,
            soldCount: item.soldCount || item.SoldCount,
          };

          // Debug: Log mapped image
          console.log(`📸 Product "${mappedProduct.name}" image:`, mappedProduct.image);

          return mappedProduct;
        });

        return {
          data: mappedProducts,
          current: responseData.current || pageNumber,
          pageSize: responseData.pageSize || pageSize,
          total: responseData.total || 0,
        };
      }
      throw new Error(response.data.message || 'Failed to fetch products');
    } catch (error) {
      console.error('Error fetching products by category:', error);
      // Return a default empty paginated response on error
      return {
        data: [],
        current: pageNumber,
        pageSize: pageSize,
        total: 0,
      };
    }
  },

  // Lấy tất cả sản phẩm
  getAllProducts: async (): Promise<Product[]> => {
    try {
      const response = await api.get<ApiResponse<Product[]>>('/products');
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error('Error fetching all products:', error);
      return [];
    }
  },

  // Lấy sản phẩm theo ID
  getProductById: async (id: string): Promise<Product | null> => {
    try {
      const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      return null;
    } catch (error) {
      console.error('Error fetching product by id:', error);
      return null;
    }
  },

  // Lấy sản phẩm theo từ khóa tìm kiếm
  searchProducts: async (keyword: string): Promise<Product[]> => {
    try {
      const response = await api.get<ApiResponse<Product[]>>('/products/search', {
        params: { keyword },
      });
      if (response.data.success && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  },
};

