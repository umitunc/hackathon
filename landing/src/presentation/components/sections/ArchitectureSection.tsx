import { Check, Copy, Terminal } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { ArchitectureLayer, UiCopy } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { SwipeMarquee } from '@presentation/components/common/SwipeMarquee';

interface ArchitectureSectionProps {
  ui: UiCopy;
  layers: readonly ArchitectureLayer[];
  techStack: readonly string[];
  quickStartCommand: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function ArchitectureSection({
  ui,
  layers,
  techStack,
  quickStartCommand,
  copiedKey,
  onCopy,
}: ArchitectureSectionProps) {
  const isCopied = copiedKey === 'quickstart';
  const marqueeItems = [...techStack, ...techStack];

  return (
    <section id="architecture" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.architectureHeading.badge}
          tone="cobalt"
          title={ui.architectureHeading.title}
          highlight={ui.architectureHeading.highlight}
          subtitle={ui.architectureHeading.subtitle}
        />

        <SwipeMarquee speedPxPerSec={32} className="arch-marquee" ariaLabel={ui.architectureHeading.title}>
          {layers.map((layer) => (
            <article key={layer.step} className="glass-card arch-card marquee-card--arch">
              <Badge tone="cyan">{layer.step}</Badge>
              <h3 style={{ margin: '4px 0 0', fontSize: 17 }}>{layer.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--hk-text-secondary)' }}>
                {layer.subtitle}
              </p>
              <div className="arch-modules">
                {layer.modules.map((mod) => (
                  <span key={mod} className="arch-chip">
                    {mod}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </SwipeMarquee>

        <div className="stack-marquee" aria-label="Technology Stack">
          <div className="stack-track">
            {marqueeItems.map((item, idx) => (
              <span key={`${item}-${idx}`} className="arch-chip" style={{ fontSize: 12.5, padding: '7px 14px' }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="quickstart-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <Terminal size={16} style={{ color: 'var(--hk-gold)', flexShrink: 0 }} />
            <code style={{ whiteSpace: 'nowrap' }}>{quickStartCommand}</code>
          </div>
          <Button
            variant="filled"
            size="sm"
            pill
            leadingIcon={isCopied ? <Check size={14} /> : <Copy size={14} />}
            onClick={() => onCopy('quickstart', quickStartCommand)}
          >
            {isCopied ? ui.copiedLabel : ui.copyLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
