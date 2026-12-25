import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ResolveActiveTenantUseCase } from '@application/useCases/ResolveActiveTenantUseCase';
import type { SwitchTenantUseCase } from '@application/useCases/SwitchTenantUseCase';
import type { Tenant } from '@domain/models/tenant';
import { isOriginAllowedForTenant } from '@domain/rules/tenantRules';
import { useContainer } from '@presentation/providers/ContainerProvider';

export interface TenantContextValue {
  readonly activeTenant: Tenant;
  readonly tenants: readonly Tenant[];
  readonly isCurrentOriginAllowed: boolean;
  readonly currentOrigin: string;
  readonly switchTenant: (slug: string) => Tenant;
}

const TenantContext = createContext<TenantContextValue | null>(null);

function readCurrentOrigin(): string {
  if (typeof window === 'undefined' || !window.location?.origin) {
    return 'http://localhost:5173';
  }
  return window.location.origin;
}

export interface TenantProviderProps {
  readonly children: ReactNode;
  readonly resolveUseCase?: ResolveActiveTenantUseCase;
  readonly switchUseCase?: SwitchTenantUseCase;
  readonly originOverride?: string;
}

export function TenantProvider({
  children,
  resolveUseCase,
  switchUseCase,
  originOverride,
}: TenantProviderProps) {
  const appContainer = useContainer();
  const resolver = resolveUseCase ?? appContainer.resolveActiveTenant;
  const switcher = switchUseCase ?? appContainer.switchTenant;
  const currentOrigin = originOverride ?? readCurrentOrigin();

  const [activeTenant, setActiveTenant] = useState<Tenant>(() => resolver.execute(currentOrigin));
  const tenants = useMemo(() => resolver.listAvailable(), [resolver]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-tenant', activeTenant.slug);
    root.style.setProperty('--hk-tenant-primary', activeTenant.primaryColor);
    root.style.setProperty('--hk-tenant-accent', activeTenant.accentColor);
  }, [activeTenant]);

  const switchTenant = useCallback(
    (slug: string): Tenant => {
      const next = switcher.execute(slug);
      setActiveTenant(next);
      return next;
    },
    [switcher],
  );

  const isCurrentOriginAllowed = useMemo(
    () => isOriginAllowedForTenant(activeTenant, currentOrigin),
    [activeTenant, currentOrigin],
  );

  const value = useMemo<TenantContextValue>(
    () => ({
      activeTenant,
      tenants,
      isCurrentOriginAllowed,
      currentOrigin,
      switchTenant,
    }),
    [activeTenant, currentOrigin, isCurrentOriginAllowed, switchTenant, tenants],
  );

  return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
}

export function useTenant(): TenantContextValue {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within a TenantProvider.');
  }
  return context;
}
