import { DEFAULT_LOCALE, type Locale } from '@domain/models/theme';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

export class SwitchLocaleUseCase {
  constructor(private readonly localeStorage: LocaleStoragePort) {}

  getCurrent(): Locale {
    return this.localeStorage.getLocale() ?? DEFAULT_LOCALE;
  }

  execute(next: Locale): Locale {
    this.localeStorage.setLocale(next);
    return next;
  }

  toggle(current?: Locale): Locale {
    const base = current ?? this.getCurrent();
    const next: Locale = base === 'tr' ? 'en' : 'tr';
    return this.execute(next);
  }
}
