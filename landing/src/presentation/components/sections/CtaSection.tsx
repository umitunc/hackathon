import { ExternalLink, Github } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { UiCopy } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { openExternalUrl } from '@presentation/utils/navigation';

interface CtaSectionProps {
  ui: UiCopy;
}

export function CtaSection({ ui }: CtaSectionProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="glass-card cta-box">
          <div>
            <Badge tone="amber" pulse>
              {ui.ctaBadge}
            </Badge>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 38px)', lineHeight: 1.18, margin: '16px 0 12px' }}>
              {ui.ctaTitleLead} <span className="text-gradient">{ui.ctaTitleHighlight}</span>
            </h2>
            <p style={{ margin: '0 0 24px', color: 'var(--hk-text-secondary)', maxWidth: 620 }}>
              {ui.ctaSubtitle}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button
                variant="filled"
                size="lg"
                pill
                leadingIcon={<Github size={16} />}
                onClick={() => openExternalUrl('https://github.com/umitunc/hackathon')}
              >
                {ui.ctaPrimary}
              </Button>
              <Button
                variant="glass"
                size="lg"
                pill
                trailingIcon={<ExternalLink size={15} />}
                onClick={() => openExternalUrl('https://uxigl.truncgil.com/')}
              >
                {ui.ctaSecondary}
              </Button>
            </div>
          </div>

          <img
            src="/assets/logo/hackathon-maskod.png"
            alt="Truncgil Hackathon Mascots"
            className="cta-mascot"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
