import type { Tenant } from '@domain/models/tenant';
import type { TenantPort } from '@domain/ports/TenantPort';
import { resolveInitialTenant } from '@domain/rules/tenantRules';

export class ResolveActiveTenantUseCase {
  constructor(private readonly tenantPort: TenantPort) {}

  execute(currentOrigin?: string | null): Tenant {
    const tenants = this.tenantPort.listTenants();
    const storedSlug = this.tenantPort.getActiveTenantSlug();
    const resolved = resolveInitialTenant(tenants, storedSlug, currentOrigin);

    if (storedSlug !== resolved.slug) {
      this.tenantPort.saveActiveTenantSlug(resolved.slug);
    }

    return resolved;
  }

  listAvailable(): readonly Tenant[] {
    return this.tenantPort.listTenants().filter((tenant) => tenant.status !== 'archived');
  }
}
