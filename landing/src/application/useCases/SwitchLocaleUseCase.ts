import type { LocaleCode } from '@domain/entities/LandingContent';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

export class SwitchLocaleUseCase {
  constructor(private readonly storage: LocaleStoragePort) {}

  getCurrent(): LocaleCode {
    return this.storage.getLocale();
  }

  execute(next: LocaleCode): LocaleCode {
    this.storage.setLocale(next);
    return next;
  }
}
