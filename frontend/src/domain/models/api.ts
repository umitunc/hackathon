export interface ApiRequestOptions {
  readonly headers?: Readonly<Record<string, string>>;
  readonly query?: Readonly<Record<string, string | number | boolean>>;
  readonly tenantSlug?: string;
  readonly timeoutMs?: number;
}

export interface ApiResponse<T> {
  readonly data: T;
  readonly status: number;
  readonly ok: boolean;
  readonly requestId: string;
  readonly timestampIso: string;
}

export interface ApiHealthPayload {
  readonly service: string;
  readonly status: 'healthy' | 'degraded';
  readonly tenantSlug: string;
  readonly wsTransport: 'reverb-ready';
  readonly cutoffGuard: 'strict-utc';
}
