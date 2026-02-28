export interface Category {
  id: number;
  name: string;
  slug?: string;
  icon?: string;
  color?: string;
  description?: string;
  productCount?: number;
  image?: string;
}

export interface CategoriesResponse {
  success: boolean;
  message: string;
  statusCode: number;
  data: Category[];
}

