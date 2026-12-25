import type { ApiHealthPayload, ApiRequestOptions, ApiResponse } from '@domain/models/api';
import type { ApiPort } from '@domain/ports/ApiPort';

const DETERMINISTIC_TIMESTAMP = '2027-04-10T09:00:00.000Z';

export class MockApiAdapter implements ApiPort {
  private sequence = 0;

  async get<T>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    return this.respond<T>('GET', path, undefined, options);
  }

  async post<T, B = unknown>(
    path: string,
    body?: B,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>> {
    return this.respond<T>('POST', path, body, options);
  }

  async put<T, B = unknown>(
    path: string,
    body?: B,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>> {
    return this.respond<T>('PUT', path, body, options);
  }

  async patch<T, B = unknown>(
    path: string,
    body?: B,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>> {
    return this.respond<T>('PATCH', path, body, options);
  }

  async delete<T>(path: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    return this.respond<T>('DELETE', path, undefined, options);
  }

  private async respond<T>(
    method: string,
    path: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ): Promise<ApiResponse<T>> {
    this.sequence += 1;
    const requestId = `mock-req-${String(this.sequence).padStart(4, '0')}`;
    const tenantSlug = options?.tenantSlug ?? 'truncgil-teknoloji';

    if (path === '/api/v1/health') {
      const payload: ApiHealthPayload = {
        service: 'truncgil-hackathon-api-mock',
        status: 'healthy',
        tenantSlug,
        wsTransport: 'reverb-ready',
        cutoffGuard: 'strict-utc',
      };
      return {
        data: payload as unknown as T,
        status: 200,
        ok: true,
        requestId,
        timestampIso: DETERMINISTIC_TIMESTAMP,
      };
    }

    const echoPayload = {
      method,
      path,
      tenantSlug,
      query: options?.query ?? {},
      body: body ?? null,
    };

    return {
      data: echoPayload as unknown as T,
      status: method === 'POST' ? 201 : 200,
      ok: true,
      requestId,
      timestampIso: DETERMINISTIC_TIMESTAMP,
    };
  }
}
