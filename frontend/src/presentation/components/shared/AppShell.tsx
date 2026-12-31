import { useState, type ReactNode } from 'react';
import {
  Activity,
  Award,
  Calendar,
  GitBranch,
  LayoutDashboard,
  Scale,
  Users,
} from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { TranslationKey } from '@infrastructure/i18n/translate';
import { BrandLogo } from '@presentation/components/shared/BrandLogo';
import { LocaleToggle } from '@presentation/components/shared/LocaleToggle';
import { TenantSwitcher } from '@presentation/components/shared/TenantSwitcher';
import { ThemeToggle } from '@presentation/components/shared/ThemeToggle';
import { useLocale } from '@presentation/providers/LocaleProvider';
import { useTenant } from '@presentation/providers/TenantProvider';

interface NavEntry {
  readonly id: string;
  readonly labelKey: TranslationKey;
  readonly icon: ReactNode;
}

const NAV_ENTRIES: readonly NavEntry[] = [
  { id: 'overview', labelKey: 'nav.overview', icon: <LayoutDashboard size={15} /> },
  { id: 'events', labelKey: 'nav.events', icon: <Calendar size={15} /> },
  { id: 'applications', labelKey: 'nav.applications', icon: <Users size={15} /> },
  { id: 'sessions', labelKey: 'nav.sessions', icon: <Activity size={15} /> },
  { id: 'github', labelKey: 'nav.github', icon: <GitBranch size={15} /> },
  { id: 'jury', labelKey: 'nav.jury', icon: <Scale size={15} /> },
  { id: 'transparency', labelKey: 'nav.transparency', icon: <Award size={15} /> },
];

export interface AppShellProps {
  readonly children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { activeTenant } = useTenant();
  const { t } = useLocale();
  const [activeNavId, setActiveNavId] = useState<string>('overview');

  return (
    <div className="hk-shell" data-active-tenant={activeTenant.slug}>
      <header className="hk-header">
        <div className="hk-header-inner">
          <BrandLogo showWordmark showSubtitle emblemSrc={activeTenant.logoPath} />
          <div className="hk-header-controls">
            <TenantSwitcher />
            <ThemeToggle />
            <LocaleToggle />
          </div>
        </div>
      </header>

      <div className="hk-body">
        <aside className="hk-sidebar" aria-label="Workspace Navigation">
          <nav className="hk-nav-list">
            {NAV_ENTRIES.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'filled' : 'glass'}
                  size="sm"
                  fullWidth
                  leadingIcon={item.icon}
                  onClick={() => setActiveNavId(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  data-testid={`nav-${item.id}`}
                >
                  {t(item.labelKey)}
                </Button>
              );
            })}
          </nav>
        </aside>

        <main className="hk-main">{children}</main>
      </div>

      <footer className="hk-footer">{t('footer.architectureNote')}</footer>
    </div>
  );
}
