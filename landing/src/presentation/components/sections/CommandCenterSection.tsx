import { Activity, Clock, Users } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type {
  CommandCenterSnapshot,
  CommandCenterSnapshotScope,
  PresenceStatus,
  SessionEventType,
} from '@domain/entities/CommandCenter';
import type { BadgeTone } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import type { CommandCenterCopy } from '@presentation/utils/commandCenterCopy';

interface CommandCenterSectionProps {
  readonly copy: CommandCenterCopy;
  readonly scope: CommandCenterSnapshotScope;
  readonly snapshot: CommandCenterSnapshot;
  readonly onChangeScope: (scope: CommandCenterSnapshotScope) => void;
}

const STATUS_TONE: Record<PresenceStatus, BadgeTone> = {
  online: 'emerald',
  active: 'cyan',
  idle: 'amber',
  offline: 'rose',
};

const EVENT_TONE: Record<SessionEventType, BadgeTone> = {
  network_drop: 'rose',
  tab_closed: 'amber',
  reconnected: 'emerald',
};

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return secs === 0 ? `${mins}m` : `${mins}m ${secs}s`;
}

export function CommandCenterSection({
  copy,
  scope,
  snapshot,
  onChangeScope,
}: CommandCenterSectionProps) {
  return (
    <section id="command-center" className="section">
      <div className="container">
        <SectionHeader
          badge={copy.badge}
          tone="cyan"
          title={copy.title}
          highlight={copy.highlight}
          subtitle={copy.subtitle}
        />

        <div className="cc-toolbar" role="tablist" aria-label={copy.title}>
          <Button
            role="tab"
            aria-selected={scope.role === 'admin'}
            variant={scope.role === 'admin' ? 'filled' : 'glass'}
            size="sm"
            pill
            onClick={() => onChangeScope({ role: 'admin' })}
          >
            {copy.allTeamsLabel}
          </Button>
          {snapshot.mentors.map((mentor) => {
            const isSelected =
              scope.role === 'mentor' && scope.mentorId === mentor.id;
            return (
              <Button
                key={mentor.id}
                role="tab"
                aria-selected={isSelected}
                variant={isSelected ? 'filled' : 'glass'}
                size="sm"
                pill
                onClick={() =>
                  onChangeScope({ role: 'mentor', mentorId: mentor.id })
                }
              >
                {mentor.name}
              </Button>
            );
          })}
        </div>

        {snapshot.teams.length === 0 ? (
          <p className="cc-empty">{copy.emptyMessage}</p>
        ) : (
          <div className="cc-grid">
            {snapshot.teams.map((team) => (
              <article key={team.id} className="glass-card cc-team-card">
                <div className="cc-team-header">
                  <div>
                    <h3 className="cc-team-name">{team.name}</h3>
                    <p className="cc-team-meta">
                      <span>{team.track}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {copy.mentorPrefix} {team.mentorName}
                      </span>
                    </p>
                  </div>
                  <Badge tone="cobalt">
                    <Users size={13} aria-hidden="true" />
                    {team.participants.length} {copy.participantsUnit}
                  </Badge>
                </div>

                <ul className="cc-participant-list">
                  {team.participants.map((participant) => (
                    <li key={participant.id} className="cc-participant-row">
                      <div className="cc-participant-info">
                        <span className="cc-participant-name">
                          {participant.name}
                        </span>
                        <span className="cc-participant-role">
                          {participant.role}
                        </span>
                      </div>
                      <div className="cc-participant-metrics">
                        <Badge
                          tone={STATUS_TONE[participant.status]}
                          pulse={participant.status === 'active'}
                        >
                          {copy.statusLabels[participant.status]}
                        </Badge>
                        <span className="cc-active-minutes">
                          <Clock size={13} aria-hidden="true" />
                          {participant.activeMinutes} {copy.minutesUnit}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        <div className="glass-card cc-logs-card">
          <div className="cc-logs-header">
            <Activity size={18} aria-hidden="true" />
            <h3>{copy.logsTitle}</h3>
          </div>
          {snapshot.disconnectLogs.length === 0 ? (
            <p className="cc-empty">{copy.logsEmptyMessage}</p>
          ) : (
            <ul className="cc-logs-list">
              {snapshot.disconnectLogs.map((log) => (
                <li key={log.id} className="cc-log-row">
                  <div className="cc-log-info">
                    <span className="cc-participant-name">
                      {log.participantName}
                    </span>
                    <span className="cc-participant-role">{log.teamName}</span>
                  </div>
                  <div className="cc-participant-metrics">
                    <Badge tone={EVENT_TONE[log.eventType]}>
                      {copy.eventLabels[log.eventType]}
                    </Badge>
                    <span className="cc-active-minutes">
                      {formatDuration(log.durationSeconds)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
