import {
  evaluateCommitValidity,
  type ContributorActivityItem,
  type ContributorTone,
  type CutoffCommitFilter,
  type CutoffMonitorSnapshot,
  type CutoffRepositoryInfo,
  type EvaluatedCommitRecord,
  type LockedReleaseSnapshot,
} from '@domain/entities/CutoffMonitor';
import type { CutoffMonitorRepository } from '@domain/ports/CutoffMonitorRepository';

const CONTRIBUTOR_TONES: readonly ContributorTone[] = [
  'cyan',
  'cobalt',
  'amber',
  'teal',
];

function toTimelinePct(timestampMs: number, startMs: number, endMs: number): number {
  const span = Math.max(endMs - startMs, 1);
  const raw = ((timestampMs - startMs) / span) * 100;
  return Math.max(2, Math.min(98, raw));
}

function selectLockedRelease(
  validCommits: readonly EvaluatedCommitRecord[],
): LockedReleaseSnapshot | null {
  if (validCommits.length === 0) return null;

  const validReleases = validCommits.filter(
    (commit) => commit.isRelease && commit.releaseTag,
  );
  const target =
    validReleases.length > 0
      ? validReleases[validReleases.length - 1]
      : validCommits[validCommits.length - 1];

  return {
    label: target.releaseTag ?? target.shortSha,
    sha: target.sha,
    shortSha: target.shortSha,
    isReleaseTag: Boolean(target.isRelease && target.releaseTag),
    lockedAtIso: target.pushedAtIso,
  };
}

function buildContributors(
  validCommits: readonly EvaluatedCommitRecord[],
): ContributorActivityItem[] {
  if (validCommits.length === 0) return [];

  const counts = new Map<string, { initials: string; count: number }>();
  for (const commit of validCommits) {
    const existing = counts.get(commit.authorName);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(commit.authorName, {
        initials: commit.authorInitials,
        count: 1,
      });
    }
  }

  const total = validCommits.length;
  const sorted = [...counts.entries()].sort((a, b) => b[1].count - a[1].count);

  let allocated = 0;
  return sorted.map(([name, info], index) => {
    const isLast = index === sorted.length - 1;
    const rawPct = Math.round((info.count / total) * 100);
    const percentage = isLast ? Math.max(0, 100 - allocated) : rawPct;
    allocated += percentage;

    return {
      name,
      initials: info.initials,
      commitCount: info.count,
      percentage,
      tone: CONTRIBUTOR_TONES[index % CONTRIBUTOR_TONES.length],
    };
  });
}

export function buildCutoffMonitorSnapshot(
  repository: CutoffRepositoryInfo,
  repositories: readonly CutoffRepositoryInfo[],
  filter: CutoffCommitFilter = 'all',
): CutoffMonitorSnapshot {
  const startMs = Date.parse(repository.windowStartIso);
  const endsAtMs = Date.parse(repository.endsAtIso);
  const endMs = Date.parse(repository.windowEndIso);

  const timelineCommits: EvaluatedCommitRecord[] = [...repository.commits]
    .sort((a, b) => Date.parse(a.pushedAtIso) - Date.parse(b.pushedAtIso))
    .map((commit) => {
      const { validity, invalidReason } = evaluateCommitValidity(commit, endsAtMs);
      return {
        ...commit,
        validity,
        invalidReason,
        timelinePositionPct: toTimelinePct(
          Date.parse(commit.pushedAtIso),
          startMs,
          endMs,
        ),
      };
    });

  const validCommits = timelineCommits.filter((commit) => commit.validity === 'valid');
  const invalidCommits = timelineCommits.filter(
    (commit) => commit.validity === 'invalid',
  );

  const ledgerCommits =
    filter === 'all'
      ? timelineCommits
      : filter === 'valid'
        ? validCommits
        : invalidCommits;

  return {
    repository,
    repositories: repositories.map((item) => ({
      id: item.id,
      teamName: item.teamName,
      repoUrl: item.repoUrl,
    })),
    cutoffPositionPct: toTimelinePct(endsAtMs, startMs, endMs),
    lockedRelease: selectLockedRelease(validCommits),
    timelineCommits,
    ledgerCommits,
    contributors: buildContributors(validCommits),
    validCount: validCommits.length,
    invalidCount: invalidCommits.length,
  };
}

export class GetCutoffMonitorSnapshotUseCase {
  constructor(private readonly repository: CutoffMonitorRepository) {}

  execute(
    repoId?: string,
    filter: CutoffCommitFilter = 'all',
  ): CutoffMonitorSnapshot | null {
    const repositories = this.repository.getRepositories();
    if (repositories.length === 0) return null;

    const selected =
      repositories.find((item) => item.id === repoId) ?? repositories[0];
    return buildCutoffMonitorSnapshot(selected, repositories, filter);
  }
}
