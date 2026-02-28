/**
 * API Configuration
 * Centralized configuration for API endpoints
 */

export const API_CONFIG = {
  // Base URL for API - defaults to localhost:8080 for development
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',

  // API Endpoints
  ENDPOINTS: {
    ARTICLES: '/articles',
    ARTICLES_PAGING: '/articles/paging',
    ARTICLES_BY_STORE: '/articles/store',
    ARTICLES_SEARCH: '/articles/search',
    ARTICLES_TOTAL: '/articles/total',
  },

  // Default pagination
  DEFAULT_PAGE_NUMBER: 1,
  DEFAULT_PAGE_SIZE: 10,

  // Timeout settings (in milliseconds)
  TIMEOUT: 30000,
};

export default API_CONFIG;

