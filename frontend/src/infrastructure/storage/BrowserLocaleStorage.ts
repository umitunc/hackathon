import { isLocale, type Locale } from '@domain/models/theme';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

const LOCALE_STORAGE_KEY = 'hk.locale';

export class BrowserLocaleStorage implements LocaleStoragePort {
  private fallbackLocale: Locale | null = null;

  getLocale(): Locale | null {
    if (typeof window === 'undefined') {
      return this.fallbackLocale;
    }
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      return isLocale(stored) ? stored : this.fallbackLocale;
    } catch {
      return this.fallbackLocale;
    }
  }

  setLocale(locale: Locale): void {
    this.fallbackLocale = locale;
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage quota or privacy-mode exceptions.
    }
  }
}
