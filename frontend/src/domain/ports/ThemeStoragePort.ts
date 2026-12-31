import type { ThemeMode } from '@domain/models/theme';

export interface ThemeStoragePort {
  getTheme(): ThemeMode | null;
  setTheme(theme: ThemeMode): void;
}
