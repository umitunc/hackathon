import { useMemo, useState } from 'react';
import {
  decideApplicationStatus,
  verifyQrPass,
  type EventShowcaseInfo,
  type MentorProfile,
  type QrCheckInPass,
  type TeamApplicationRecord,
} from '@domain/entities/MentorQuota';
import {
  buildMentorQuotaSnapshot,
  type MentorQuotaSnapshot,
} from '@application/useCases/GetMentorQuotaDataUseCase';
import { container } from '@infrastructure/di/container';

export type ScreeningNoticeKind = 'waitlist_full' | 'accepted_matched' | 'rejected' | null;

export interface UseMentorQuotaResult {
  readonly event: EventShowcaseInfo;
  readonly mentors: readonly MentorProfile[];
  readonly snapshot: MentorQuotaSnapshot;
  readonly qrPasses: readonly QrCheckInPass[];
  readonly activePassCode: string;
  readonly activeNoteTeamId: string | null;
  readonly screeningNotice: ScreeningNoticeKind;
  readonly setActivePassCode: (code: string) => void;
  readonly toggleNoteEditor: (teamId: string) => void;
  readonly saveCheckInNote: (teamId: string, note: string) => void;
  readonly acceptOrWaitlist: (teamId: string) => void;
  readonly rejectTeam: (teamId: string) => void;
  readonly verifyPass: (code: string) => void;
  readonly resetDemo: () => void;
}

export function useMentorQuota(): UseMentorQuotaResult {
  const initialData = useMemo(() => container.getMentorQuotaData.execute(), []);
  const [teams, setTeams] = useState<readonly TeamApplicationRecord[]>(
    initialData.teams,
  );
  const [qrPasses, setQrPasses] = useState<readonly QrCheckInPass[]>(
    initialData.qrPasses,
  );
  const [activePassCode, setActivePassCode] = useState<string>(
    initialData.qrPasses[0]?.code ?? '',
  );
  const [activeNoteTeamId, setActiveNoteTeamId] = useState<string | null>(null);
  const [screeningNotice, setScreeningNotice] =
    useState<ScreeningNoticeKind>(null);

  const snapshot = useMemo(
    () => buildMentorQuotaSnapshot(initialData.mentors, teams),
    [initialData.mentors, teams],
  );

  function toggleNoteEditor(teamId: string) {
    setActiveNoteTeamId((prev) => (prev === teamId ? null : teamId));
  }

  function saveCheckInNote(teamId: string, note: string) {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId ? { ...team, checkInNote: note } : team,
      ),
    );
    setActiveNoteTeamId(null);
  }

  function acceptOrWaitlist(teamId: string) {
    const decision = decideApplicationStatus(snapshot.quotaSummary);
    if (decision === 'waitlisted') {
      setScreeningNotice('waitlist_full');
      return;
    }

    const freeMentor = snapshot.availableMentors[0];
    if (!freeMentor) {
      setScreeningNotice('waitlist_full');
      return;
    }

    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? {
              ...team,
              status: 'accepted',
              mentorId: freeMentor.id,
              waitlistPosition: null,
            }
          : team,
      ),
    );
    setScreeningNotice('accepted_matched');
  }

  function rejectTeam(teamId: string) {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? { ...team, status: 'rejected', mentorId: null, waitlistPosition: null }
          : team,
      ),
    );
    if (activeNoteTeamId === teamId) setActiveNoteTeamId(null);
    setScreeningNotice('rejected');
  }

  function verifyPass(code: string) {
    const nowLabel = `${new Date().toISOString().slice(11, 16)} UTC`;
    setQrPasses((prev) =>
      prev.map((pass) =>
        pass.code === code ? verifyQrPass(pass, nowLabel) : pass,
      ),
    );
  }

  function resetDemo() {
    setTeams(initialData.teams);
    setQrPasses(initialData.qrPasses);
    setActiveNoteTeamId(null);
    setScreeningNotice(null);
  }

  return {
    event: initialData.event,
    mentors: initialData.mentors,
    snapshot,
    qrPasses,
    activePassCode,
    activeNoteTeamId,
    screeningNotice,
    setActivePassCode,
    toggleNoteEditor,
    saveCheckInNote,
    acceptOrWaitlist,
    rejectTeam,
    verifyPass,
    resetDemo,
  };
}
