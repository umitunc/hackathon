import { DEFAULT_THEME_MODE, type ThemeMode } from '@domain/models/theme';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

export class ToggleThemeUseCase {
  constructor(private readonly themeStorage: ThemeStoragePort) {}

  getCurrent(): ThemeMode {
    return this.themeStorage.getTheme() ?? DEFAULT_THEME_MODE;
  }

  setTheme(next: ThemeMode): ThemeMode {
    this.themeStorage.setTheme(next);
    return next;
  }

  toggle(current?: ThemeMode): ThemeMode {
    const base = current ?? this.getCurrent();
    const next: ThemeMode = base === 'dark' ? 'light' : 'dark';
    this.themeStorage.setTheme(next);
    return next;
  }
}
