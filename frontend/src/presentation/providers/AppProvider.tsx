import type { ReactNode } from 'react';
import { LiquidGlassProvider, ThemeProvider, ToastProvider } from 'truncgil-uxigl';
import { container as defaultContainer, type AppContainer } from '@infrastructure/di/container';
import { HACKATHON_PALETTE, HACKATHON_PALETTE_ID } from '@infrastructure/theme/hackathonPalette';
import { ContainerProvider } from '@presentation/providers/ContainerProvider';
import { LocaleProvider } from '@presentation/providers/LocaleProvider';
import { TenantProvider } from '@presentation/providers/TenantProvider';
import { ThemeModeProvider } from '@presentation/providers/ThemeModeProvider';

export interface AppProviderProps {
  readonly children: ReactNode;
  readonly container?: AppContainer;
  readonly originOverride?: string;
}

export function AppProvider({
  children,
  container = defaultContainer,
  originOverride,
}: AppProviderProps) {
  const initialMode = container.toggleTheme.getCurrent();

  return (
    <ContainerProvider container={container}>
      <ThemeProvider
        defaultMode={initialMode}
        defaultPalette={HACKATHON_PALETTE_ID}
        extraPalettes={[HACKATHON_PALETTE]}
        initialPreferences={{
          radiusScale: 'pill',
          webglEnabled: true,
          webglPreset: 'aurora-borealis',
          webglSpeed: 1.0,
          webglIntensity: 0.76,
          glassIntensity: 0.88,
          reducedMotion: false,
        }}
      >
        <LiquidGlassProvider active>
          <ToastProvider>
            <ThemeModeProvider useCase={container.toggleTheme}>
              <LocaleProvider useCase={container.switchLocale}>
                <TenantProvider
                  resolveUseCase={container.resolveActiveTenant}
                  switchUseCase={container.switchTenant}
                  originOverride={originOverride}
                >
                  {children}
                </TenantProvider>
              </LocaleProvider>
            </ThemeModeProvider>
          </ToastProvider>
        </LiquidGlassProvider>
      </ThemeProvider>
    </ContainerProvider>
  );
}
