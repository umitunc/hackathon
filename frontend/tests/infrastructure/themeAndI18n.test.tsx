import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { LiquidGlassProvider, ThemeProvider } from 'truncgil-uxigl';
import { STATUS_VARIANTS } from '@domain/models/theme';
import { MESSAGES_EN } from '@infrastructure/i18n/messages.en';
import { MESSAGES_TR } from '@infrastructure/i18n/messages.tr';
import { translate } from '@infrastructure/i18n/translate';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';
import { HACKATHON_PALETTE, HACKATHON_PALETTE_ID } from '@infrastructure/theme/hackathonPalette';
import { BrandLogo } from '@presentation/components/shared/BrandLogo';
import { LocaleToggle } from '@presentation/components/shared/LocaleToggle';
import { StatusBadge } from '@presentation/components/shared/StatusBadge';
import { ThemeToggle } from '@presentation/components/shared/ThemeToggle';
import { LocaleProvider } from '@presentation/providers/LocaleProvider';
import { ThemeModeProvider } from '@presentation/providers/ThemeModeProvider';

describe('Theme Tokens, Browser Storage & TR/EN i18n', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.lang = 'tr';
  });

  it('maintains 1:1 translation key parity and interpolates parameters', () => {
    expect(Object.keys(MESSAGES_TR).sort()).toEqual(Object.keys(MESSAGES_EN).sort());
    expect(translate('tr', 'control.tenantSwitchedDesc', { tenant: 'Trunçgil' })).toContain(
      'Trunçgil',
    );
    expect(translate('en', 'control.tenantSwitchedDesc', { tenant: 'Trunçgil' })).toContain(
      'Trunçgil',
    );
  });

  it('persists theme and locale via BrowserThemeStorage and BrowserLocaleStorage', () => {
    const themeStorage = new BrowserThemeStorage();
    const localeStorage = new BrowserLocaleStorage();

    expect(themeStorage.getTheme()).toBeNull();
    themeStorage.setTheme('light');
    expect(themeStorage.getTheme()).toBe('light');

    expect(localeStorage.getLocale()).toBeNull();
    localeStorage.setLocale('en');
    expect(localeStorage.getLocale()).toBe('en');
  });

  it('toggles Dark/Light theme, TR/EN locale, BrandLogo, and all StatusBadge variants', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider
        defaultMode="dark"
        defaultPalette={HACKATHON_PALETTE_ID}
        extraPalettes={[HACKATHON_PALETTE]}
      >
        <LiquidGlassProvider active>
          <ThemeModeProvider>
            <LocaleProvider>
              <BrandLogo showSubtitle />
              <ThemeToggle />
              <LocaleToggle />
              <div>
                {STATUS_VARIANTS.map((variant) => (
                  <StatusBadge key={variant} variant={variant} />
                ))}
              </div>
            </LocaleProvider>
          </ThemeModeProvider>
        </LiquidGlassProvider>
      </ThemeProvider>,
    );

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.lang).toBe('tr');
    expect(screen.getByText('Yedek Liste (1:1 Kilit)')).toBeInTheDocument();

    await user.click(screen.getByTestId('theme-toggle'));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(screen.getByTestId('locale-toggle'));
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Waitlisted (1:1 Lock)')).toBeInTheDocument();
  });
});
