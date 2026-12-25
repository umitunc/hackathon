import type { Locale } from '@domain/models/theme';
import { MESSAGES_EN } from '@infrastructure/i18n/messages.en';
import {
  MESSAGES_TR,
  type TranslationDictionary,
  type TranslationKey,
} from '@infrastructure/i18n/messages.tr';

export type { TranslationKey, TranslationDictionary };
export type TranslationParams = Readonly<Record<string, string | number>>;

const DICTIONARIES: Readonly<Record<Locale, TranslationDictionary>> = {
  tr: MESSAGES_TR,
  en: MESSAGES_EN,
};

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: TranslationParams,
): string {
  const template = DICTIONARIES[locale][key];
  if (!params) {
    return template;
  }

  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (fullMatch, token: string) => {
    const replacement = params[token];
    return replacement !== undefined ? String(replacement) : fullMatch;
  });
}
