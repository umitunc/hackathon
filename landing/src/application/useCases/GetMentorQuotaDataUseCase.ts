import {
  calculateQuotaSummary,
  checkMentorJuryCoi,
  reindexWaitlist,
  type CoiGuardCheck,
  type MentorProfile,
  type MentorQuotaData,
  type QuotaSummary,
  type TeamApplicationRecord,
} from '@domain/entities/MentorQuota';
import type { MentorQuotaRepository } from '@domain/ports/MentorQuotaRepository';

export interface MatchedMentorPair {
  readonly mentor: MentorProfile;
  readonly team: TeamApplicationRecord;
  readonly coiGuard: CoiGuardCheck;
}

export interface MentorQuotaSnapshot {
  readonly quotaSummary: QuotaSummary;
  readonly matchedPairs: readonly MatchedMentorPair[];
  readonly unassignedAcceptedTeams: readonly TeamApplicationRecord[];
  readonly waitlistQueue: readonly TeamApplicationRecord[];
  readonly rejectedTeams: readonly TeamApplicationRecord[];
  readonly availableMentors: readonly MentorProfile[];
  readonly coiBlockedCount: number;
}

export function buildMentorQuotaSnapshot(
  mentors: readonly MentorProfile[],
  teams: readonly TeamApplicationRecord[],
): MentorQuotaSnapshot {
  const indexedTeams = reindexWaitlist(teams);
  const acceptedTeams = indexedTeams.filter((team) => team.status === 'accepted');
  const waitlistQueue = indexedTeams.filter((team) => team.status === 'waitlisted');
  const rejectedTeams = indexedTeams.filter((team) => team.status === 'rejected');

  const assignedMentorIds = new Set<string>();
  const matchedPairs: MatchedMentorPair[] = [];
  const unassignedAcceptedTeams: TeamApplicationRecord[] = [];

  for (const team of acceptedTeams) {
    const mentor = team.mentorId
      ? mentors.find((item) => item.id === team.mentorId)
      : undefined;

    if (mentor && !assignedMentorIds.has(mentor.id)) {
      assignedMentorIds.add(mentor.id);
      matchedPairs.push({
        mentor,
        team,
        coiGuard: checkMentorJuryCoi(mentor, mentor.id, team.mentorId),
      });
    } else {
      unassignedAcceptedTeams.push(team);
    }
  }

  const availableMentors = mentors.filter(
    (mentor) => !assignedMentorIds.has(mentor.id),
  );

  return {
    quotaSummary: calculateQuotaSummary(acceptedTeams.length, mentors.length),
    matchedPairs,
    unassignedAcceptedTeams,
    waitlistQueue,
    rejectedTeams,
    availableMentors,
    coiBlockedCount: matchedPairs.filter((pair) => pair.coiGuard.blocked).length,
  };
}

export class GetMentorQuotaDataUseCase {
  constructor(private readonly repository: MentorQuotaRepository) {}

  execute(): MentorQuotaData {
    return this.repository.getQuotaData();
  }
}
