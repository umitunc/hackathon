export type ThemeMode = 'dark' | 'light';
export type Locale = 'tr' | 'en';
export type StatusVariant =
  | 'active'
  | 'pending'
  | 'waitlisted'
  | 'locked'
  | 'invalid'
  | 'offline';

export const DEFAULT_THEME_MODE: ThemeMode = 'dark';
export const DEFAULT_LOCALE: Locale = 'tr';

export const SUPPORTED_THEMES: readonly ThemeMode[] = ['dark', 'light'] as const;
export const SUPPORTED_LOCALES: readonly Locale[] = ['tr', 'en'] as const;
export const STATUS_VARIANTS: readonly StatusVariant[] = [
  'active',
  'pending',
  'waitlisted',
  'locked',
  'invalid',
  'offline',
] as const;

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light';
}

export function isLocale(value: unknown): value is Locale {
  return value === 'tr' || value === 'en';
}
