import type { Tenant } from '@domain/models/tenant';
import type { TenantPort } from '@domain/ports/TenantPort';
import { MOCK_TENANTS } from '@infrastructure/mocks/mockTenants';

const TENANT_STORAGE_KEY = 'hk.activeTenantSlug';

export class MockTenantAdapter implements TenantPort {
  private memorySlug: string | null = null;

  constructor(
    private readonly catalog: readonly Tenant[] = MOCK_TENANTS,
    private readonly useBrowserStorage = true,
  ) {}

  listTenants(): readonly Tenant[] {
    return this.catalog;
  }

  getTenantBySlug(slug: string): Tenant | null {
    const normalized = slug.trim().toLowerCase();
    return this.catalog.find((tenant) => tenant.slug.toLowerCase() === normalized) ?? null;
  }

  getActiveTenantSlug(): string | null {
    if (this.useBrowserStorage && typeof window !== 'undefined') {
      try {
        const stored = window.localStorage.getItem(TENANT_STORAGE_KEY);
        if (stored && stored.trim().length > 0) {
          return stored.trim();
        }
      } catch {
        return this.memorySlug;
      }
    }
    return this.memorySlug;
  }

  saveActiveTenantSlug(slug: string): void {
    this.memorySlug = slug;
    if (this.useBrowserStorage && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(TENANT_STORAGE_KEY, slug);
      } catch {
        // Fallback to in-memory state when storage is restricted.
      }
    }
  }
}
