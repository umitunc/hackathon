import { describe, expect, it } from 'vitest';
import { getCommandCenterCopy } from '@presentation/utils/commandCenterCopy';
import { getConstitutionStudioCopy } from '@presentation/utils/constitutionStudioCopy';
import { getCutoffMonitorCopy } from '@presentation/utils/cutoffMonitorCopy';
import { getTransparencyPortalCopy } from '@presentation/utils/transparencyPortalCopy';

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object') return [];
  const keys: string[] = [];

  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    keys.push(path);
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...collectKeys(value, path));
    }
  }

  return keys.sort();
}

describe('M1 TR/EN copy key parity', () => {
  it('keeps commandCenterCopy keys identical between TR and EN', () => {
    expect(collectKeys(getCommandCenterCopy('tr'))).toEqual(
      collectKeys(getCommandCenterCopy('en')),
    );
  });

  it('keeps cutoffMonitorCopy keys identical between TR and EN', () => {
    expect(collectKeys(getCutoffMonitorCopy('tr'))).toEqual(
      collectKeys(getCutoffMonitorCopy('en')),
    );
  });

  it('keeps constitutionStudioCopy keys identical between TR and EN', () => {
    expect(collectKeys(getConstitutionStudioCopy('tr'))).toEqual(
      collectKeys(getConstitutionStudioCopy('en')),
    );
  });

  it('keeps transparencyPortalCopy keys identical between TR and EN', () => {
    expect(collectKeys(getTransparencyPortalCopy('tr'))).toEqual(
      collectKeys(getTransparencyPortalCopy('en')),
    );
  });
});
