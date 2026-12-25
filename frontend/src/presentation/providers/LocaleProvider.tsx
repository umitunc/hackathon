import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import type { Locale } from '@domain/models/theme';
import {
  translate,
  type TranslationKey,
  type TranslationParams,
} from '@infrastructure/i18n/translate';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';

export interface LocaleContextValue {
  readonly locale: Locale;
  readonly switchLocale: (next: Locale) => void;
  readonly toggleLocale: () => void;
  readonly t: (key: TranslationKey, params?: TranslationParams) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const defaultSwitchLocaleUseCase = new SwitchLocaleUseCase(new BrowserLocaleStorage());

export interface LocaleProviderProps {
  readonly children: ReactNode;
  readonly useCase?: SwitchLocaleUseCase;
}

export function LocaleProvider({
  children,
  useCase = defaultSwitchLocaleUseCase,
}: LocaleProviderProps) {
  const [locale, setLocale] = useState<Locale>(() => useCase.getCurrent());

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const switchLocale = useCallback(
    (next: Locale) => {
      setLocale(useCase.execute(next));
    },
    [useCase],
  );

  const toggleLocale = useCallback(() => {
    setLocale((prev) => useCase.toggle(prev));
  }, [useCase]);

  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) => translate(locale, key, params),
    [locale],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, switchLocale, toggleLocale, t }),
    [locale, switchLocale, t, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider.');
  }
  return context;
}
