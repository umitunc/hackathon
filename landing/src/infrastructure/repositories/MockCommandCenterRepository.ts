import type { DisconnectLogItem, TeamPresence } from '@domain/entities/CommandCenter';
import type { CommandCenterRepository } from '@domain/ports/CommandCenterRepository';
import {
  mockDisconnectLogs,
  mockTeams,
} from '@infrastructure/repositories/commandCenterMockData';

export class MockCommandCenterRepository implements CommandCenterRepository {
  getTeams(): readonly TeamPresence[] {
    return mockTeams;
  }

  getDisconnectLogs(): readonly DisconnectLogItem[] {
    return mockDisconnectLogs;
  }
}
