import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createContainer } from '@infrastructure/di/container';
import { MockTenantAdapter } from '@infrastructure/mocks/MockTenantAdapter';
import { BootstrapOverviewPage } from '@presentation/pages/BootstrapOverviewPage';
import { AppProvider } from '@presentation/providers/AppProvider';

describe('AppProvider, AppShell & BootstrapOverviewPage Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.lang = 'tr';
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      x: 24,
      y: 16,
      top: 16,
      left: 24,
      bottom: 52,
      right: 264,
      width: 240,
      height: 36,
      toJSON: () => ({}),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders AppShell, active tenant context, mock API health, and all 6 StatusBadge variants', async () => {
    const container = createContainer({
      tenantPort: new MockTenantAdapter(undefined, false),
    });

    render(
      <AppProvider container={container} originOverride="https://hackathon.truncgil.com">
        <BootstrapOverviewPage />
      </AppProvider>,
    );

    expect(screen.getByTestId('active-tenant-slug')).toHaveTextContent('truncgil-teknoloji');
    expect(document.documentElement.getAttribute('data-tenant')).toBe('truncgil-teknoloji');
    expect(document.documentElement.style.getPropertyValue('--hk-tenant-primary')).toBe('#0EA5E9');

    await waitFor(() => {
      expect(screen.getByText(/200 OK · Reverb WS & UTC Cutoff Hazır/)).toBeInTheDocument();
    });

    const showcase = screen.getByTestId('status-badges-showcase');
    expect(within(showcase).getByText('Aktif')).toBeInTheDocument();
    expect(within(showcase).getByText('Onay Bekliyor')).toBeInTheDocument();
    expect(within(showcase).getByText('Yedek Liste (1:1 Kilit)')).toBeInTheDocument();
    expect(within(showcase).getByText('Cutoff Kilitli')).toBeInTheDocument();
    expect(within(showcase).getByText('Süre Sonrası Geçersiz')).toBeInTheDocument();
    expect(within(showcase).getByText('Çevrimdışı')).toBeInTheDocument();
  });

  it('switches tenant via TenantSwitcher, updates CSS tokens, and shows UXIGL toast', async () => {
    const user = userEvent.setup();
    const container = createContainer({
      tenantPort: new MockTenantAdapter(undefined, false),
    });

    render(
      <AppProvider container={container} originOverride="https://hackathon.truncgil.com">
        <BootstrapOverviewPage />
      </AppProvider>,
    );

    const switcherWrap = screen.getByTestId('tenant-switcher-wrap');
    const triggerButton = within(switcherWrap).getByRole('button');
    await user.click(triggerButton);

    const targetOption = await screen.findByText('Gaziantep Teknopark');
    await user.click(targetOption);

    await waitFor(() => {
      expect(screen.getByTestId('active-tenant-slug')).toHaveTextContent('gaziantep-teknopark');
    });

    expect(document.documentElement.getAttribute('data-tenant')).toBe('gaziantep-teknopark');
    expect(document.documentElement.style.getPropertyValue('--hk-tenant-primary')).toBe('#6366F1');
    expect(screen.getByText('Kuruluş bağlamı güncellendi')).toBeInTheDocument();
  });

  it('switches theme, locale, navigation tab, and mock RBAC role interactively', async () => {
    const user = userEvent.setup();
    const container = createContainer({
      tenantPort: new MockTenantAdapter(undefined, false),
    });

    render(
      <AppProvider container={container} originOverride="http://localhost:5173">
        <BootstrapOverviewPage />
      </AppProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('active-role-label')).toHaveTextContent('Organizatör Admin');
    });

    await user.click(screen.getByTestId('cycle-role-btn'));
    await waitFor(() => {
      expect(screen.getByTestId('active-role-label')).toHaveTextContent('1:1 Mentör');
    });

    await user.click(screen.getByTestId('nav-github'));
    expect(screen.getByTestId('nav-github')).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByTestId('theme-toggle'));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(screen.getByTestId('locale-toggle'));
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Multi-Tenant UXIGL Workspace Ready')).toBeInTheDocument();
    expect(screen.getByTestId('active-role-label')).toHaveTextContent('1:1 Mentor');
  });
});
