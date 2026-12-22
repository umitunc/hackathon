import { Github, Globe, Moon, Sun } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { LocaleCode, NavLinkItem, ThemeMode, UiCopy } from '@domain/entities/LandingContent';
import { openExternalUrl, scrollToSection } from '@presentation/utils/navigation';

interface NavbarProps {
  links: readonly NavLinkItem[];
  ui: UiCopy;
  theme: ThemeMode;
  locale: LocaleCode;
  onToggleTheme: () => void;
  onSwitchLocale: (locale: LocaleCode) => void;
}

export function Navbar({
  links,
  ui,
  theme,
  locale,
  onToggleTheme,
  onSwitchLocale,
}: NavbarProps) {
  const nextLocale: LocaleCode = locale === 'tr' ? 'en' : 'tr';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="navbar-logo" aria-label="Truncgil Hackathon">
          <img
            src="/assets/logo/truncgil-hackathon.png"
            alt="Truncgil Hackathon Amblem"
            className="navbar-logo-emblem"
            width={34}
            height={35}
          />
          <img
            src="/assets/logo/truncgil-hackathon-fonttype.png"
            alt="Truncgil Hackathon"
            className="navbar-logo-desktop"
            width={136}
            height={24}
          />
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <Button
            variant="glass"
            size="sm"
            pill
            leadingIcon={<Globe size={14} />}
            onClick={() => onSwitchLocale(nextLocale)}
            aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
          >
            {locale.toUpperCase()}
          </Button>

          <Button
            variant="glass"
            size="sm"
            pill
            iconOnly
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
            title={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </Button>

          <span className="navbar-github-btn">
            <Button
              variant="glass"
              size="sm"
              pill
              leadingIcon={<Github size={15} />}
              onClick={() => openExternalUrl('https://github.com/umitunc/hackathon')}
            >
              GitHub
            </Button>
          </span>

          <Button
            variant="filled"
            size="sm"
            pill
            onClick={() => scrollToSection('mockups')}
          >
            {ui.navShowcaseCta}
          </Button>
        </div>
      </div>
    </header>
  );
}
