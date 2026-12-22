import { useCallback, useEffect, useRef, useState } from 'react';
import { useOptionalTheme } from 'truncgil-uxigl';
import type { ThemeMode } from '@domain/entities/LandingContent';
import { container } from '@infrastructure/di/container';

export function useTheme() {
  const uxiglTheme = useOptionalTheme();
  const uxiRef = useRef(uxiglTheme);
  uxiRef.current = uxiglTheme;

  const [theme, setTheme] = useState<ThemeMode>(() => container.toggleTheme.getCurrent());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (uxiRef.current && uxiRef.current.resolvedMode !== theme) {
      uxiRef.current.setMode(theme);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => container.toggleTheme.toggle(prev));
  }, []);

  return { theme, toggleTheme };
}
