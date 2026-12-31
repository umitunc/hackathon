import { describe, expect, it } from 'vitest';
import { GetAuthSessionUseCase } from '@application/useCases/GetAuthSessionUseCase';
import { ResolveActiveTenantUseCase } from '@application/useCases/ResolveActiveTenantUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { SwitchTenantUseCase } from '@application/useCases/SwitchTenantUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import type { Locale, ThemeMode } from '@domain/models/theme';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';
import { MockAuthAdapter } from '@infrastructure/mocks/MockAuthAdapter';
import { MockTenantAdapter } from '@infrastructure/mocks/MockTenantAdapter';
import { MOCK_TENANTS } from '@infrastructure/mocks/mockTenants';

class InMemoryThemeStorage implements ThemeStoragePort {
  constructor(private value: ThemeMode | null = null) {}
  getTheme(): ThemeMode | null {
    return this.value;
  }
  setTheme(theme: ThemeMode): void {
    this.value = theme;
  }
}

class InMemoryLocaleStorage implements LocaleStoragePort {
  constructor(private value: Locale | null = null) {}
  getLocale(): Locale | null {
    return this.value;
  }
  setLocale(locale: Locale): void {
    this.value = locale;
  }
}

describe('Application UseCases', () => {
  it('ResolveActiveTenantUseCase resolves, persists, and filters archived tenants', () => {
    const catalog = [
      ...MOCK_TENANTS,
      {
        ...MOCK_TENANTS[0],
        id: 'tnt-archived',
        slug: 'archived-org',
        status: 'archived' as const,
      },
    ];
    const adapter = new MockTenantAdapter(catalog, false);
    const useCase = new ResolveActiveTenantUseCase(adapter);

    const resolved = useCase.execute('https://gaziantepteknopark.com.tr');
    expect(resolved.slug).toBe('gaziantep-teknopark');
    expect(adapter.getActiveTenantSlug()).toBe('gaziantep-teknopark');
    expect(useCase.listAvailable().map((t) => t.slug)).not.toContain('archived-org');
  });

  it('SwitchTenantUseCase switches valid tenant and rejects empty or archived slugs', () => {
    const catalog = [
      ...MOCK_TENANTS,
      {
        ...MOCK_TENANTS[0],
        id: 'tnt-archived',
        slug: 'archived-org',
        status: 'archived' as const,
      },
    ];
    const adapter = new MockTenantAdapter(catalog, false);
    const useCase = new SwitchTenantUseCase(adapter);

    const switched = useCase.execute('  ANADOLU-YAZILIM-AKADEMISI ');
    expect(switched.slug).toBe('anadolu-yazilim-akademisi');
    expect(adapter.getActiveTenantSlug()).toBe('anadolu-yazilim-akademisi');

    expect(() => useCase.execute('   ')).toThrow(/cannot be empty/i);
    expect(() => useCase.execute('missing-org')).toThrow(/unavailable or archived/i);
    expect(() => useCase.execute('archived-org')).toThrow(/unavailable or archived/i);
  });

  it('ToggleThemeUseCase reads default, sets explicit mode, and toggles cleanly', () => {
    const storage = new InMemoryThemeStorage();
    const useCase = new ToggleThemeUseCase(storage);

    expect(useCase.getCurrent()).toBe('dark');
    expect(useCase.toggle()).toBe('light');
    expect(useCase.getCurrent()).toBe('light');
    expect(useCase.toggle('light')).toBe('dark');
    expect(useCase.setTheme('light')).toBe('light');
  });

  it('SwitchLocaleUseCase reads default tr, switches to en, and toggles back', () => {
    const storage = new InMemoryLocaleStorage();
    const useCase = new SwitchLocaleUseCase(storage);

    expect(useCase.getCurrent()).toBe('tr');
    expect(useCase.execute('en')).toBe('en');
    expect(useCase.getCurrent()).toBe('en');
    expect(useCase.toggle()).toBe('tr');
  });

  it('GetAuthSessionUseCase retrieves session, switches roles, logs in, and logs out', async () => {
    const authAdapter = new MockAuthAdapter('admin', 'tnt-truncgil-2027');
    const useCase = new GetAuthSessionUseCase(authAdapter);

    const initial = await useCase.execute();
    expect(initial?.user.role).toBe('admin');

    const mentorSession = await useCase.switchRole('mentor', 'tnt-anadolu-2027');
    expect(mentorSession.user.role).toBe('mentor');
    expect(mentorSession.user.tenantId).toBe('tnt-anadolu-2027');

    await useCase.logout();
    expect(await useCase.execute()).toBeNull();

    const jurySession = await useCase.login({
      email: 'jury.member@hackathon.truncgil.com',
      password: 'demo-password',
      tenantSlug: 'gaziantep-teknopark',
    });
    expect(jurySession.user.role).toBe('jury');
  });
});
