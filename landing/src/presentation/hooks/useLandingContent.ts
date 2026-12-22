import { useMemo } from 'react';
import type { LandingContent, LocaleCode } from '@domain/entities/LandingContent';
import { container } from '@infrastructure/di/container';

export function useLandingContent(locale: LocaleCode): LandingContent {
  return useMemo(() => container.getLandingContent.execute(locale), [locale]);
}
