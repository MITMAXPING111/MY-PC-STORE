import api from './api';
import { Article, ArticlesResponse, ArticlesPagingResponse } from '@/types/article';

export const articleService = {
  getAll: async (): Promise<Article[]> => {
    const response = await api.get<ArticlesResponse>('/articles');
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      // Map `articleId` from backend to `id` in frontend
      return response.data.data.map((item: any) => ({
        ...item,
        id: item.articleId,
      }));
    }
    throw new Error(response.data.message || 'Failed to fetch articles or data format is incorrect');
  },

  getAllPaging: async (pageNumber: number = 1, pageSize: number = 10) => {
    const response = await api.get<ArticlesPagingResponse>('/articles/paging', {
      params: { pageNumber, pageSize },
    });
    if (response.data.success && response.data.data && Array.isArray(response.data.data.data)) {
      const apiData = response.data.data;
      const mappedContent = apiData.data.map((item: any) => ({
        ...item,
        id: item.articleId,
      }));

      return {
        content: mappedContent,
        totalPages: Math.ceil(apiData.total / apiData.pageSize),
        currentPage: apiData.current,
        totalElements: apiData.total,
        pageSize: apiData.pageSize,
      };
    }
    throw new Error(response.data.message || 'Failed to fetch articles');
  },

  getById: async (id: number): Promise<Article> => {
    const response = await api.get<ArticlesResponse>(`/articles/${id}`);
    if (response.data && response.data.success) {
      // Backend trả về một đối tượng, không phải mảng, nên ta ép kiểu trực tiếp
      return response.data.data as Article;
    }
    throw new Error(response.data.message || 'Failed to fetch article');
  },

  getByStoreId: async (storeId: number, pageNumber: number = 1, pageSize: number = 10) => {
    const response = await api.get<ArticlesPagingResponse>(`/articles/store/${storeId}/paging`, {
      params: { pageNumber, pageSize },
    });
    if (response.data.success) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to fetch articles');
  },

  search: async (keyword: string) => {
    const response = await api.get<ArticlesResponse>('/articles/search', {
      params: { keyword },
    });
    if (response.data.success && Array.isArray(response.data.data)) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to search articles');
  },

  getTotal: async () => {
    const response = await api.get<ArticlesResponse>('/articles/total');
    if (response.data.success) {
      return response.data.data;
    }
    throw new Error(response.data.message || 'Failed to fetch total');
  },

  create: async (article: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>) => {
    const response = await api.post<ArticlesResponse>('/articles', article);
    if (response.data.success) {
      return response.data.data as Article;
    }
    throw new Error(response.data.message || 'Failed to create article');
  },

  update: async (id: number, article: Partial<Article>) => {
    const response = await api.put<ArticlesResponse>(`/articles/${id}`, article);
    if (response.data.success) {
      return response.data.data as Article;
    }
    throw new Error(response.data.message || 'Failed to update article');
  },

  delete: async (id: number) => {
    const response = await api.delete<ArticlesResponse>(`/articles/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete article');
    }
  },
};

