import type { StatusVariant } from '@domain/models/theme';
import type { TranslationKey } from '@infrastructure/i18n/translate';
import { StatusBadge } from '@presentation/components/shared/StatusBadge';
import { useLocale } from '@presentation/providers/LocaleProvider';

interface ModuleDescriptor {
  readonly id: string;
  readonly pathLabel: string;
  readonly titleKey: TranslationKey;
  readonly descKey: TranslationKey;
  readonly status: StatusVariant;
}

const FEATURE_MODULES: readonly ModuleDescriptor[] = [
  {
    id: 'events',
    pathLabel: 'features/admin · features/landing',
    titleKey: 'overview.mod.events.title',
    descKey: 'overview.mod.events.desc',
    status: 'pending',
  },
  {
    id: 'mentors',
    pathLabel: 'features/applications',
    titleKey: 'overview.mod.mentors.title',
    descKey: 'overview.mod.mentors.desc',
    status: 'waitlisted',
  },
  {
    id: 'reverb',
    pathLabel: 'features/session-monitor',
    titleKey: 'overview.mod.reverb.title',
    descKey: 'overview.mod.reverb.desc',
    status: 'active',
  },
  {
    id: 'cutoff',
    pathLabel: 'features/github-tracker',
    titleKey: 'overview.mod.cutoff.title',
    descKey: 'overview.mod.cutoff.desc',
    status: 'locked',
  },
  {
    id: 'jury',
    pathLabel: 'features/jury',
    titleKey: 'overview.mod.jury.title',
    descKey: 'overview.mod.jury.desc',
    status: 'pending',
  },
  {
    id: 'transparency',
    pathLabel: 'features/transparency',
    titleKey: 'overview.mod.transparency.title',
    descKey: 'overview.mod.transparency.desc',
    status: 'active',
  },
];

export function SprintModulesGrid() {
  const { t } = useLocale();

  return (
    <section className="hk-panel" aria-labelledby="hk-modules-heading">
      <h3 id="hk-modules-heading" className="hk-panel-title">
        {t('overview.modulesHeading')}
      </h3>
      <div className="hk-modules-grid">
        {FEATURE_MODULES.map((mod) => (
          <article key={mod.id} className="hk-module-card" data-testid={`module-card-${mod.id}`}>
            <div className="hk-chip-row">
              <span className="hk-origin-chip">{mod.pathLabel}</span>
              <StatusBadge variant={mod.status} />
            </div>
            <h4>{t(mod.titleKey)}</h4>
            <p>{t(mod.descKey)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
