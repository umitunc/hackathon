export type TenantStatus = 'active' | 'maintenance' | 'archived';

export interface Tenant {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly taglineTr: string;
  readonly taglineEn: string;
  readonly primaryColor: string;
  readonly accentColor: string;
  readonly allowedOrigins: readonly string[];
  readonly status: TenantStatus;
  readonly logoPath: string;
}
