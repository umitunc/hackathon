import type { Locale } from '@domain/models/theme';

export interface LocaleStoragePort {
  getLocale(): Locale | null;
  setLocale(locale: Locale): void;
}
