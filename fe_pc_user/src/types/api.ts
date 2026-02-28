/**
 * Represents the standard API response wrapper from the backend.
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  data: T;
}

