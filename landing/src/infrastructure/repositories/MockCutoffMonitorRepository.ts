import type { CutoffRepositoryInfo } from '@domain/entities/CutoffMonitor';
import type { CutoffMonitorRepository } from '@domain/ports/CutoffMonitorRepository';
import { mockCutoffRepositories } from '@infrastructure/repositories/cutoffMonitorMockData';

export class MockCutoffMonitorRepository implements CutoffMonitorRepository {
  getRepositories(): readonly CutoffRepositoryInfo[] {
    return mockCutoffRepositories;
  }
}
