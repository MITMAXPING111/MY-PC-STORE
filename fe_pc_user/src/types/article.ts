export interface Article {
  id: number;
  title: string;
  slug?: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  category: string;
  author: string;
  createdDate: string;
  updatedDate: string;
  views?: number;
  isPublished?: boolean;
  storeId?: number;
}

export interface ArticlesResponse {
  success: boolean;
  message: string;
  statusCode: number;
  data: Article[] | Article;
}

export interface ArticlesPagingResponse {
  success: boolean;
  message: string;
  statusCode: number;
  data: {
    data: Article[];
    current: number;
    pageSize: number;
    total: number;
  };
}

