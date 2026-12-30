import type {
  ConstitutionStudioData,
  ConstitutionTemplate,
} from '@domain/entities/ConstitutionStudio';

const GLOBAL_CONSTITUTION: ConstitutionTemplate = {
  id: 'global-v1',
  scopeLabel: 'Global Constitution',
  inheritanceLabel: 'Platform Default · Global',
  version: 'v1.0',
  isOverride: false,
  submissionPreview: {
    teamName: 'Team Nova',
    releaseTag: 'v1.4.0',
    shortSha: '8f3c2a1',
    coiSignedAtUtc: '14:32 UTC',
  },
  rubricCriteria: [
    {
      id: 'crit-arch',
      title: 'Technical Architecture & SOLID',
      description: 'Code quality, architectural patterns, OOP/functional standards',
      weight: 25,
      accent: 'cyan',
      sampleScore: 9.4,
    },
    {
      id: 'crit-innovation',
      title: 'Innovation & AI Impact',
      description: 'Novel solution, AI integration, market impact & feasibility',
      weight: 25,
      accent: 'amber',
      sampleScore: 9.1,
    },
    {
      id: 'crit-uxigl',
      title: 'UXIGL Design & Usability',
      description: 'Visual aesthetics, responsive UI flow, accessibility, Liquid Glass standards',
      weight: 25,
      accent: 'cobalt',
      sampleScore: 9.6,
    },
    {
      id: 'crit-demo',
      title: 'Live Demo & Execution',
      description: 'Functional prototype, delivery, presentation & Q&A performance',
      weight: 25,
      accent: 'emerald',
      sampleScore: 9.2,
    },
  ],
  acceptanceCriteria: [
    {
      id: 'acc-repo',
      label: 'Public or organization GitHub repository linked before starts_at',
      required: true,
    },
    {
      id: 'acc-mentor',
      label: '1:1 approved mentor assigned within hackathon quota',
      required: true,
    },
    {
      id: 'acc-cutoff',
      label: 'Final release tag pushed before ends_at UTC hard cutoff',
      required: true,
    },
    {
      id: 'acc-readme',
      label: 'Setup instructions and architecture diagram included in README',
      required: false,
    },
  ],
  versions: [
    {
      version: 'v1.0',
      label: 'Global Baseline',
      author: 'Platform Admin',
      updatedAtIso: '2026-12-10T09:00:00Z',
      summary: 'Equal 25% weighting across core rubric categories.',
      isGlobal: true,
    },
  ],
};

const HEALTHTECH_OVERRIDE: ConstitutionTemplate = {
  id: 'track-healthtech',
  scopeLabel: 'HealthTech Track',
  inheritanceLabel: 'Global → HealthTech Track',
  version: 'v2.4',
  isOverride: true,
  submissionPreview: {
    teamName: 'Team Nova',
    releaseTag: 'v1.4.0',
    shortSha: '8f3c2a1',
    coiSignedAtUtc: '14:32 UTC',
  },
  rubricCriteria: [
    {
      id: 'crit-arch',
      title: 'Technical Architecture & SOLID',
      description: 'Code quality, architectural patterns, OOP/functional standards',
      weight: 30,
      accent: 'cyan',
      sampleScore: 9.4,
    },
    {
      id: 'crit-innovation',
      title: 'Innovation & AI Impact',
      description: 'Novel solution, AI integration, market impact & feasibility',
      weight: 25,
      accent: 'amber',
      sampleScore: 9.1,
    },
    {
      id: 'crit-uxigl',
      title: 'UXIGL Design & Usability',
      description: 'Visual aesthetics, responsive UI flow, accessibility, Liquid Glass standards',
      weight: 20,
      accent: 'cobalt',
      sampleScore: 9.6,
    },
    {
      id: 'crit-demo',
      title: 'Live Demo & Execution',
      description: 'Functional prototype, delivery, presentation & Q&A performance',
      weight: 25,
      accent: 'emerald',
      sampleScore: 9.2,
    },
  ],
  acceptanceCriteria: [
    ...GLOBAL_CONSTITUTION.acceptanceCriteria,
    {
      id: 'acc-kvkk',
      label: 'Anonymized synthetic dataset only (no real patient PII)',
      required: true,
    },
  ],
  versions: [
    {
      version: 'v2.4',
      label: 'Override Active',
      author: 'Dr. Selin Aydın',
      updatedAtIso: '2026-12-27T14:15:00Z',
      summary: 'Raised Architecture to 30% and adjusted UXIGL to 20% for clinical reliability.',
      isGlobal: false,
    },
    {
      version: 'v2.1',
      label: 'Data Privacy Addendum',
      author: 'Platform Admin',
      updatedAtIso: '2026-12-20T11:30:00Z',
      summary: 'Added mandatory synthetic dataset acceptance criterion.',
      isGlobal: false,
    },
    ...GLOBAL_CONSTITUTION.versions,
  ],
};

export const mockConstitutionStudioData: ConstitutionStudioData = {
  globalTemplate: GLOBAL_CONSTITUTION,
  overrideTemplates: [HEALTHTECH_OVERRIDE],
};
