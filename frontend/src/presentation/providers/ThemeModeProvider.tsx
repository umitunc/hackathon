import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useOptionalTheme } from 'truncgil-uxigl';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import type { ThemeMode } from '@domain/models/theme';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

export interface ThemeModeContextValue {
  readonly theme: ThemeMode;
  readonly toggleTheme: () => void;
  readonly setTheme: (mode: ThemeMode) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);
const defaultToggleThemeUseCase = new ToggleThemeUseCase(new BrowserThemeStorage());

export interface ThemeModeProviderProps {
  readonly children: ReactNode;
  readonly useCase?: ToggleThemeUseCase;
}

export function ThemeModeProvider({
  children,
  useCase = defaultToggleThemeUseCase,
}: ThemeModeProviderProps) {
  const uxiglTheme = useOptionalTheme();
  const uxiglRef = useRef(uxiglTheme);
  uxiglRef.current = uxiglTheme;

  const [theme, setThemeState] = useState<ThemeMode>(() => useCase.getCurrent());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (uxiglRef.current && uxiglRef.current.resolvedMode !== theme) {
      uxiglRef.current.setMode(theme);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => useCase.toggle(prev));
  }, [useCase]);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setThemeState(useCase.setTheme(next));
    },
    [useCase],
  );

  const value = useMemo<ThemeModeContextValue>(
    () => ({ theme, toggleTheme, setTheme }),
    [setTheme, theme, toggleTheme],
  );

  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>;
}

export function useThemeMode(): ThemeModeContextValue {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider.');
  }
  return context;
}
