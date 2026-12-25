import type { ApiRequestOptions, ApiResponse } from '@domain/models/api';

export interface ApiPort {
  get<T>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>>;
  post<T, B = unknown>(
    path: string,
    body?: B,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>>;
  put<T, B = unknown>(
    path: string,
    body?: B,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>>;
  patch<T, B = unknown>(
    path: string,
    body?: B,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>>;
  delete<T>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>>;
}
