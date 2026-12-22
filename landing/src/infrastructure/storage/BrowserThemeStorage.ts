import type { ThemeMode } from '@domain/entities/LandingContent';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

const STORAGE_KEY = 'truncgil-hackathon-landing-theme';

export class BrowserThemeStorage implements ThemeStoragePort {
  getTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  }

  setTheme(theme: ThemeMode): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }
}
