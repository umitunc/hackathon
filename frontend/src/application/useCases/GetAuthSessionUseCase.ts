import type { AuthSession, LoginCredentials, UserRole } from '@domain/models/auth';
import type { AuthPort } from '@domain/ports/AuthPort';

export class GetAuthSessionUseCase {
  constructor(private readonly authPort: AuthPort) {}

  execute(): Promise<AuthSession | null> {
    return this.authPort.getSession();
  }

  login(credentials: LoginCredentials): Promise<AuthSession> {
    return this.authPort.login(credentials);
  }

  logout(): Promise<void> {
    return this.authPort.logout();
  }

  switchRole(role: UserRole, tenantId?: string): Promise<AuthSession> {
    return this.authPort.switchMockRole(role, tenantId);
  }
}
