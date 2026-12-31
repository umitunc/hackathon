import { describe, expect, it } from 'vitest';
import {
  calculateWeightedTotal,
  canJuryScore,
  clampScore,
  rankSubmissions,
  verifyCertificateCode,
  type AuditedSubmission,
  type CertificateRecord,
  type RubricWeightColumn,
} from '@domain/entities/TransparencyPortal';
import {
  buildTransparencySnapshot,
  GetTransparencyPortalDataUseCase,
} from '@application/useCases/GetTransparencyPortalDataUseCase';
import { MockTransparencyPortalRepository } from '@infrastructure/repositories/MockTransparencyPortalRepository';

const COLUMNS: readonly RubricWeightColumn[] = [
  { id: 'arch', shortLabel: 'Arch', label: 'Arch', weight: 30, accent: 'cobalt' },
  { id: 'ai', shortLabel: 'AI', label: 'AI', weight: 25, accent: 'cyan' },
  { id: 'uxigl', shortLabel: 'UXIGL', label: 'UXIGL', weight: 20, accent: 'amber' },
  { id: 'demo', shortLabel: 'Demo', label: 'Demo', weight: 25, accent: 'gold' },
];

function makeSubmission(
  overrides: Partial<AuditedSubmission> = {},
): AuditedSubmission {
  return {
    id: 's-1',
    teamName: 'Alpha',
    track: 'AI',
    releaseTag: 'v1.0.0',
    shortSha: 'abc1234',
    mentorName: 'Mentor',
    scores: { arch: 90, ai: 90, uxigl: 90, demo: 90 },
    juryComment: 'Clean delivery',
    isCoiBlockedForCurrentJury: false,
    ...overrides,
  };
}

describe('clampScore & calculateWeightedTotal', () => {
  it('clamps non-finite, negative, and >100 scores to 0..100', () => {
    expect(clampScore(Number.NaN)).toBe(0);
    expect(clampScore(-10)).toBe(0);
    expect(clampScore(140)).toBe(100);
    expect(clampScore(94.6)).toBe(95);
  });

  it('handles zero total weight and missing scores safely', () => {
    expect(calculateWeightedTotal({ arch: 90 }, [])).toBe(0);
    expect(calculateWeightedTotal({ arch: 100 }, COLUMNS)).toBe(30);
  });

  it('matches Mockup 05 weighted total for Team Nova (94.6)', () => {
    expect(
      calculateWeightedTotal({ arch: 95, ai: 96, uxigl: 94, demo: 93 }, COLUMNS),
    ).toBe(94.6);
  });
});

describe('rankSubmissions', () => {
  it('ranks descending with alphabetical tie-breaker without mutating input', () => {
    const input = [
      makeSubmission({ id: 's-1', teamName: 'Zeta', scores: { arch: 80, ai: 80, uxigl: 80, demo: 80 } }),
      makeSubmission({ id: 's-2', teamName: 'Beta', scores: { arch: 90, ai: 90, uxigl: 90, demo: 90 } }),
      makeSubmission({ id: 's-3', teamName: 'Alpha', scores: { arch: 90, ai: 90, uxigl: 90, demo: 90 } }),
    ];
    const snapshot = structuredClone(input);

    const ranked = rankSubmissions(input, COLUMNS);
    expect(ranked.map((r) => [r.rank, r.teamName])).toEqual([
      [1, 'Alpha'],
      [2, 'Beta'],
      [3, 'Zeta'],
    ]);
    expect(input).toEqual(snapshot);
  });
});

describe('canJuryScore', () => {
  it('blocks COI-flagged teams and allows non-COI teams', () => {
    expect(canJuryScore(makeSubmission({ isCoiBlockedForCurrentJury: true }))).toBe(false);
    expect(canJuryScore(makeSubmission({ isCoiBlockedForCurrentJury: false }))).toBe(true);
  });
});

describe('verifyCertificateCode', () => {
  const certs: readonly CertificateRecord[] = [
    {
      code: 'TRG-2027-8F3C',
      awardTitle: 'FIRST PLACE WINNER',
      eventTitle: 'TRUNCGIL HACKATHON 2027',
      recipientName: 'Team Nova',
      finalScore: 94.6,
      releaseTag: 'v1.4.0',
      shortSha: '8f3c2a1',
      issuedAtIso: '2027-02-14T20:00:00Z',
      verified: true,
    },
    {
      code: 'TRG-2027-REVOKED',
      awardTitle: 'PENDING',
      eventTitle: 'TRUNCGIL HACKATHON 2027',
      recipientName: 'Draft Team',
      finalScore: 0,
      releaseTag: 'v0.1.0',
      shortSha: '0000000',
      issuedAtIso: '2027-02-14T20:00:00Z',
      verified: false,
    },
  ];

  it('normalizes case/whitespace and rejects empty, missing, or unverified codes', () => {
    expect(verifyCertificateCode('  trg-2027-8f3c  ', certs)).toMatchObject({
      found: true,
      normalizedCode: 'TRG-2027-8F3C',
    });
    expect(verifyCertificateCode('   ', certs).found).toBe(false);
    expect(verifyCertificateCode('TRG-UNKNOWN', certs).found).toBe(false);
    expect(verifyCertificateCode('TRG-2027-REVOKED', certs).found).toBe(false);
  });
});

describe('buildTransparencySnapshot & GetTransparencyPortalDataUseCase', () => {
  it('loads mock data with Team Nova ranked #1 and valid certificate', () => {
    const data = new GetTransparencyPortalDataUseCase(
      new MockTransparencyPortalRepository(),
    ).execute();
    const snapshot = buildTransparencySnapshot(data, 'TRG-2027-8F3C');

    expect(snapshot.rankedSubmissions[0]).toMatchObject({
      rank: 1,
      teamName: 'Team Nova',
      totalScore: 94.6,
    });
    expect(snapshot.verificationResult.found).toBe(true);
  });
});
