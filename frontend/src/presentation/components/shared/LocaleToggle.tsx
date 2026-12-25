import { Globe } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import { useLocale } from '@presentation/providers/LocaleProvider';

export function LocaleToggle() {
  const { locale, toggleLocale, t } = useLocale();
  const nextLocale = locale === 'tr' ? 'EN' : 'TR';
  const ariaLabel = t('control.localeSwitchAria', { next: nextLocale });

  return (
    <Button
      variant="glass"
      size="sm"
      pill
      leadingIcon={<Globe size={15} />}
      onClick={toggleLocale}
      aria-label={ariaLabel}
      title={ariaLabel}
      data-testid="locale-toggle"
    >
      {locale.toUpperCase()}
    </Button>
  );
}
