import type { AuthSession, LoginCredentials, UserRole } from '@domain/models/auth';

export interface AuthPort {
  getSession(): Promise<AuthSession | null>;
  login(credentials: LoginCredentials): Promise<AuthSession>;
  logout(): Promise<void>;
  switchMockRole(role: UserRole, tenantId?: string): Promise<AuthSession>;
}
