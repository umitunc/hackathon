import type { Tenant } from '@domain/models/tenant';

export function normalizeOrigin(origin: string): string {
  return origin.trim().toLowerCase().replace(/\/+$/, '');
}

export function isOriginAllowedForTenant(tenant: Tenant, origin: string): boolean {
  if (tenant.status === 'archived') {
    return false;
  }

  const normalizedCandidate = normalizeOrigin(origin);
  if (!normalizedCandidate) {
    return false;
  }

  return tenant.allowedOrigins.some((allowed) => {
    const normalizedAllowed = normalizeOrigin(allowed);
    if (!normalizedAllowed) {
      return false;
    }
    if (normalizedAllowed.endsWith(':*')) {
      const prefix = normalizedAllowed.slice(0, -1);
      return normalizedCandidate.startsWith(prefix);
    }
    return normalizedAllowed === normalizedCandidate;
  });
}

export function resolveInitialTenant(
  tenants: readonly Tenant[],
  preferredSlug?: string | null,
  currentOrigin?: string | null,
): Tenant {
  if (tenants.length === 0) {
    throw new Error('Cannot resolve initial tenant from an empty tenant catalog.');
  }

  const normalizedSlug = preferredSlug?.trim().toLowerCase();
  if (normalizedSlug) {
    const bySlug = tenants.find(
      (tenant) => tenant.slug.toLowerCase() === normalizedSlug && tenant.status !== 'archived',
    );
    if (bySlug) {
      return bySlug;
    }
  }

  if (currentOrigin && currentOrigin.trim().length > 0) {
    const byOrigin = tenants.find((tenant) => isOriginAllowedForTenant(tenant, currentOrigin));
    if (byOrigin) {
      return byOrigin;
    }
  }

  return tenants.find((tenant) => tenant.status === 'active') ?? tenants[0];
}
