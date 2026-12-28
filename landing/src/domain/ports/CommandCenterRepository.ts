import type { DisconnectLogItem, TeamPresence } from '@domain/entities/CommandCenter';

export interface CommandCenterRepository {
  getTeams(): readonly TeamPresence[];
  getDisconnectLogs(): readonly DisconnectLogItem[];
}
