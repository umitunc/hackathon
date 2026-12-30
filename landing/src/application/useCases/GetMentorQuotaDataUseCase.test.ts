import { describe, expect, it } from 'vitest';
import {
  calculateQuotaSummary,
  checkMentorJuryCoi,
  decideApplicationStatus,
  reindexWaitlist,
  verifyQrPass,
  type MentorProfile,
  type QrCheckInPass,
  type TeamApplicationRecord,
} from '@domain/entities/MentorQuota';
import {
  buildMentorQuotaSnapshot,
  GetMentorQuotaDataUseCase,
} from '@application/useCases/GetMentorQuotaDataUseCase';
import { MockMentorQuotaRepository } from '@infrastructure/repositories/MockMentorQuotaRepository';

function makeMentor(overrides: Partial<MentorProfile> = {}): MentorProfile {
  return {
    id: 'm-1',
    name: 'Test Mentor',
    initials: 'TM',
    specialty: 'AI Systems',
    isAlsoJury: false,
    ...overrides,
  };
}

function makeTeam(
  overrides: Partial<TeamApplicationRecord> = {},
): TeamApplicationRecord {
  return {
    id: 't-1',
    name: 'Test Team',
    track: 'AI Systems',
    status: 'accepted',
    mentorId: 'm-1',
    waitlistPosition: null,
    checkInNote: '',
    ...overrides,
  };
}

describe('calculateQuotaSummary & decideApplicationStatus', () => {
  it('allows acceptance when accepted_teams < approved_mentors', () => {
    const summary = calculateQuotaSummary(3, 4);
    expect(summary).toEqual({
      acceptedCount: 3,
      approvedMentorsCount: 4,
      availableSlots: 1,
      fillPercentage: 75,
      isFull: false,
    });
    expect(decideApplicationStatus(summary)).toBe('accepted');
  });

  it('auto-waitlists when quota is full or mentors count is 0', () => {
    const full = calculateQuotaSummary(4, 4);
    expect(full.isFull).toBe(true);
    expect(full.availableSlots).toBe(0);
    expect(decideApplicationStatus(full)).toBe('waitlisted');

    const zeroMentors = calculateQuotaSummary(0, 0);
    expect(zeroMentors.fillPercentage).toBe(100);
    expect(zeroMentors.isFull).toBe(true);
    expect(decideApplicationStatus(zeroMentors)).toBe('waitlisted');
  });

  it('clamps negative counts safely to 0', () => {
    expect(calculateQuotaSummary(-2, -1)).toEqual({
      acceptedCount: 0,
      approvedMentorsCount: 0,
      availableSlots: 0,
      fillPercentage: 100,
      isFull: true,
    });
  });
});

describe('reindexWaitlist', () => {
  it('re-indexes waitlisted teams sequentially and clears mentorId immutably', () => {
    const input: TeamApplicationRecord[] = [
      makeTeam({ id: 't-1', status: 'accepted', waitlistPosition: 5, mentorId: 'm-1' }),
      makeTeam({ id: 't-2', status: 'waitlisted', waitlistPosition: 2, mentorId: 'm-2' }),
      makeTeam({ id: 't-3', status: 'rejected', waitlistPosition: 3, mentorId: null }),
      makeTeam({ id: 't-4', status: 'waitlisted', waitlistPosition: 9, mentorId: null }),
    ];
    const snapshot = structuredClone(input);

    const result = reindexWaitlist(input);

    expect(result[0].waitlistPosition).toBeNull();
    expect(result[1]).toMatchObject({ waitlistPosition: 1, mentorId: null });
    expect(result[2].waitlistPosition).toBeNull();
    expect(result[3]).toMatchObject({ waitlistPosition: 2, mentorId: null });
    expect(input).toEqual(snapshot);
  });
});

describe('checkMentorJuryCoi', () => {
  it('blocks scoring when mentor is also jury for their own assigned team', () => {
    const dualRole = makeMentor({ id: 'm-1', isAlsoJury: true });
    expect(checkMentorJuryCoi(dualRole, 'm-1', 'm-1')).toEqual({
      blocked: true,
      reason: 'mentor_is_jury',
    });
  });

  it('allows scoring when mentor is not jury or evaluating another team', () => {
    const dualRole = makeMentor({ id: 'm-1', isAlsoJury: true });
    const mentorOnly = makeMentor({ id: 'm-2', isAlsoJury: false });

    expect(checkMentorJuryCoi(dualRole, 'm-1', 'm-2')).toEqual({
      blocked: false,
      reason: null,
    });
    expect(checkMentorJuryCoi(mentorOnly, 'm-2', 'm-2')).toEqual({
      blocked: false,
      reason: null,
    });
  });
});

describe('verifyQrPass', () => {
  it('verifies unverified pass and stays idempotent on repeat scans', () => {
    const unverified: QrCheckInPass = {
      code: 'TH-1000',
      participantName: 'Ada',
      teamName: 'Team A',
      hall: 'HALL A',
      seat: 'A-1',
      verified: false,
      verifiedAtUtc: null,
    };

    const first = verifyQrPass(unverified, '09:15 UTC');
    expect(first).toMatchObject({ verified: true, verifiedAtUtc: '09:15 UTC' });

    const second = verifyQrPass(first, '10:30 UTC');
    expect(second.verifiedAtUtc).toBe('09:15 UTC');
  });
});

describe('buildMentorQuotaSnapshot & GetMentorQuotaDataUseCase', () => {
  it('builds 1:1 matched pairs, prevents duplicate mentor assignment, and counts COI', () => {
    const mentors = [
      makeMentor({ id: 'm-1', isAlsoJury: true }),
      makeMentor({ id: 'm-2', isAlsoJury: false }),
    ];
    const teams = [
      makeTeam({ id: 't-1', mentorId: 'm-1', status: 'accepted' }),
      makeTeam({ id: 't-2', mentorId: 'm-1', status: 'accepted' }),
      makeTeam({ id: 't-3', mentorId: null, status: 'waitlisted' }),
    ];

    const snapshot = buildMentorQuotaSnapshot(mentors, teams);
    expect(snapshot.matchedPairs).toHaveLength(1);
    expect(snapshot.unassignedAcceptedTeams.map((t) => t.id)).toEqual(['t-2']);
    expect(snapshot.availableMentors.map((m) => m.id)).toEqual(['m-2']);
    expect(snapshot.waitlistQueue).toHaveLength(1);
    expect(snapshot.coiBlockedCount).toBe(1);
  });

  it('loads repository mock data cleanly with full quota and 2 waitlisted teams', () => {
    const data = new GetMentorQuotaDataUseCase(
      new MockMentorQuotaRepository(),
    ).execute();
    const snapshot = buildMentorQuotaSnapshot(data.mentors, data.teams);

    expect(snapshot.quotaSummary.isFull).toBe(true);
    expect(snapshot.matchedPairs).toHaveLength(4);
    expect(snapshot.waitlistQueue).toHaveLength(2);
    expect(snapshot.coiBlockedCount).toBe(1);
  });
});
