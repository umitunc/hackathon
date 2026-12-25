import { useMemo } from 'react';
import { Building2 } from 'lucide-react';
import { Select, useOptionalToast, type SelectOptionItem } from 'truncgil-uxigl';
import { useLocale } from '@presentation/providers/LocaleProvider';
import { useTenant } from '@presentation/providers/TenantProvider';

export function TenantSwitcher() {
  const { activeTenant, tenants, switchTenant } = useTenant();
  const { locale, t } = useLocale();
  const toast = useOptionalToast();

  const options = useMemo<SelectOptionItem[]>(
    () =>
      tenants.map((tenant) => ({
        value: tenant.slug,
        label: tenant.name,
        description: locale === 'tr' ? tenant.taglineTr : tenant.taglineEn,
      })),
    [locale, tenants],
  );

  const handleTenantChange = (nextSlug: string) => {
    if (!nextSlug || nextSlug === activeTenant.slug) {
      return;
    }
    const nextTenant = switchTenant(nextSlug);
    toast?.notify({
      title: t('control.tenantSwitchedTitle'),
      description: t('control.tenantSwitchedDesc', { tenant: nextTenant.name }),
      tone: 'success',
    });
  };

  return (
    <div className="hk-tenant-switcher" data-testid="tenant-switcher-wrap">
      <span className="hk-tenant-dot" aria-hidden="true" />
      <Select
        id="active-tenant-select"
        size="sm"
        surface="glass"
        value={activeTenant.slug}
        options={options}
        onChange={handleTenantChange}
        leadingIcon={<Building2 size={15} />}
        placeholder={t('control.tenantLabel')}
        data-testid="tenant-switcher"
      />
    </div>
  );
}
