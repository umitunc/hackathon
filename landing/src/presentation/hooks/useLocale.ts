import { useCallback, useEffect, useState } from 'react';
import type { LocaleCode, SeoMetadata } from '@domain/entities/LandingContent';
import { container } from '@infrastructure/di/container';

export function useLocale() {
  const [locale, setLocale] = useState<LocaleCode>(() => container.switchLocale.getCurrent());

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const switchLocale = useCallback((next: LocaleCode) => {
    setLocale(container.switchLocale.execute(next));
  }, []);

  return { locale, switchLocale };
}

export function useDocumentSeo(locale: LocaleCode, seo: SeoMetadata) {
  useEffect(() => {
    document.title = seo.title;
    document.documentElement.lang = locale;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', seo.description);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', seo.ogLocale);
  }, [locale, seo]);
}
