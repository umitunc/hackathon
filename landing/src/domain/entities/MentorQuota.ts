export type HackathonEventMode = 'physical' | 'remote' | 'hybrid';

export type TeamApplicationStatus = 'accepted' | 'waitlisted' | 'rejected';

export interface EventShowcaseInfo {
  readonly slug: string;
  readonly title: string;
  readonly hostDomain: string;
  readonly mode: HackathonEventMode;
  readonly startsAtIso: string;
  readonly endsAtIso: string;
  readonly venueLabel: string;
  readonly prizePool: string;
  readonly tracks: readonly string[];
  readonly approvedMentorsCount: number;
  readonly totalAcceptedBaseline: number;
}

export interface MentorProfile {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly specialty: string;
  readonly isAlsoJury: boolean;
}

export interface TeamApplicationRecord {
  readonly id: string;
  readonly name: string;
  readonly track: string;
  readonly status: TeamApplicationStatus;
  readonly mentorId: string | null;
  readonly waitlistPosition: number | null;
  readonly checkInNote: string;
}

export interface QrCheckInPass {
  readonly code: string;
  readonly participantName: string;
  readonly teamName: string;
  readonly hall: string;
  readonly seat: string;
  readonly verified: boolean;
  readonly verifiedAtUtc: string | null;
}

export interface MentorQuotaData {
  readonly event: EventShowcaseInfo;
  readonly mentors: readonly MentorProfile[];
  readonly teams: readonly TeamApplicationRecord[];
  readonly qrPasses: readonly QrCheckInPass[];
}

export interface QuotaSummary {
  readonly acceptedCount: number;
  readonly approvedMentorsCount: number;
  readonly availableSlots: number;
  readonly fillPercentage: number;
  readonly isFull: boolean;
}

export interface CoiGuardCheck {
  readonly blocked: boolean;
  readonly reason: 'mentor_is_jury' | null;
}

/**
 * Enforces the 1:1 mentor quota rule: accepted_teams <= approved_mentors.
 */
export function calculateQuotaSummary(
  acceptedCount: number,
  approvedMentorsCount: number,
): QuotaSummary {
  const safeAccepted = Math.max(0, Math.floor(acceptedCount));
  const safeMentors = Math.max(0, Math.floor(approvedMentorsCount));
  const availableSlots = Math.max(0, safeMentors - safeAccepted);
  const fillPercentage =
    safeMentors === 0
      ? 100
      : Math.min(100, Math.round((safeAccepted / safeMentors) * 100));

  return {
    acceptedCount: safeAccepted,
    approvedMentorsCount: safeMentors,
    availableSlots,
    fillPercentage,
    isFull: safeAccepted >= safeMentors,
  };
}

/**
 * Decides whether a screening acceptance succeeds or automatically queues as waitlisted.
 */
export function decideApplicationStatus(
  summary: QuotaSummary,
): TeamApplicationStatus {
  return summary.isFull ? 'waitlisted' : 'accepted';
}

/**
 * Re-indexes waitlisted teams sequentially starting from position #1.
 */
export function reindexWaitlist(
  teams: readonly TeamApplicationRecord[],
): TeamApplicationRecord[] {
  let position = 1;
  return teams.map((team) => {
    if (team.status !== 'waitlisted') {
      return { ...team, waitlistPosition: null };
    }
    const assigned = position;
    position += 1;
    return { ...team, waitlistPosition: assigned, mentorId: null };
  });
}

/**
 * Automatic COI guard: if a mentor is also a jury member in the same event,
 * scoring their 1:1 assigned team is blocked.
 */
export function checkMentorJuryCoi(
  mentor: MentorProfile | undefined,
  juryUserId: string,
  assignedMentorId: string | null,
): CoiGuardCheck {
  if (!mentor || !assignedMentorId) {
    return { blocked: false, reason: null };
  }
  if (mentor.isAlsoJury && mentor.id === juryUserId && assignedMentorId === mentor.id) {
    return { blocked: true, reason: 'mentor_is_jury' };
  }
  return { blocked: false, reason: null };
}

/**
 * Pure QR check-in verification: idempotent if already verified.
 */
export function verifyQrPass(
  pass: QrCheckInPass,
  nowUtcLabel: string,
): QrCheckInPass {
  if (pass.verified) return pass;
  return {
    ...pass,
    verified: true,
    verifiedAtUtc: nowUtcLabel,
  };
}
