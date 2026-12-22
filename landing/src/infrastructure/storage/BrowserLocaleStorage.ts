import type { LocaleCode } from '@domain/entities/LandingContent';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

const STORAGE_KEY = 'truncgil-hackathon-landing-locale';

function resolveInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'tr';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'tr') return param;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'tr') return saved;
  return 'tr';
}

export class BrowserLocaleStorage implements LocaleStoragePort {
  getLocale(): LocaleCode {
    return resolveInitialLocale();
  }

  setLocale(locale: LocaleCode): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale;
  }
}
