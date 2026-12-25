import { Badge, type SemanticTone } from 'truncgil-uxigl';
import type { StatusVariant } from '@domain/models/theme';
import type { TranslationKey } from '@infrastructure/i18n/translate';
import { useLocale } from '@presentation/providers/LocaleProvider';

const STATUS_TONES: Readonly<Record<StatusVariant, SemanticTone>> = {
  active: 'success',
  pending: 'info',
  waitlisted: 'warning',
  locked: 'primary',
  invalid: 'danger',
  offline: 'neutral',
};

const STATUS_LABEL_KEYS: Readonly<Record<StatusVariant, TranslationKey>> = {
  active: 'status.active',
  pending: 'status.pending',
  waitlisted: 'status.waitlisted',
  locked: 'status.locked',
  invalid: 'status.invalid',
  offline: 'status.offline',
};

export interface StatusBadgeProps {
  readonly variant: StatusVariant;
  readonly label?: string;
  readonly size?: 'sm' | 'md';
}

export function StatusBadge({ variant, label, size = 'sm' }: StatusBadgeProps) {
  const { t } = useLocale();
  const resolvedLabel = label ?? t(STATUS_LABEL_KEYS[variant]);

  return (
    <span
      className={`hk-status-badge hk-status-badge--${variant}`}
      data-status-variant={variant}
    >
      <Badge
        variant="glass"
        size={size}
        pill
        pulse={variant === 'active'}
        tone={STATUS_TONES[variant]}
      >
        {resolvedLabel}
      </Badge>
    </span>
  );
}
