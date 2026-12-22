import type { LandingContent, LocaleCode } from '@domain/entities/LandingContent';
import type { LandingContentRepository } from '@domain/ports/LandingContentRepository';
import { EN_CONTENT } from '@infrastructure/repositories/content.en';
import { TR_CONTENT } from '@infrastructure/repositories/content.tr';

export class LocalizedLandingContentRepository implements LandingContentRepository {
  getContent(locale: LocaleCode): LandingContent {
    return locale === 'en' ? EN_CONTENT : TR_CONTENT;
  }
}
