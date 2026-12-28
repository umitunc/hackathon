import { describe, expect, it } from 'vitest';
import {
  evaluateCommitValidity,
  type CutoffCommitRecord,
} from '@domain/entities/CutoffMonitor';
import {
  buildCutoffMonitorSnapshot,
  GetCutoffMonitorSnapshotUseCase,
} from '@application/useCases/GetCutoffMonitorSnapshotUseCase';
import { mockCutoffRepositories } from '@infrastructure/repositories/cutoffMonitorMockData';
import { MockCutoffMonitorRepository } from '@infrastructure/repositories/MockCutoffMonitorRepository';

const ENDS_AT_ISO = '2026-12-28T18:00:00Z';
const ENDS_AT_MS = Date.parse(ENDS_AT_ISO);

function makeCommit(
  overrides: Partial<CutoffCommitRecord> = {},
): CutoffCommitRecord {
  return {
    id: 'test-commit',
    sha: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    shortSha: 'aaaaaaa',
    message: 'feat: test commit',
    authorName: 'Test User',
    authorInitials: 'TU',
    committedAtIso: '2026-12-28T17:59:59Z',
    pushedAtIso: '2026-12-28T17:59:59Z',
    receivedAtIso: '2026-12-28T17:59:59Z',
    isRelease: false,
    ...overrides,
  };
}

describe('evaluateCommitValidity', () => {
  it('marks commits 1s before ends_at as valid', () => {
    const result = evaluateCommitValidity(makeCommit(), ENDS_AT_MS);
    expect(result).toEqual({ validity: 'valid', invalidReason: null });
  });

  it('marks commits exactly at ends_at as valid', () => {
    const result = evaluateCommitValidity(
      makeCommit({
        committedAtIso: ENDS_AT_ISO,
        pushedAtIso: ENDS_AT_ISO,
        receivedAtIso: ENDS_AT_ISO,
      }),
      ENDS_AT_MS,
    );
    expect(result).toEqual({ validity: 'valid', invalidReason: null });
  });

  it('marks commits 1s after ends_at as invalid', () => {
    const after = '2026-12-28T18:00:01Z';
    const result = evaluateCommitValidity(
      makeCommit({
        committedAtIso: after,
        pushedAtIso: after,
        receivedAtIso: after,
      }),
      ENDS_AT_MS,
    );
    expect(result).toEqual({
      validity: 'invalid',
      invalidReason: 'post_deadline_commit',
    });
  });

  it('flags backdated commits where committed_at < ends_at but pushed_at > ends_at', () => {
    const result = evaluateCommitValidity(
      makeCommit({
        committedAtIso: '2026-12-28T17:55:00Z',
        pushedAtIso: '2026-12-28T18:00:05Z',
        receivedAtIso: '2026-12-28T18:00:06Z',
      }),
      ENDS_AT_MS,
    );
    expect(result).toEqual({
      validity: 'invalid',
      invalidReason: 'post_deadline_push',
    });
  });

  it('handles UTC+3 offsets accurately against UTC ends_at', () => {
    const result = evaluateCommitValidity(
      makeCommit({
        committedAtIso: '2026-12-28T20:59:59+03:00',
        pushedAtIso: '2026-12-28T21:00:00+03:00',
        receivedAtIso: '2026-12-28T21:00:00+03:00',
      }),
      ENDS_AT_MS,
    );
    expect(result.validity).toBe('valid');
  });
});

describe('GetCutoffMonitorSnapshotUseCase', () => {
  it('locks the latest valid release and skips post-deadline releases', () => {
    const useCase = new GetCutoffMonitorSnapshotUseCase(
      new MockCutoffMonitorRepository(),
    );

    const nova = useCase.execute('repo-team-nova');
    expect(nova?.lockedRelease?.label).toBe('v1.4.0');
    expect(nova?.lockedRelease?.shortSha).toBe('8f3c2a1');
    expect(nova?.validCount).toBe(8);
    expect(nova?.invalidCount).toBe(3);

    const eduPulse = useCase.execute('repo-edupulse');
    expect(eduPulse?.lockedRelease?.label).toBe('v0.9.2');
    expect(eduPulse?.invalidCount).toBe(1);
  });

  it('filters ledger commits without altering timeline or counts', () => {
    const repo = mockCutoffRepositories[0];
    const invalidOnly = buildCutoffMonitorSnapshot(
      repo,
      mockCutoffRepositories,
      'invalid',
    );
    expect(invalidOnly.ledgerCommits).toHaveLength(3);
    expect(invalidOnly.ledgerCommits.every((c) => c.validity === 'invalid')).toBe(
      true,
    );
    expect(invalidOnly.timelineCommits).toHaveLength(repo.commits.length);
    expect(invalidOnly.validCount).toBe(8);
  });

  it('sums valid contributor activity percentages to 100%', () => {
    const useCase = new GetCutoffMonitorSnapshotUseCase(
      new MockCutoffMonitorRepository(),
    );
    const snapshot = useCase.execute('repo-team-nova');
    const totalPct =
      snapshot?.contributors.reduce((sum, item) => sum + item.percentage, 0) ?? 0;
    expect(totalPct).toBe(100);
    expect(snapshot?.contributors[0].name).toBe('Elena K.');
  });
});
