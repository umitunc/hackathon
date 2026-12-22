import type { UiCopy } from '@domain/entities/LandingContent';

interface FooterProps {
  ui: UiCopy;
}

export function Footer({ ui }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src="/assets/logo/truncgil-hackathon.png"
            alt="Truncgil Hackathon"
            width={28}
            height={29}
          />
          <div>
            <div style={{ fontWeight: 700, color: 'var(--hk-text-primary)' }}>
              {ui.footerTagline}
            </div>
            <div style={{ fontSize: 12.5 }}>{ui.footerBuiltWith}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <a href="https://hackathon.truncgil.com" target="_blank" rel="noreferrer">
            hackathon.truncgil.com
          </a>
          <a href="https://uxigl.truncgil.com/" target="_blank" rel="noreferrer">
            UXIGL
          </a>
          <a href="https://github.com/umitunc/hackathon" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
