import type { Tenant } from '@domain/models/tenant';
import type { TenantPort } from '@domain/ports/TenantPort';

export class SwitchTenantUseCase {
  constructor(private readonly tenantPort: TenantPort) {}

  execute(targetSlug: string): Tenant {
    const normalized = targetSlug.trim().toLowerCase();
    if (!normalized) {
      throw new Error('Target tenant slug cannot be empty.');
    }

    const tenant = this.tenantPort.getTenantBySlug(normalized);
    if (!tenant || tenant.status === 'archived') {
      throw new Error(`Tenant is unavailable or archived: ${targetSlug}`);
    }

    this.tenantPort.saveActiveTenantSlug(tenant.slug);
    return tenant;
  }
}
