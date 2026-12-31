import { Moon, Sun } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import { useLocale } from '@presentation/providers/LocaleProvider';
import { useThemeMode } from '@presentation/providers/ThemeModeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeMode();
  const { t } = useLocale();

  const ariaLabel = theme === 'dark' ? t('control.themeToLight') : t('control.themeToDark');
  const modeText = theme === 'dark' ? t('control.themeDarkShort') : t('control.themeLightShort');

  return (
    <Button
      variant="glass"
      size="sm"
      pill
      leadingIcon={theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      onClick={toggleTheme}
      aria-label={ariaLabel}
      title={ariaLabel}
      data-testid="theme-toggle"
    >
      {modeText}
    </Button>
  );
}
