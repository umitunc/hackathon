import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LiquidGlassProvider, ThemeProvider, ToastProvider } from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';
import '@presentation/styles/tokens.css';
import '@presentation/styles/base.css';
import '@presentation/styles/layout.css';
import '@presentation/styles/sections.css';
import '@presentation/styles/command-center.css';
import '@presentation/styles/cutoff-monitor.css';
import '@presentation/styles/cutoff-panels.css';
import '@presentation/styles/constitution-studio.css';
import '@presentation/styles/constitution-panels.css';
import '@presentation/styles/constitution-bottom.css';
import '@presentation/styles/transparency-portal.css';
import '@presentation/styles/transparency-panels.css';
import '@presentation/styles/hero-fx.css';
import '@presentation/styles/mobile.css';
import { HACKATHON_PALETTE, HACKATHON_PALETTE_ID } from '@infrastructure/theme/hackathonPalette';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider
      defaultMode="dark"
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
          <App />
        </ToastProvider>
      </LiquidGlassProvider>
    </ThemeProvider>
  </StrictMode>,
);
