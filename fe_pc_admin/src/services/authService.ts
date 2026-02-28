const API_BASE_URL = '/api/v1';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  data?: {
    token: string;
    refreshToken?: string;
    user: {
      userId: number;
      email: string;
      username?: string;
      firstName?: string;
      lastName?: string;
      role?: string;
    };
  };
}

export interface User {
  userId: number;
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

/**
 * Login user with email and password
 */
export const login = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Email hoặc mật khẩu không đúng');
    }

    const data = await response.json();

    // Check if response has the expected structure
    if (data.success && data.data) {
      return data;
    }

    // If backend returns user data directly, wrap it
    if (data.user || data.token) {
      return {
        success: true,
        data: {
          token: data.token,
          refreshToken: data.refreshToken,
          user: data.user,
        },
      };
    }

    return data;
  } catch (error: any) {
    // If fetch fails (network error, CORS, etc.), throw error
    if (error.message.includes('fetch')) {
      throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.');
    }

    throw new Error(error.message || 'Đăng nhập thất bại');
  }
};

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
    }
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Always clear local storage
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }
};

/**
 * Get current user profile
 */
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;

    // First, try to get from localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }

    // If not in localStorage, fetch from API
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get user profile');
    }

    const data = await response.json();
    const user = data.data || data.user || data;

    // Store in localStorage for future use
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }

    return user;
  } catch (error) {
    console.error('Get current user error:', error);

    // Try to return cached user from localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }

    return null;
  }
};

/**
 * Refresh access token
 */
export const refreshToken = async (): Promise<string | null> => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return null;

    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      throw new Error('Failed to refresh token');
    }

    const data = await response.json();
    const newToken = data.data?.token || data.token;

    if (newToken) {
      localStorage.setItem('token', newToken);
    }

    return newToken;
  } catch (error) {
    console.error('Refresh token error:', error);
    return null;
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem('token');
  return !!token;
};

/**
 * Get stored auth token
 */
export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

/**
 * Store auth data
 */
export const storeAuthData = (token: string, user: User, refreshToken?: string): void => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  if (refreshToken) {
    localStorage.setItem('refreshToken', refreshToken);
  }
};

/**
 * Clear auth data
 */
export const clearAuthData = (): void => {
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
};

