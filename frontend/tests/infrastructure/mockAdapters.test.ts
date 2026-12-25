import { beforeEach, describe, expect, it } from 'vitest';
import type { ApiHealthPayload } from '@domain/models/api';
import { MockApiAdapter } from '@infrastructure/mocks/MockApiAdapter';
import { MockAuthAdapter } from '@infrastructure/mocks/MockAuthAdapter';
import { MockTenantAdapter } from '@infrastructure/mocks/MockTenantAdapter';

describe('Infrastructure Mock Adapters', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('MockTenantAdapter persists active tenant slug in browser storage', () => {
    const adapter = new MockTenantAdapter();
    expect(adapter.listTenants().length).toBeGreaterThanOrEqual(3);
    expect(adapter.getTenantBySlug('truncgil-teknoloji')?.name).toBe('Trunçgil Teknoloji');
    expect(adapter.getTenantBySlug('non-existent')).toBeNull();

    adapter.saveActiveTenantSlug('gaziantep-teknopark');
    expect(adapter.getActiveTenantSlug()).toBe('gaziantep-teknopark');
  });

  it('MockAuthAdapter validates credentials and infers role deterministically', async () => {
    const auth = new MockAuthAdapter();
    await expect(auth.login({ email: '', password: '' })).rejects.toThrow(/required/i);

    const participant = await auth.login({
      email: 'student@university.edu.tr',
      password: 'valid',
    });
    expect(participant.user.role).toBe('participant');
  });

  it('MockApiAdapter supports health endpoint and HTTP verbs deterministically', async () => {
    const api = new MockApiAdapter();
    const health = await api.get<ApiHealthPayload>('/api/v1/health', {
      tenantSlug: 'anadolu-yazilim-akademisi',
    });
    expect(health.ok).toBe(true);
    expect(health.status).toBe(200);
    expect(health.data.tenantSlug).toBe('anadolu-yazilim-akademisi');
    expect(health.data.wsTransport).toBe('reverb-ready');

    const created = await api.post<{ method: string; body: { name: string } }>(
      '/api/v1/hackathons',
      { name: 'AI 2027' },
    );
    expect(created.status).toBe(201);
    expect(created.data.method).toBe('POST');
    expect(created.data.body.name).toBe('AI 2027');

    const updated = await api.put<{ method: string }>('/api/v1/hackathons/1', { mode: 'hybrid' });
    expect(updated.data.method).toBe('PUT');

    const patched = await api.patch<{ method: string }>('/api/v1/hackathons/1', { locked: true });
    expect(patched.data.method).toBe('PATCH');

    const removed = await api.delete<{ method: string }>('/api/v1/hackathons/1');
    expect(removed.data.method).toBe('DELETE');
  });
});
