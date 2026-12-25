import { GetAuthSessionUseCase } from '@application/useCases/GetAuthSessionUseCase';
import { ResolveActiveTenantUseCase } from '@application/useCases/ResolveActiveTenantUseCase';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import { SwitchTenantUseCase } from '@application/useCases/SwitchTenantUseCase';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import type { ApiPort } from '@domain/ports/ApiPort';
import type { AuthPort } from '@domain/ports/AuthPort';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';
import type { TenantPort } from '@domain/ports/TenantPort';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';
import { MockApiAdapter } from '@infrastructure/mocks/MockApiAdapter';
import { MockAuthAdapter } from '@infrastructure/mocks/MockAuthAdapter';
import { MockTenantAdapter } from '@infrastructure/mocks/MockTenantAdapter';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

export interface AppContainerOverrides {
  readonly apiPort?: ApiPort;
  readonly authPort?: AuthPort;
  readonly tenantPort?: TenantPort;
  readonly themeStorage?: ThemeStoragePort;
  readonly localeStorage?: LocaleStoragePort;
}

export interface AppContainer {
  readonly ports: {
    readonly api: ApiPort;
    readonly auth: AuthPort;
    readonly tenant: TenantPort;
    readonly themeStorage: ThemeStoragePort;
    readonly localeStorage: LocaleStoragePort;
  };
  readonly resolveActiveTenant: ResolveActiveTenantUseCase;
  readonly switchTenant: SwitchTenantUseCase;
  readonly toggleTheme: ToggleThemeUseCase;
  readonly switchLocale: SwitchLocaleUseCase;
  readonly getAuthSession: GetAuthSessionUseCase;
}

export function createContainer(overrides: AppContainerOverrides = {}): AppContainer {
  const api = overrides.apiPort ?? new MockApiAdapter();
  const auth = overrides.authPort ?? new MockAuthAdapter();
  const tenant = overrides.tenantPort ?? new MockTenantAdapter();
  const themeStorage = overrides.themeStorage ?? new BrowserThemeStorage();
  const localeStorage = overrides.localeStorage ?? new BrowserLocaleStorage();

  return {
    ports: {
      api,
      auth,
      tenant,
      themeStorage,
      localeStorage,
    },
    resolveActiveTenant: new ResolveActiveTenantUseCase(tenant),
    switchTenant: new SwitchTenantUseCase(tenant),
    toggleTheme: new ToggleThemeUseCase(themeStorage),
    switchLocale: new SwitchLocaleUseCase(localeStorage),
    getAuthSession: new GetAuthSessionUseCase(auth),
  };
}

export const container: AppContainer = createContainer();
