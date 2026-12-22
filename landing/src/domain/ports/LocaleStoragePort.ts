import type { LocaleCode } from '@domain/entities/LandingContent';

export interface LocaleStoragePort {
  getLocale(): LocaleCode;
  setLocale(locale: LocaleCode): void;
}
