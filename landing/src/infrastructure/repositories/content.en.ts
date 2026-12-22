import type { LandingContent } from '@domain/entities/LandingContent';
import {
  PHYSICAL_API_SNIPPET,
  REMOTE_WS_SNIPPET,
  SHARED_QUICKSTART_COMMAND,
  SHARED_TECH_STACK,
  TRANSPARENCY_API_SNIPPET,
} from '@infrastructure/repositories/content.shared';

export const EN_CONTENT: LandingContent = {
  seo: {
    title: 'Truncgil Hackathon — Transparent, Live & Fair Hackathon Management Platform',
    description:
      'End-to-end physical, remote, and hybrid hackathon management built on UXIGL with 1:1 mentor quota lock, Laravel Reverb WebSocket presence tracking, GitHub ends_at hard cutoff, and public jury rubrics.',
    ogLocale: 'en_US',
  },
  ui: {
    navShowcaseCta: 'Explore Screens',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    heroTitleLead: 'Transparent, Live &',
    heroTitleHighlight: 'Fair Hackathon Operations',
    heroSubtitle:
      'Run 2027+ physical, remote, and hybrid hackathons from one auditable platform: 1:1 mentor quota lock, WebSocket presence monitoring, GitHub ends_at hard cutoff, and public constitutional rubrics.',
    heroPrimaryCta: 'Explore Event Modes',
    heroSecondaryCta: 'View App Screens',
    featuresHeading: {
      badge: 'Core Capabilities',
      title: 'No More Spreadsheets:',
      highlight: 'Code-Enforced Fairness',
      subtitle:
        'Replace scattered forms and manual Discord tracking with a UXIGL-powered engine where every acceptance, activity, cutoff, and scoring rule is enforced and published transparently.',
    },
    modesHeading: {
      badge: 'Flexible Event Engine',
      title: 'Physical, Remote or Hybrid —',
      highlight: 'One Constitution, One API',
      subtitle:
        'Manage strict starts_at–ends_at windows, venue QR check-in, remote WebSocket heartbeats, and public transparency endpoints seamlessly.',
    },
    galleryHeading: {
      badge: 'Application UI Showcase',
      title: 'Crafted with UXIGL Liquid Glass:',
      highlight: '5 Core Application Screens',
      subtitle:
        'Preview the live command center, GitHub cutoff lock engine, 1:1 mentor quota matching, editable rubric studio, and verifiable certificate portal in dark and light themes.',
    },
    galleryFullscreen: 'Fullscreen',
    galleryClose: 'Close',
    architectureHeading: {
      badge: 'Clean Architecture & SOLID',
      title: 'Maintainable Engineering,',
      highlight: 'Layered & Test-Verified',
      subtitle:
        'Strict Presentation -> Application -> Domain <- Infrastructure boundaries, single-responsibility cutoff/quota services, and 80%+ domain test coverage.',
    },
    faqHeading: {
      badge: 'Frequently Asked Questions',
      title: 'Constitution, Cutoff &',
      highlight: 'Transparency Details',
      subtitle:
        'Key rules and technical guarantees for participants, mentors, jury members, and organizers.',
    },
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    copyToastTitle: 'Copied to clipboard',
    ctaBadge: 'Ready for the 2027+ Hackathon Season',
    ctaTitleLead: 'Launch Your Next Hackathon with',
    ctaTitleHighlight: '100% Public Transparency',
    ctaSubtitle:
      'Power AI, HealthTech, EdTech, and Open-Source events with 1:1 mentorship, real-time WebSocket activity, and tamper-proof GitHub cutoff locks.',
    ctaPrimary: 'View GitHub Repository',
    ctaSecondary: 'UXIGL Design System',
    footerTagline: 'Truncgil Technology — Transparent, Live & Fair Hackathon Management Platform',
    footerBuiltWith: 'Designed with React, TypeScript & truncgil-uxigl.',
  },
  navLinks: [
    { label: 'Features', href: '#features' },
    { label: 'Modes & API', href: '#modes' },
    { label: 'App Screens', href: '#mockups' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'FAQ', href: '#faq' },
  ],
  heroMetrics: [
    { value: '1:1 Mentor', label: 'Quota Lock' },
    { value: '0s Cutoff', label: 'GitHub Hard Lock' },
    { value: '100% Open', label: 'Public Rubric' },
    { value: 'Reverb WS', label: 'Live Presence' },
  ],
  features: [
    {
      id: 'modes',
      icon: 'calendar',
      badge: 'FR-01',
      badgeTone: 'amber',
      title: 'Physical, Remote & Hybrid Modes',
      description:
        'Timezone-aware strict starts_at – ends_at scheduling, venue QR check-in, online room links, thematic tracks, prize pools, and sponsor management.',
    },
    {
      id: 'mentor-quota',
      icon: 'users',
      badge: 'FR-05',
      badgeTone: 'cyan',
      title: '1:1 Mentor Mandate & Quota Lock',
      description:
        'Accepted teams can never exceed approved mentors (accepted_teams <= approved_mentors). Once full, new applications automatically enter the waitlisted queue.',
    },
    {
      id: 'ws-presence',
      icon: 'activity',
      badge: 'FR-06',
      badgeTone: 'emerald',
      title: 'WebSocket Live Session & Activity',
      description:
        'Non-invasive Laravel Reverb presence & heartbeat monitoring tracks online, active, idle, and offline durations per participant and team without cameras or screen capture.',
    },
    {
      id: 'github-cutoff',
      icon: 'git-branch',
      badge: 'FR-07 · FR-08',
      badgeTone: 'rose',
      title: 'GitHub Repo & ends_at Hard Cutoff',
      description:
        'Mandatory GitHub repo per team with contributor timelines. The last valid commit and release are locked at ends_at; any later push is automatically marked invalid.',
    },
    {
      id: 'constitution',
      icon: 'scale',
      badge: 'FR-03 · FR-09',
      badgeTone: 'cobalt',
      title: 'Constitutional Acceptance & Rubric Studio',
      description:
        'Inherit global acceptance and jury rubrics per hackathon or track with 100% weight validation and automatic Conflict-of-Interest (COI) enforcement.',
    },
    {
      id: 'transparency',
      icon: 'award',
      badge: 'FR-02 · FR-11',
      badgeTone: 'amber',
      title: 'Public Score Breakdown & PDF Certificates',
      description:
        'Publish rubric weights, locked release hashes, and per-criterion jury scores openly on the landing page alongside /verify/{code} verifiable PDF certificates.',
    },
  ],
  eventModes: [
    {
      id: 'physical',
      tabLabel: 'Physical & Hybrid',
      badge: 'Venue + QR Check-in',
      title: 'Zero-Chaos On-Site & Hybrid Operations',
      description:
        'Generate instant QR check-in passes for accepted teams, pair 1:1 mentor tables, and project live countdown and activity boards on venue screens.',
      highlights: [
        'Strict 1:1 mentor capacity guard (accepted_teams <= approved_mentors)',
        'Instant QR check-in validation for physical hall entry',
        'Unified dashboard for on-site and remote hybrid teams',
      ],
      codeTitle: 'GET /api/v1/hackathons/ai-health-2027',
      codeSnippet: PHYSICAL_API_SNIPPET,
      previewImage: '/assets/mockup/03-mentor-quota-matching.jpg',
      previewAlt: '1:1 Mentor Quota and Physical QR Check-in Screen',
    },
    {
      id: 'remote',
      tabLabel: 'Remote & WebSocket',
      badge: 'Laravel Reverb + GitHub',
      title: 'Auditable Live Telemetry for Remote Events',
      description:
        'Measure genuine engagement with WebSocket heartbeats and GitHub webhooks rather than invasive proctoring, locking the final valid release at the exact cutoff second.',
      highlights: [
        'Real-time WSS presence & heartbeat (online / active / idle / offline)',
        'Intern App-style GitHub commit & contributor timeline via webhooks',
        'Automatic invalid tagging for any commit or release after ends_at',
      ],
      codeTitle: 'WSS /app/hackathon.2027.presence',
      codeSnippet: REMOTE_WS_SNIPPET,
      previewImage: '/assets/mockup/02-github-cutoff-engine.jpg',
      previewAlt: 'GitHub Commit Timeline and ends_at Cutoff Engine Screen',
    },
    {
      id: 'transparency',
      tabLabel: 'Constitution & API',
      badge: 'Public Transparency',
      title: 'Open Constitution, Rubrics & Verified Scores',
      description:
        'Jury members evaluate strictly the locked cutoff snapshot. Weighted scores, criterion breakdowns, and verifiable certificates are published openly.',
      highlights: [
        'Global constitution template with versioned hackathon/track overrides',
        'Automatic COI guard preventing mentors from scoring their own teams',
        'Cryptographically verifiable PDF certificates via /verify/{code}',
      ],
      codeTitle: 'GET /api/v1/hackathons/ai-health-2027/transparency',
      codeSnippet: TRANSPARENCY_API_SNIPPET,
      previewImage: '/assets/mockup/05-transparency-scores-certificate.jpg',
      previewAlt: 'Public Transparency Score Breakdown and Certificate Screen',
    },
  ],
  mockupSlides: [
    {
      id: 'command-center',
      number: '01',
      title: 'Live Command Center — WebSocket Presence & Activity Monitor',
      description:
        'Countdown timer, 1:1 mentor quota progress, Laravel Reverb WebSocket heartbeat chart, and real-time team presence stream in one UXIGL view.',
      imageSrc: '/assets/mockup/01-hackathon-command-center.jpg',
    },
    {
      id: 'github-cutoff',
      number: '02',
      title: 'GitHub Cutoff Engine — Commit Timeline & Hard Lock',
      description:
        'Contributor activity and commit ledger divided by the red ends_at deadline line: valid locked release (v1.4.0) before cutoff vs invalid post-deadline commits.',
      imageSrc: '/assets/mockup/02-github-cutoff-engine.jpg',
    },
    {
      id: 'mentor-quota',
      number: '03',
      title: '1:1 Mentor Quota — Team Matching & QR Check-in',
      description:
        'Live accepted_teams <= approved_mentors capacity bar, 1:1 pairing cards, automatic waitlist queue, venue QR pass, and COI auto-guard.',
      imageSrc: '/assets/mockup/03-mentor-quota-matching.jpg',
    },
    {
      id: 'rubric-studio',
      number: '04',
      title: 'Constitution & Rubric Studio — Weighted Jury Evaluation',
      description:
        'Track-level rubric override sliders validated to 100%, locked submission snapshot evaluation card, and signed COI declaration.',
      imageSrc: '/assets/mockup/04-constitution-rubric-studio.jpg',
    },
    {
      id: 'transparency-cert',
      number: '05',
      title: 'Transparency Portal — Score Breakdown & Verifiable Certificate',
      description:
        'Public per-criterion leaderboard linked to locked GitHub release hashes alongside QR-verifiable PDF certificate preview (/verify/{code}).',
      imageSrc: '/assets/mockup/05-transparency-scores-certificate.jpg',
    },
  ],
  architectureLayers: [
    {
      step: '01',
      title: 'Presentation (UXIGL)',
      subtitle: 'Feature-based React 19 UI, thin Laravel Controllers & API Resources.',
      modules: ['truncgil-uxigl', 'session-monitor', 'github-tracker', 'transparency'],
    },
    {
      step: '02',
      title: 'Application (Use Cases)',
      subtitle: 'Atomic use-case actions fully decoupled from external SDKs.',
      modules: [
        'SyncRepositoryCommitsAction',
        'LockHackathonSubmissionsAction',
        'RecordSessionHeartbeatAction',
        'PublishTransparencyReportAction',
      ],
    },
    {
      step: '03',
      title: 'Domain (SOLID Rules)',
      subtitle: 'Pure business rules, Value Objects, Enums & Strategy interfaces.',
      modules: [
        'MentorCapacityGuard',
        'CommitDeadlineValidator',
        'ReleaseCutoffLockService',
        'ConstitutionResolver',
      ],
    },
    {
      step: '04',
      title: 'Infrastructure',
      subtitle: 'Laravel 12, Reverb WS, MySQL 8, Redis Pub/Sub & GitHub Webhooks.',
      modules: ['Laravel Reverb', 'MySQL 8', 'Redis Queue', 'GitHub Webhooks'],
    },
  ],
  techStack: SHARED_TECH_STACK,
  faqItems: [
    {
      id: 'mentor-lock',
      question: 'How does the 1:1 mentor quota lock work?',
      answer:
        'Every accepted team or solo participant must be paired with 1 approved mentor. Once accepted_teams reaches approved_mentors, further approvals are blocked and new applications are automatically queued as waitlisted.',
    },
    {
      id: 'cutoff-rule',
      question: 'What happens to commits pushed after ends_at?',
      answer:
        'CommitDeadlineValidator and ReleaseCutoffLockService lock the final valid commit and release at ends_at. Any commit or release pushed even 1 second later is automatically flagged invalid and excluded from jury scoring.',
    },
    {
      id: 'privacy-ws',
      question: 'Does live session monitoring record screens or webcams?',
      answer:
        'No. The platform avoids invasive proctoring and exclusively tracks Laravel Reverb WebSocket heartbeat/presence states and GitHub commit signals during the starts_at–ends_at window.',
    },
    {
      id: 'constitution-override',
      question: 'Can jury rubrics be customized per hackathon or track?',
      answer:
        'Yes. A global constitutional template is inherited and can be overridden per hackathon or track with version control and strict 100% total weight validation.',
    },
    {
      id: 'coi-guard',
      question: 'How are mentor-jury conflicts of interest (COI) prevented?',
      answer:
        'If an approved mentor also serves as a jury member in the same hackathon, the platform automatically blocks them from evaluating their assigned team.',
    },
    {
      id: 'certificates',
      question: 'How are participant and winner certificates verified?',
      answer:
        'Every participant, winner, mentor, and jury member receives a PDF certificate with a unique verification code and QR link pointing to /verify/{code}.',
    },
  ],
  quickStartCommand: SHARED_QUICKSTART_COMMAND,
};
