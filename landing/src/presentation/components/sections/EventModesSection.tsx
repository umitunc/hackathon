import { useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { EventModeDetail, ThemeMode, UiCopy } from '@domain/entities/LandingContent';
import { resolveThemedMockup } from '@domain/utils/resolveThemedMockup';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { highlightCode } from '@presentation/utils/highlightCode';

interface EventModesSectionProps {
  ui: UiCopy;
  theme: ThemeMode;
  modes: readonly EventModeDetail[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function EventModesSection({
  ui,
  theme,
  modes,
  copiedKey,
  onCopy,
}: EventModesSectionProps) {
  const [activeId, setActiveId] = useState<EventModeDetail['id']>(modes[0]?.id ?? 'physical');
  const activeMode = modes.find((mode) => mode.id === activeId) ?? modes[0];
  if (!activeMode) return null;

  const snippetKey = `mode-${activeMode.id}`;
  const isCopied = copiedKey === snippetKey;
  const previewSrc = resolveThemedMockup(activeMode.previewImage, theme);

  return (
    <section id="modes" className="section">
      <div className="container">
        <SectionHeader
          badge={ui.modesHeading.badge}
          tone="cyan"
          title={ui.modesHeading.title}
          highlight={ui.modesHeading.highlight}
          subtitle={ui.modesHeading.subtitle}
        />

        <div className="mode-tabs" role="tablist" aria-label={ui.modesHeading.title}>
          {modes.map((mode) => (
            <Button
              key={mode.id}
              role="tab"
              aria-selected={mode.id === activeMode.id}
              variant={mode.id === activeMode.id ? 'filled' : 'glass'}
              size="md"
              pill
              onClick={() => setActiveId(mode.id)}
            >
              {mode.tabLabel}
            </Button>
          ))}
        </div>

        <div className="glass-card mode-panel">
          <div>
            <Badge tone="amber">{activeMode.badge}</Badge>
            <h3 style={{ fontSize: 24, margin: '14px 0 10px', lineHeight: 1.25 }}>
              {activeMode.title}
            </h3>
            <p style={{ margin: 0, fontSize: 15, color: 'var(--hk-text-secondary)' }}>
              {activeMode.description}
            </p>

            <ul className="mode-highlights">
              {activeMode.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} style={{ color: 'var(--hk-cyan)', flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="code-box">
              <div className="code-box-header">
                <span>{activeMode.codeTitle}</span>
                <Button
                  variant="glass"
                  size="sm"
                  pill
                  leadingIcon={isCopied ? <Check size={13} /> : <Copy size={13} />}
                  onClick={() => onCopy(snippetKey, activeMode.codeSnippet)}
                >
                  {isCopied ? ui.copiedLabel : ui.copyLabel}
                </Button>
              </div>
              <pre>
                <code>{highlightCode(activeMode.codeSnippet)}</code>
              </pre>
            </div>
          </div>

          <div className="hero-mockup-frame">
            <img
              src={previewSrc}
              alt={activeMode.previewAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
