import { useLocale } from '@presentation/providers/LocaleProvider';
import { useThemeMode } from '@presentation/providers/ThemeModeProvider';

export interface BrandLogoProps {
  readonly showWordmark?: boolean;
  readonly showSubtitle?: boolean;
  readonly emblemSrc?: string;
}

export function BrandLogo({
  showWordmark = true,
  showSubtitle = false,
  emblemSrc = '/brand/truncgil-hackathon.png',
}: BrandLogoProps) {
  const { theme } = useThemeMode();
  const { t } = useLocale();

  return (
    <div className="hk-brand" data-theme-logo={theme}>
      <img
        src={emblemSrc}
        alt={t('brand.title')}
        className="hk-brand-emblem"
        width={38}
        height={39}
        decoding="async"
      />
      {showWordmark && (
        <div className="hk-brand-copy">
          <img
            src="/brand/truncgil-hackathon-fonttype.png"
            alt={t('brand.title')}
            className="hk-brand-wordmark"
            width={148}
            height={26}
            decoding="async"
          />
          {showSubtitle && <span className="hk-brand-subtitle">{t('brand.subtitle')}</span>}
        </div>
      )}
    </div>
  );
}
