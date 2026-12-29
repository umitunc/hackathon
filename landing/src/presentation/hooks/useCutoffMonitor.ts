import { useMemo, useState } from 'react';
import type {
  CutoffCommitFilter,
  CutoffMonitorSnapshot,
} from '@domain/entities/CutoffMonitor';
import { container } from '@infrastructure/di/container';

export interface UseCutoffMonitorResult {
  readonly repoId: string;
  readonly filter: CutoffCommitFilter;
  readonly snapshot: CutoffMonitorSnapshot | null;
  readonly setRepoId: (nextRepoId: string) => void;
  readonly setFilter: (nextFilter: CutoffCommitFilter) => void;
}

export function useCutoffMonitor(): UseCutoffMonitorResult {
  const [repoId, setRepoId] = useState<string>('repo-team-nova');
  const [filter, setFilter] = useState<CutoffCommitFilter>('all');

  const snapshot = useMemo(
    () => container.getCutoffMonitorSnapshot.execute(repoId, filter),
    [repoId, filter],
  );

  return { repoId, filter, snapshot, setRepoId, setFilter };
}
