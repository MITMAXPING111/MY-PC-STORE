// Represents the structure of a paginated API response
export interface PaginatedResponse<T> {
  data: T[];
  current: number;
  pageSize: number;
  total: number;
}

// Enum for sorting options, matching the backend's integer codes
export enum ProductSortEnum {
  Newest = 0,
  PriceAsc = 1,
  PriceDesc = 2,
  BestSeller = 3,
  MostViewed = 4,
}

// Represents the filter and pagination request sent to the backend
export interface ProductListPagingRequest {
  storeId?: number;
  categoryId?: number;
  includeChildren?: boolean;
  brandId?: number;
  keyword?: string;
  priceMin?: number;
  priceMax?: number;
  onlyInStock?: boolean;
  isActive?: boolean;
  sort?: ProductSortEnum;
  pageNumber?: number;
  pageSize?: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  description?: string;
  specs?: ProductSpecs;
  inStock: boolean;
  quantity?: number;
  badge?: 'NEW' | 'HOT' | 'SALE' | 'PRO';
  gift?: string;
  soldCount?: number;
}

export interface ProductSpecs {
  cpu?: string;
  gpu?: string;
  ram?: string;
  storage?: string;
  display?: string;
  [key: string]: string | undefined;
}

/* The interfaces below are kept for potential compatibility with mock data or other parts of the app but are superseded by ProductListPagingRequest for the new API endpoint. */

export interface ProductFilter {
  category?: string;
  priceMin?: number;
  priceMax?: number;
  rating?: number;
  inStock?: boolean;
  search?: string;
}

export interface ProductSort {
  field: 'price' | 'rating' | 'newest' | 'popular';
  order: 'asc' | 'desc';
}

