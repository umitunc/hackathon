import type { AuthSession, AuthUser, LoginCredentials, UserRole } from '@domain/models/auth';
import type { AuthPort } from '@domain/ports/AuthPort';

const ROLE_PROFILES: Readonly<Record<UserRole, Omit<AuthUser, 'tenantId'>>> = {
  admin: {
    id: 'usr-admin-01',
    name: 'Elif Yılmaz',
    email: 'elif.yilmaz@hackathon.truncgil.com',
    role: 'admin',
  },
  mentor: {
    id: 'usr-mentor-01',
    name: 'Mert Kaya',
    email: 'mert.kaya@hackathon.truncgil.com',
    role: 'mentor',
  },
  jury: {
    id: 'usr-jury-01',
    name: 'Dr. Selin Demir',
    email: 'selin.demir@hackathon.truncgil.com',
    role: 'jury',
  },
  participant: {
    id: 'usr-part-01',
    name: 'Arda Kaan',
    email: 'arda.kaan@hackathon.truncgil.com',
    role: 'participant',
  },
};

const ISSUED_AT = '2027-04-10T09:00:00.000Z';
const EXPIRES_AT = '2027-04-12T21:00:00.000Z';

export class MockAuthAdapter implements AuthPort {
  private currentSession: AuthSession | null;

  constructor(initialRole: UserRole = 'admin', initialTenantId = 'tnt-truncgil-2027') {
    this.currentSession = this.buildSession(initialRole, initialTenantId);
  }

  async getSession(): Promise<AuthSession | null> {
    return this.currentSession;
  }

  async login(credentials: LoginCredentials): Promise<AuthSession> {
    const email = credentials.email.trim().toLowerCase();
    if (!email || !credentials.password.trim()) {
      throw new Error('Email and password are required.');
    }

    const matchedRole: UserRole = email.includes('mentor')
      ? 'mentor'
      : email.includes('jury')
        ? 'jury'
        : email.includes('admin')
          ? 'admin'
          : 'participant';

    const tenantId = credentials.tenantSlug
      ? `tnt-${credentials.tenantSlug}`
      : (this.currentSession?.user.tenantId ?? 'tnt-truncgil-2027');

    this.currentSession = {
      user: {
        id: `usr-${matchedRole}-login`,
        name: ROLE_PROFILES[matchedRole].name,
        email,
        role: matchedRole,
        tenantId,
      },
      issuedAtIso: ISSUED_AT,
      expiresAtIso: EXPIRES_AT,
      isAuthenticated: true,
    };

    return this.currentSession;
  }

  async logout(): Promise<void> {
    this.currentSession = null;
  }

  async switchMockRole(role: UserRole, tenantId?: string): Promise<AuthSession> {
    const nextTenantId = tenantId ?? this.currentSession?.user.tenantId ?? 'tnt-truncgil-2027';
    this.currentSession = this.buildSession(role, nextTenantId);
    return this.currentSession;
  }

  private buildSession(role: UserRole, tenantId: string): AuthSession {
    return {
      user: {
        ...ROLE_PROFILES[role],
        tenantId,
      },
      issuedAtIso: ISSUED_AT,
      expiresAtIso: EXPIRES_AT,
      isAuthenticated: true,
    };
  }
}
