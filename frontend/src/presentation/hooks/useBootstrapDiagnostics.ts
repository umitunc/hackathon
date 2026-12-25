import { useCallback, useEffect, useState } from 'react';
import type { ApiHealthPayload } from '@domain/models/api';
import { USER_ROLES, type AuthSession, type UserRole } from '@domain/models/auth';
import { useContainer } from '@presentation/providers/ContainerProvider';

export interface BootstrapDiagnosticsState {
  readonly session: AuthSession | null;
  readonly apiHealth: ApiHealthPayload | null;
  readonly nextRole: UserRole;
  readonly cycleRole: () => Promise<void>;
}

export function useBootstrapDiagnostics(tenantId: string, tenantSlug: string): BootstrapDiagnosticsState {
  const container = useContainer();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [apiHealth, setApiHealth] = useState<ApiHealthPayload | null>(null);

  useEffect(() => {
    let active = true;

    void container.getAuthSession.execute().then((resolved) => {
      if (active) {
        setSession(resolved);
      }
    });

    void container.ports.api
      .get<ApiHealthPayload>('/api/v1/health', { tenantSlug })
      .then((response) => {
        if (active && response.ok) {
          setApiHealth(response.data);
        }
      });

    return () => {
      active = false;
    };
  }, [container, tenantSlug]);

  const currentRole: UserRole = session?.user.role ?? 'admin';
  const nextRole: UserRole =
    USER_ROLES[(USER_ROLES.indexOf(currentRole) + 1) % USER_ROLES.length];

  const cycleRole = useCallback(async () => {
    const updated = await container.getAuthSession.switchRole(nextRole, tenantId);
    setSession(updated);
  }, [container, nextRole, tenantId]);

  return { session, apiHealth, nextRole, cycleRole };
}
