export type UserRole = 'admin' | 'mentor' | 'jury' | 'participant';

export const USER_ROLES: readonly UserRole[] = [
  'admin',
  'mentor',
  'jury',
  'participant',
] as const;

export interface AuthUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: UserRole;
  readonly tenantId: string;
}

export interface AuthSession {
  readonly user: AuthUser;
  readonly issuedAtIso: string;
  readonly expiresAtIso: string;
  readonly isAuthenticated: boolean;
}

export interface LoginCredentials {
  readonly email: string;
  readonly password: string;
  readonly tenantSlug?: string;
}
