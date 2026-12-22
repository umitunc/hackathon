import type { ThemeMode } from '@domain/entities/LandingContent';

export interface ThemeStoragePort {
  getTheme(): ThemeMode;
  setTheme(theme: ThemeMode): void;
}
