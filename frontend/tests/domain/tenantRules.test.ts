import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  DEFAULT_THEME_MODE,
  STATUS_VARIANTS,
  SUPPORTED_LOCALES,
  SUPPORTED_THEMES,
  isLocale,
  isThemeMode,
} from '@domain/models/theme';
import { USER_ROLES } from '@domain/models/auth';
import type { Tenant } from '@domain/models/tenant';
import {
  isOriginAllowedForTenant,
  normalizeOrigin,
  resolveInitialTenant,
} from '@domain/rules/tenantRules';

const SAMPLE_TENANTS: readonly Tenant[] = [
  {
    id: 't-1',
    slug: 'truncgil',
    name: 'Trunçgil Teknoloji',
    taglineTr: 'Ulusal Hackathon',
    taglineEn: 'National Hackathon',
    primaryColor: '#0EA5E9',
    accentColor: '#F59E0B',
    allowedOrigins: ['https://hackathon.truncgil.com', 'http://localhost:*'],
    status: 'active',
    logoPath: '/brand/truncgil-hackathon.png',
  },
  {
    id: 't-2',
    slug: 'anadolu',
    name: 'Anadolu Akademi',
    taglineTr: 'Üniversite Maratonu',
    taglineEn: 'University Marathon',
    primaryColor: '#10B981',
    accentColor: '#38BDF8',
    allowedOrigins: ['https://akademi.hackathon.truncgil.com'],
    status: 'maintenance',
    logoPath: '/brand/truncgil-hackathon.png',
  },
  {
    id: 't-3',
    slug: 'legacy-org',
    name: 'Legacy Org',
    taglineTr: 'Arşiv',
    taglineEn: 'Archived',
    primaryColor: '#64748B',
    accentColor: '#94A3B8',
    allowedOrigins: ['https://legacy.hackathon.truncgil.com'],
    status: 'archived',
    logoPath: '/brand/truncgil-hackathon.png',
  },
];

describe('Domain Models & Guards', () => {
  it('validates ThemeMode, Locale, StatusVariant, and UserRole catalogs', () => {
    expect(DEFAULT_THEME_MODE).toBe('dark');
    expect(DEFAULT_LOCALE).toBe('tr');
    expect(SUPPORTED_THEMES).toEqual(['dark', 'light']);
    expect(SUPPORTED_LOCALES).toEqual(['tr', 'en']);
    expect(STATUS_VARIANTS).toHaveLength(6);
    expect(USER_ROLES).toEqual(['admin', 'mentor', 'jury', 'participant']);

    expect(isThemeMode('dark')).toBe(true);
    expect(isThemeMode('light')).toBe(true);
    expect(isThemeMode('sepia')).toBe(false);

    expect(isLocale('tr')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('de')).toBe(false);
  });
});

describe('Domain Tenant Rules', () => {
  it('normalizes trailing slashes, casing, and whitespace in origins', () => {
    expect(normalizeOrigin('  HTTPS://Hackathon.Truncgil.com/// ')).toBe(
      'https://hackathon.truncgil.com',
    );
  });

  it('checks exact and wildcard port origins while rejecting archived tenants', () => {
    expect(
      isOriginAllowedForTenant(SAMPLE_TENANTS[0], 'https://hackathon.truncgil.com/'),
    ).toBe(true);
    expect(isOriginAllowedForTenant(SAMPLE_TENANTS[0], 'http://localhost:5173')).toBe(true);
    expect(isOriginAllowedForTenant(SAMPLE_TENANTS[0], 'https://evil.example.com')).toBe(false);
    expect(isOriginAllowedForTenant(SAMPLE_TENANTS[0], '   ')).toBe(false);
    expect(
      isOriginAllowedForTenant(SAMPLE_TENANTS[2], 'https://legacy.hackathon.truncgil.com'),
    ).toBe(false);
  });

  it('resolves initial tenant by preferred slug, then origin, then active fallback', () => {
    expect(resolveInitialTenant(SAMPLE_TENANTS, 'anadolu').slug).toBe('anadolu');
    expect(
      resolveInitialTenant(
        SAMPLE_TENANTS,
        'legacy-org',
        'https://akademi.hackathon.truncgil.com',
      ).slug,
    ).toBe('anadolu');
    expect(
      resolveInitialTenant(SAMPLE_TENANTS, 'unknown-slug', 'https://unlisted.example').slug,
    ).toBe('truncgil');
  });

  it('throws when tenant catalog is empty', () => {
    expect(() => resolveInitialTenant([])).toThrow(/empty tenant catalog/i);
  });
});
