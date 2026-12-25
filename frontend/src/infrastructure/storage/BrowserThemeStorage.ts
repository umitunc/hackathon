import { isThemeMode, type ThemeMode } from '@domain/models/theme';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

const THEME_STORAGE_KEY = 'hk.theme';

export class BrowserThemeStorage implements ThemeStoragePort {
  private fallbackTheme: ThemeMode | null = null;

  getTheme(): ThemeMode | null {
    if (typeof window === 'undefined') {
      return this.fallbackTheme;
    }
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      return isThemeMode(stored) ? stored : this.fallbackTheme;
    } catch {
      return this.fallbackTheme;
    }
  }

  setTheme(theme: ThemeMode): void {
    this.fallbackTheme = theme;
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or privacy-mode exceptions.
    }
  }
}
