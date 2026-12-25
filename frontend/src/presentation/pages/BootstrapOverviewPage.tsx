import { RefreshCw, ShieldCheck } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { UserRole } from '@domain/models/auth';
import { STATUS_VARIANTS } from '@domain/models/theme';
import type { TranslationKey } from '@infrastructure/i18n/translate';
import { AppShell } from '@presentation/components/shared/AppShell';
import { SprintModulesGrid } from '@presentation/components/shared/SprintModulesGrid';
import { StatusBadge } from '@presentation/components/shared/StatusBadge';
import { useBootstrapDiagnostics } from '@presentation/hooks/useBootstrapDiagnostics';
import { useLocale } from '@presentation/providers/LocaleProvider';
import { useTenant } from '@presentation/providers/TenantProvider';

const ROLE_LABEL_KEYS: Readonly<Record<UserRole, TranslationKey>> = {
  admin: 'role.admin',
  mentor: 'role.mentor',
  jury: 'role.jury',
  participant: 'role.participant',
};

export function BootstrapOverviewPage() {
  const { activeTenant, isCurrentOriginAllowed } = useTenant();
  const { locale, t } = useLocale();
  const { session, apiHealth, nextRole, cycleRole } = useBootstrapDiagnostics(
    activeTenant.id,
    activeTenant.slug,
  );

  const tenantTagline = locale === 'tr' ? activeTenant.taglineTr : activeTenant.taglineEn;
  const activeRoleKey = ROLE_LABEL_KEYS[session?.user.role ?? 'admin'];

  return (
    <AppShell>
      <section className="hk-hero-banner" data-testid="bootstrap-overview">
        <div>
          <span className="hk-eyebrow">
            <ShieldCheck size={14} />
            {t('overview.eyebrow')}
          </span>
          <h1 className="hk-hero-title">{t('overview.heading')}</h1>
          <p className="hk-hero-desc">{tenantTagline}</p>
          <p className="hk-hero-desc">{t('overview.description')}</p>
        </div>
        <img
          src="/brand/hackathon-maskod.png"
          alt={activeTenant.name}
          className="hk-hero-mascot"
          width={92}
          height={92}
          decoding="async"
        />
      </section>

      <div className="hk-grid-two">
        <section className="hk-panel" data-testid="tenant-context-card">
          <div className="hk-chip-row">
            <h2 className="hk-panel-title">{t('overview.tenantCardTitle')}</h2>
            <StatusBadge
              variant={isCurrentOriginAllowed ? 'active' : 'pending'}
              label={
                isCurrentOriginAllowed
                  ? t('overview.originTrusted')
                  : t('overview.originExternal')
              }
            />
          </div>

          <div className="hk-kv-list">
            <div className="hk-kv-item">
              <span className="hk-kv-label">{t('overview.slugLabel')}</span>
              <span className="hk-kv-value" data-testid="active-tenant-slug">
                {activeTenant.slug}
              </span>
            </div>
            <div className="hk-kv-item">
              <span className="hk-kv-label">{t('overview.primaryTokenLabel')}</span>
              <span className="hk-kv-value">
                <span className="hk-swatch" style={{ backgroundColor: activeTenant.primaryColor }} />
                {activeTenant.primaryColor}
              </span>
            </div>
            <div className="hk-kv-item">
              <span className="hk-kv-label">{t('overview.accentTokenLabel')}</span>
              <span className="hk-kv-value">
                <span className="hk-swatch" style={{ backgroundColor: activeTenant.accentColor }} />
                {activeTenant.accentColor}
              </span>
            </div>
          </div>

          <div>
            <span className="hk-kv-label">{t('overview.originsLabel')}</span>
            <div className="hk-chip-row" data-testid="tenant-allowed-origins">
              {activeTenant.allowedOrigins.map((origin) => (
                <span key={origin} className="hk-origin-chip">
                  {origin}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="hk-panel" data-testid="session-health-card">
          <h2 className="hk-panel-title">{t('overview.sessionCardTitle')}</h2>
          <div className="hk-kv-list">
            <div className="hk-kv-item">
              <span className="hk-kv-label">{t('overview.activeUserLabel')}</span>
              <span className="hk-kv-value">{session?.user.name ?? '...'}</span>
            </div>
            <div className="hk-kv-item">
              <span className="hk-kv-label">{t('overview.activeRoleLabel')}</span>
              <span className="hk-kv-value" data-testid="active-role-label">
                {t(activeRoleKey)}
              </span>
            </div>
          </div>

          <div className="hk-role-row">
            <StatusBadge
              variant={apiHealth?.status === 'healthy' ? 'active' : 'pending'}
              label={apiHealth ? t('overview.apiHealthy') : t('overview.apiLoading')}
            />
            <Button
              variant="glass"
              size="sm"
              pill
              leadingIcon={<RefreshCw size={14} />}
              onClick={() => void cycleRole()}
              data-testid="cycle-role-btn"
            >
              {t('overview.switchRoleAction', { role: t(ROLE_LABEL_KEYS[nextRole]) })}
            </Button>
          </div>
        </section>
      </div>

      <section className="hk-panel" data-testid="status-badges-showcase">
        <h2 className="hk-panel-title">{t('overview.badgesCardTitle')}</h2>
        <p className="hk-panel-subtitle">{t('overview.badgesCardSubtitle')}</p>
        <div className="hk-badge-row">
          {STATUS_VARIANTS.map((variant) => (
            <StatusBadge key={variant} variant={variant} />
          ))}
        </div>
      </section>

      <SprintModulesGrid />
    </AppShell>
  );
}
