import { useState } from 'react';
import { Clock, FileText, ShieldAlert, UserMinus, UserPlus } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { MentorQuotaSnapshot } from '@application/useCases/GetMentorQuotaDataUseCase';
import { Badge } from '@presentation/components/common/Badge';
import type { ScreeningNoticeKind } from '@presentation/hooks/useMentorQuota';
import type { MentorQuotaCopy } from '@presentation/utils/mentorQuotaCopy';

interface MentorMatchingPanelProps {
  readonly copy: MentorQuotaCopy;
  readonly snapshot: MentorQuotaSnapshot;
  readonly activeNoteTeamId: string | null;
  readonly screeningNotice: ScreeningNoticeKind;
  readonly onToggleNote: (teamId: string) => void;
  readonly onSaveNote: (teamId: string, note: string) => void;
  readonly onAcceptOrWaitlist: (teamId: string) => void;
  readonly onRejectTeam: (teamId: string) => void;
}

export function MentorMatchingPanel({
  copy,
  snapshot,
  activeNoteTeamId,
  screeningNotice,
  onToggleNote,
  onSaveNote,
  onAcceptOrWaitlist,
  onRejectTeam,
}: MentorMatchingPanelProps) {
  const [draftNote, setDraftNote] = useState('');

  function openNote(teamId: string, currentNote: string) {
    setDraftNote(currentNote);
    onToggleNote(teamId);
  }

  return (
    <div className="mq-left-col">
      {screeningNotice && (
        <div
          className={`mq-notice ${
            screeningNotice === 'waitlist_full'
              ? 'mq-notice--amber'
              : screeningNotice === 'accepted_matched'
                ? 'mq-notice--emerald'
                : 'mq-notice--rose'
          }`}
          role="status"
        >
          {screeningNotice === 'waitlist_full'
            ? copy.noticeWaitlistFull
            : screeningNotice === 'accepted_matched'
              ? copy.noticeAcceptedMatched
              : copy.noticeRejected}
        </div>
      )}

      <div className="mq-pairs-list">
        {snapshot.matchedPairs.map(({ mentor, team, coiGuard }) => {
          const isEditing = activeNoteTeamId === team.id;
          return (
            <div key={team.id} className="mq-pair-block">
              <div className="mq-pair-row">
                <div className="glass-card mq-card mq-mentor-card">
                  <span className="mq-avatar" aria-hidden="true">
                    {mentor.initials}
                  </span>
                  <div className="mq-card-text">
                    <strong>{mentor.name}</strong>
                    <span>{mentor.specialty}</span>
                  </div>
                  {coiGuard.blocked && (
                    <Badge tone="rose">
                      <ShieldAlert size={11} aria-hidden="true" />
                      {copy.coiTeamTag}
                    </Badge>
                  )}
                </div>

                <div className="mq-connector" aria-hidden="true">
                  <span className="mq-connector-line" />
                  <span className="mq-matched-pill">{copy.matchedBadge}</span>
                  <span className="mq-connector-line" />
                </div>

                <div className="glass-card mq-card mq-team-card">
                  <div className="mq-card-text">
                    <strong>{team.name}</strong>
                    <span>{team.track}</span>
                  </div>
                  <div className="mq-team-actions">
                    <Badge tone="emerald">{copy.activeBadge}</Badge>
                    <button
                      type="button"
                      className="mq-chip-btn"
                      onClick={() => openNote(team.id, team.checkInNote)}
                    >
                      <FileText size={12} aria-hidden="true" />
                      {copy.checkInNoteBtn}
                    </button>
                    <button
                      type="button"
                      className="mq-chip-btn mq-chip-btn--danger"
                      onClick={() => onRejectTeam(team.id)}
                      aria-label={copy.releaseSlotBtn}
                      title={copy.releaseSlotBtn}
                    >
                      <UserMinus size={12} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="glass-card mq-note-drawer">
                  <input
                    type="text"
                    className="mq-note-input"
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder={copy.notePlaceholder}
                  />
                  <Button
                    variant="filled"
                    size="sm"
                    pill
                    onClick={() => onSaveNote(team.id, draftNote)}
                  >
                    {copy.saveNoteBtn}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-card mq-waitlist-box">
        <div className="mq-waitlist-head">
          <Clock size={16} aria-hidden="true" />
          <h3>
            {copy.waitlistTitle} ({snapshot.waitlistQueue.length})
          </h3>
        </div>
        <ul className="mq-waitlist-list">
          {snapshot.waitlistQueue.map((team) => (
            <li key={team.id} className="mq-waitlist-row">
              <div className="mq-card-text">
                <strong>{team.name}</strong>
                <span>{team.track}</span>
              </div>
              <div className="mq-waitlist-actions">
                <Badge tone="amber">{copy.waitlistBadge}</Badge>
                <span className="mq-pos-chip">
                  {copy.positionPrefix}
                  {team.waitlistPosition}
                </span>
                <Button
                  variant="glass"
                  size="sm"
                  pill
                  onClick={() => onAcceptOrWaitlist(team.id)}
                >
                  <UserPlus size={13} aria-hidden="true" />
                  {copy.acceptBtn}
                </Button>
                <button
                  type="button"
                  className="mq-chip-btn mq-chip-btn--danger"
                  onClick={() => onRejectTeam(team.id)}
                >
                  {copy.rejectBtn}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
