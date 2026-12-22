import type { ThemeMode } from '@domain/entities/LandingContent';

const MOCKUP_THEME_MAP: Record<string, { readonly dark: string; readonly light: string }> = {
  '/assets/mockup/01-hackathon-command-center.jpg': {
    dark: '/assets/mockup/01-hackathon-command-center.jpg',
    light: '/assets/mockup/01-hackathon-command-center-light.jpg',
  },
  '/assets/mockup/02-github-cutoff-engine.jpg': {
    dark: '/assets/mockup/02-github-cutoff-engine.jpg',
    light: '/assets/mockup/02-github-cutoff-engine-light.jpg',
  },
  '/assets/mockup/03-mentor-quota-matching.jpg': {
    dark: '/assets/mockup/03-mentor-quota-matching.jpg',
    light: '/assets/mockup/03-mentor-quota-matching-light.jpg',
  },
  '/assets/mockup/04-constitution-rubric-studio.jpg': {
    dark: '/assets/mockup/04-constitution-rubric-studio.jpg',
    light: '/assets/mockup/04-constitution-rubric-studio-light.jpg',
  },
  '/assets/mockup/05-transparency-scores-certificate.jpg': {
    dark: '/assets/mockup/05-transparency-scores-certificate.jpg',
    light: '/assets/mockup/05-transparency-scores-certificate-light.jpg',
  },
};

export function resolveThemedMockup(baseSrc: string, theme: ThemeMode): string {
  return MOCKUP_THEME_MAP[baseSrc]?.[theme] ?? baseSrc;
}
