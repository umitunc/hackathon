export type ThemeMode = 'dark' | 'light';
export type LocaleCode = 'tr' | 'en';
export type BadgeTone = 'amber' | 'cyan' | 'cobalt' | 'emerald' | 'rose';

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface MetricBadge {
  readonly value: string;
  readonly label: string;
}

export interface FeatureItem {
  readonly id: string;
  readonly icon: 'calendar' | 'users' | 'activity' | 'git-branch' | 'scale' | 'award';
  readonly badge: string;
  readonly badgeTone: BadgeTone;
  readonly title: string;
  readonly description: string;
}

export interface EventModeDetail {
  readonly id: 'physical' | 'remote' | 'transparency';
  readonly tabLabel: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly codeTitle: string;
  readonly codeSnippet: string;
  readonly previewImage: string;
  readonly previewAlt: string;
}

export interface MockupSlide {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
}

export interface ArchitectureLayer {
  readonly step: string;
  readonly title: string;
  readonly subtitle: string;
  readonly modules: readonly string[];
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface SectionHeadingCopy {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
}

export interface SeoMetadata {
  readonly title: string;
  readonly description: string;
  readonly ogLocale: string;
}

export interface UiCopy {
  readonly navShowcaseCta: string;
  readonly themeToLight: string;
  readonly themeToDark: string;
  readonly heroTitleLead: string;
  readonly heroTitleHighlight: string;
  readonly heroSubtitle: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
  readonly featuresHeading: SectionHeadingCopy;
  readonly modesHeading: SectionHeadingCopy;
  readonly galleryHeading: SectionHeadingCopy;
  readonly galleryFullscreen: string;
  readonly galleryClose: string;
  readonly architectureHeading: SectionHeadingCopy;
  readonly faqHeading: SectionHeadingCopy;
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly copyToastTitle: string;
  readonly ctaBadge: string;
  readonly ctaTitleLead: string;
  readonly ctaTitleHighlight: string;
  readonly ctaSubtitle: string;
  readonly ctaPrimary: string;
  readonly ctaSecondary: string;
  readonly footerTagline: string;
  readonly footerBuiltWith: string;
}

export interface LandingContent {
  readonly seo: SeoMetadata;
  readonly ui: UiCopy;
  readonly navLinks: readonly NavLinkItem[];
  readonly heroMetrics: readonly MetricBadge[];
  readonly features: readonly FeatureItem[];
  readonly eventModes: readonly EventModeDetail[];
  readonly mockupSlides: readonly MockupSlide[];
  readonly architectureLayers: readonly ArchitectureLayer[];
  readonly techStack: readonly string[];
  readonly faqItems: readonly FaqItem[];
  readonly quickStartCommand: string;
}
