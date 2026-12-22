import { ArrowRight, Layers } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { MetricBadge, ThemeMode, UiCopy } from '@domain/entities/LandingContent';
import { resolveThemedMockup } from '@domain/utils/resolveThemedMockup';
import { HeroBackdrop } from '@presentation/components/sections/HeroBackdrop';
import { scrollToSection } from '@presentation/utils/navigation';

interface HeroSectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  metrics: readonly MetricBadge[];
}

export function HeroSection({ ui, theme, metrics }: HeroSectionProps) {
  const heroMockupSrc = resolveThemedMockup(
    '/assets/mockup/01-hackathon-command-center.jpg',
    theme,
  );

  return (
    <section id="top" className="hero">
      <HeroBackdrop />
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">
            {ui.heroTitleLead} <span className="text-gradient">{ui.heroTitleHighlight}</span>
          </h1>

          <p className="hero-subtitle">{ui.heroSubtitle}</p>

          <div className="hero-cta-row">
            <Button
              variant="filled"
              size="lg"
              pill
              trailingIcon={<ArrowRight size={16} />}
              onClick={() => scrollToSection('modes')}
            >
              {ui.heroPrimaryCta}
            </Button>

            <Button
              variant="glass"
              size="lg"
              pill
              leadingIcon={<Layers size={16} />}
              onClick={() => scrollToSection('mockups')}
            >
              {ui.heroSecondaryCta}
            </Button>
          </div>

          <div className="hero-metrics">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-box">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-brand-logo">
            <img
              src="/assets/logo/truncgil-hackathon.png"
              alt="Truncgil Hackathon Logo"
              className="hero-brand-logo-emblem"
              width={44}
              height={45}
              decoding="async"
            />
            <img
              src="/assets/logo/truncgil-hackathon-fonttype.png"
              alt="Hackathon"
              className="hero-brand-logo-wordmark"
              width={204}
              height={36}
              decoding="async"
            />
          </div>
          <div className="hero-mockup-frame">
            <img
              src={heroMockupSrc}
              alt="Truncgil Hackathon Command Center UI"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero-mascot-wrap">
            <img
              src="/assets/logo/hackathon-maskod.png"
              alt="Truncgil Hackathon Mascots"
              className="hero-mascot-float"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
