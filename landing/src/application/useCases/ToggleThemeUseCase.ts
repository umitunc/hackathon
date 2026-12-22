import type { ThemeMode } from '@domain/entities/LandingContent';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

export class ToggleThemeUseCase {
  constructor(private readonly storage: ThemeStoragePort) {}

  getCurrent(): ThemeMode {
    return this.storage.getTheme();
  }

  toggle(current: ThemeMode): ThemeMode {
    const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
    this.storage.setTheme(next);
    return next;
  }
}
