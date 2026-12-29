import type { CutoffRepositoryInfo } from '@domain/entities/CutoffMonitor';

export interface CutoffMonitorRepository {
  getRepositories(): readonly CutoffRepositoryInfo[];
}
