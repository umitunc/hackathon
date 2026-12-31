export interface RubricWeightColumn {
  readonly id: string;
  readonly shortLabel: string;
  readonly label: string;
  readonly weight: number;
  readonly accent: 'cobalt' | 'cyan' | 'amber' | 'gold';
}

export interface AuditedSubmission {
  readonly id: string;
  readonly teamName: string;
  readonly track: string;
  readonly releaseTag: string;
  readonly shortSha: string;
  readonly mentorName: string;
  readonly scores: Readonly<Record<string, number>>;
  readonly juryComment: string;
  readonly isCoiBlockedForCurrentJury: boolean;
}

export interface RankedSubmission extends AuditedSubmission {
  readonly rank: number;
  readonly totalScore: number;
}

export interface CertificateRecord {
  readonly code: string;
  readonly awardTitle: string;
  readonly eventTitle: string;
  readonly recipientName: string;
  readonly finalScore: number;
  readonly releaseTag: string;
  readonly shortSha: string;
  readonly issuedAtIso: string;
  readonly verified: boolean;
}

export interface TransparencyPortalData {
  readonly portalUrl: string;
  readonly activeJuryLabel: string;
  readonly rubricColumns: readonly RubricWeightColumn[];
  readonly submissions: readonly AuditedSubmission[];
  readonly certificates: readonly CertificateRecord[];
}

export interface CertificateVerificationResult {
  readonly found: boolean;
  readonly normalizedCode: string;
  readonly certificate: CertificateRecord | null;
}

export function clampScore(rawValue: number): number {
  if (!Number.isFinite(rawValue)) return 0;
  return Math.max(0, Math.min(100, Math.round(rawValue)));
}

/**
 * Computes weighted total (0–100) rounded to 1 decimal place.
 */
export function calculateWeightedTotal(
  scores: Readonly<Record<string, number>>,
  columns: readonly RubricWeightColumn[],
): number {
  const totalWeight = columns.reduce((sum, col) => sum + col.weight, 0);
  if (totalWeight <= 0) return 0;

  const weighted = columns.reduce((sum, col) => {
    const score = clampScore(scores[col.id] ?? 0);
    return sum + score * (col.weight / totalWeight);
  }, 0);

  return Math.round(weighted * 10) / 10;
}

/**
 * Ranks submissions descending by weighted total without mutating inputs.
 */
export function rankSubmissions(
  submissions: readonly AuditedSubmission[],
  columns: readonly RubricWeightColumn[],
): RankedSubmission[] {
  const scored = submissions.map((submission) => ({
    ...submission,
    totalScore: calculateWeightedTotal(submission.scores, columns),
  }));

  scored.sort(
    (a, b) =>
      b.totalScore - a.totalScore || a.teamName.localeCompare(b.teamName),
  );

  return scored.map((item, index) => ({
    ...item,
    rank: index + 1,
  }));
}

/**
 * Enforces automatic COI block for the active jury member.
 */
export function canJuryScore(submission: AuditedSubmission): boolean {
  return !submission.isCoiBlockedForCurrentJury;
}

/**
 * Case-insensitive, whitespace-trimmed lookup for /verify/{code} certificates.
 */
export function verifyCertificateCode(
  rawCode: string,
  certificates: readonly CertificateRecord[],
): CertificateVerificationResult {
  const normalizedCode = rawCode.trim().toUpperCase();
  if (!normalizedCode) {
    return { found: false, normalizedCode, certificate: null };
  }

  const found =
    certificates.find(
      (item) => item.code.trim().toUpperCase() === normalizedCode,
    ) ?? null;

  return {
    found: found !== null && found.verified,
    normalizedCode,
    certificate: found,
  };
}
