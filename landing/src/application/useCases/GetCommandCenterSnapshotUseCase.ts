import type {
  CommandCenterSnapshot,
  CommandCenterSnapshotScope,
  DisconnectLogItem,
  MentorOption,
  TeamPresence,
} from '@domain/entities/CommandCenter';
import type { CommandCenterRepository } from '@domain/ports/CommandCenterRepository';

export function getCommandCenterSnapshot(
  scope: CommandCenterSnapshotScope,
  teams: readonly TeamPresence[],
): TeamPresence[] {
  const filteredTeams =
    scope.role === 'admin'
      ? teams
      : teams.filter((team) => team.mentorId === scope.mentorId);

  return filteredTeams.map((team) => ({
    ...team,
    participants: [...team.participants].sort(
      (a, b) => b.activeMinutes - a.activeMinutes,
    ),
  }));
}

function collectMentors(teams: readonly TeamPresence[]): MentorOption[] {
  const seen = new Set<string>();
  const mentors: MentorOption[] = [];

  for (const team of teams) {
    if (!seen.has(team.mentorId)) {
      seen.add(team.mentorId);
      mentors.push({ id: team.mentorId, name: team.mentorName });
    }
  }

  return mentors;
}

function filterLogsByTeams(
  logs: readonly DisconnectLogItem[],
  teams: readonly TeamPresence[],
): DisconnectLogItem[] {
  const visibleTeamIds = new Set(teams.map((team) => team.id));
  return logs.filter((log) => visibleTeamIds.has(log.teamId));
}

export class GetCommandCenterSnapshotUseCase {
  constructor(private readonly repository: CommandCenterRepository) {}

  execute(scope: CommandCenterSnapshotScope): CommandCenterSnapshot {
    const allTeams = this.repository.getTeams();
    const teams = getCommandCenterSnapshot(scope, allTeams);
    const disconnectLogs = filterLogsByTeams(
      this.repository.getDisconnectLogs(),
      teams,
    );

    return {
      teams,
      disconnectLogs,
      mentors: collectMentors(allTeams),
    };
  }
}
