import { getToken } from '../services/authService';

// Không cần API_BASE_URL ở đây vì chúng ta sẽ sử dụng URL tương đối
// const API_BASE_URL = '/api/v1';

/**
 * Tạo headers với Authorization token
 */
export const createAuthHeaders = (): Record<string, string> => {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

/**
 * Fetch wrapper với token tự động
 */
export const apiFetch = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const fetchOptions: RequestInit = {
    ...options,
    headers,
  };

  return fetch(url, fetchOptions);
};

/**
 * GET request với token
 */
export const apiGet = (url: string, options: RequestInit = {}): Promise<Response> => {
  return apiFetch(url, { ...options, method: 'GET' });
};

/**
 * POST request với token
 */
export const apiPost = (url: string, data?: any, options: RequestInit = {}): Promise<Response> => {
  return apiFetch(url, {
    ...options,
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
  });
};

/**
 * PUT request với token
 */
export const apiPut = (url: string, data?: any, options: RequestInit = {}): Promise<Response> => {
  return apiFetch(url, {
    ...options,
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });
};

/**
 * DELETE request với token
 */
export const apiDelete = (url: string, options: RequestInit = {}): Promise<Response> => {
  return apiFetch(url, { ...options, method: 'DELETE' });
};

/**
 * Xử lý response API và throw error khi cần
 */
export const handleApiResponse = async (response: Response): Promise<any> => {
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;

    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      }
    } catch (e) {
      // Ignore JSON parsing errors
    }

    throw new Error(errorMessage);
  }

  return response.json();
};
