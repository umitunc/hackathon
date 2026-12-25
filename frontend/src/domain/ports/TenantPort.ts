import type { Tenant } from '@domain/models/tenant';

export interface TenantPort {
  listTenants(): readonly Tenant[];
  getTenantBySlug(slug: string): Tenant | null;
  getActiveTenantSlug(): string | null;
  saveActiveTenantSlug(slug: string): void;
}
