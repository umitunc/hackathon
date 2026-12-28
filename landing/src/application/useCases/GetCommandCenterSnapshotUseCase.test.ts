import { describe, expect, it } from 'vitest';
import type { TeamPresence } from '@domain/entities/CommandCenter';
import {
  getCommandCenterSnapshot,
  GetCommandCenterSnapshotUseCase,
} from '@application/useCases/GetCommandCenterSnapshotUseCase';
import { mockTeams } from '@infrastructure/repositories/commandCenterMockData';
import { MockCommandCenterRepository } from '@infrastructure/repositories/MockCommandCenterRepository';

const tiedMinutesFixture: readonly TeamPresence[] = [
  {
    id: 'team-tie',
    name: 'TieTeam',
    track: 'AI',
    mentorId: 'mentor-99',
    mentorName: 'Mentor Tie',
    participants: [
      {
        id: 'p-1',
        name: 'First',
        role: 'Backend',
        status: 'active',
        activeMinutes: 50,
        lastSeenIso: '2026-12-25T19:00:00Z',
      },
      {
        id: 'p-2',
        name: 'Second',
        role: 'Frontend',
        status: 'online',
        activeMinutes: 50,
        lastSeenIso: '2026-12-25T19:01:00Z',
      },
      {
        id: 'p-3',
        name: 'Third',
        role: 'ML',
        status: 'idle',
        activeMinutes: 90,
        lastSeenIso: '2026-12-25T19:02:00Z',
      },
    ],
  },
];

describe('getCommandCenterSnapshot', () => {
  it('returns all teams for admin scope', () => {
    const result = getCommandCenterSnapshot({ role: 'admin' }, mockTeams);
    expect(result).toHaveLength(mockTeams.length);
  });

  it('filters teams to the assigned mentor scope', () => {
    const result = getCommandCenterSnapshot(
      { role: 'mentor', mentorId: 'mentor-1' },
      mockTeams,
    );
    expect(result).toHaveLength(1);
    expect(result.every((team) => team.mentorId === 'mentor-1')).toBe(true);
  });

  it('sorts participants descending by activeMinutes', () => {
    const [team] = getCommandCenterSnapshot(
      { role: 'mentor', mentorId: 'mentor-3' },
      mockTeams,
    );
    expect(
      team.participants.every(
        (participant, index, arr) =>
          index === 0 || participant.activeMinutes <= arr[index - 1].activeMinutes,
      ),
    ).toBe(true);
  });

  it('preserves tied participants with equal activeMinutes', () => {
    const [team] = getCommandCenterSnapshot(
      { role: 'mentor', mentorId: 'mentor-99' },
      tiedMinutesFixture,
    );
    expect(team.participants.map((participant) => participant.id)).toEqual([
      'p-3',
      'p-1',
      'p-2',
    ]);
  });

  it('returns empty array when no team matches mentorId', () => {
    const result = getCommandCenterSnapshot(
      { role: 'mentor', mentorId: 'mentor-unknown' },
      mockTeams,
    );
    expect(result).toEqual([]);
  });

  it('does not mutate input teams or nested participants', () => {
    const original = structuredClone(mockTeams);
    const input = structuredClone(mockTeams);
    getCommandCenterSnapshot({ role: 'admin' }, input);
    expect(input).toEqual(original);
  });
});

describe('GetCommandCenterSnapshotUseCase', () => {
  it('scopes disconnect logs to visible teams and lists mentors', () => {
    const useCase = new GetCommandCenterSnapshotUseCase(
      new MockCommandCenterRepository(),
    );

    const adminView = useCase.execute({ role: 'admin' });
    expect(adminView.teams).toHaveLength(3);
    expect(adminView.disconnectLogs).toHaveLength(3);
    expect(adminView.mentors).toHaveLength(3);

    const mentorView = useCase.execute({ role: 'mentor', mentorId: 'mentor-2' });
    expect(mentorView.teams.map((team) => team.id)).toEqual(['team-2']);
    expect(mentorView.disconnectLogs.every((log) => log.teamId === 'team-2')).toBe(
      true,
    );
    expect(mentorView.mentors).toHaveLength(3);
  });
});
