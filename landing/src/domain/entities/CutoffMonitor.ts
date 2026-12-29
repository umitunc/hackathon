export type CommitValidityStatus = 'valid' | 'invalid';

export type CommitInvalidReason =
  | 'post_deadline_commit'
  | 'post_deadline_push'
  | 'post_deadline_received';

export type CutoffCommitFilter = 'all' | 'valid' | 'invalid';

export type ContributorTone = 'cyan' | 'cobalt' | 'amber' | 'teal';

export interface CutoffCommitRecord {
  readonly id: string;
  readonly sha: string;
  readonly shortSha: string;
  readonly message: string;
  readonly authorName: string;
  readonly authorInitials: string;
  readonly committedAtIso: string;
  readonly pushedAtIso: string;
  readonly receivedAtIso: string;
  readonly isRelease: boolean;
  readonly releaseTag?: string;
}

export interface CutoffRepositoryInfo {
  readonly id: string;
  readonly repoUrl: string;
  readonly teamName: string;
  readonly defaultBranch: string;
  readonly hackathonTitle: string;
  readonly windowStartIso: string;
  readonly endsAtIso: string;
  readonly windowEndIso: string;
  readonly webhookVerified: boolean;
  readonly commits: readonly CutoffCommitRecord[];
}

export interface EvaluatedCommitRecord extends CutoffCommitRecord {
  readonly validity: CommitValidityStatus;
  readonly invalidReason: CommitInvalidReason | null;
  readonly timelinePositionPct: number;
}

export interface LockedReleaseSnapshot {
  readonly label: string;
  readonly sha: string;
  readonly shortSha: string;
  readonly isReleaseTag: boolean;
  readonly lockedAtIso: string;
}

export interface ContributorActivityItem {
  readonly name: string;
  readonly initials: string;
  readonly commitCount: number;
  readonly percentage: number;
  readonly tone: ContributorTone;
}

export interface CutoffRepoOption {
  readonly id: string;
  readonly teamName: string;
  readonly repoUrl: string;
}

export interface CutoffMonitorSnapshot {
  readonly repository: CutoffRepositoryInfo;
  readonly repositories: readonly CutoffRepoOption[];
  readonly cutoffPositionPct: number;
  readonly lockedRelease: LockedReleaseSnapshot | null;
  readonly timelineCommits: readonly EvaluatedCommitRecord[];
  readonly ledgerCommits: readonly EvaluatedCommitRecord[];
  readonly contributors: readonly ContributorActivityItem[];
  readonly validCount: number;
  readonly invalidCount: number;
}

/**
 * Pure hard-cutoff rule: guards against local clock backdating by requiring
 * committed_at, pushed_at, and received_at to all be <= ends_at in UTC.
 */
export function evaluateCommitValidity(
  commit: CutoffCommitRecord,
  endsAtMs: number,
): { readonly validity: CommitValidityStatus; readonly invalidReason: CommitInvalidReason | null } {
  const committedMs = Date.parse(commit.committedAtIso);
  const pushedMs = Date.parse(commit.pushedAtIso);
  const receivedMs = Date.parse(commit.receivedAtIso);

  if (committedMs > endsAtMs) {
    return { validity: 'invalid', invalidReason: 'post_deadline_commit' };
  }
  if (pushedMs > endsAtMs) {
    return { validity: 'invalid', invalidReason: 'post_deadline_push' };
  }
  if (receivedMs > endsAtMs) {
    return { validity: 'invalid', invalidReason: 'post_deadline_received' };
  }
  return { validity: 'valid', invalidReason: null };
}
