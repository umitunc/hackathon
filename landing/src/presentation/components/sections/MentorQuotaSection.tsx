import { Calendar, Lock, MapPin, RotateCcw, Trophy } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { MentorMatchingPanel } from '@presentation/components/sections/mentorship/MentorMatchingPanel';
import { QrAndCoiSidebar } from '@presentation/components/sections/mentorship/QrAndCoiSidebar';
import type { UseMentorQuotaResult } from '@presentation/hooks/useMentorQuota';
import type { MentorQuotaCopy } from '@presentation/utils/mentorQuotaCopy';

interface MentorQuotaSectionProps {
  readonly copy: MentorQuotaCopy;
  readonly quota: UseMentorQuotaResult;
}

export function MentorQuotaSection({ copy, quota }: MentorQuotaSectionProps) {
  const { event, snapshot } = quota;
  const { quotaSummary } = snapshot;

  return (
    <section id="mentor-quota" className="section">
      <div className="container">
        <SectionHeader
          badge={copy.badge}
          tone="cyan"
          title={copy.title}
          highlight={copy.highlight}
          subtitle={copy.subtitle}
        />

        <div className="mq-event-strip">
          <Badge tone="cyan">{copy.modeHybrid}</Badge>
          <span className="mq-event-chip">
            <Calendar size={13} aria-hidden="true" />
            {copy.eventDateLabel}
          </span>
          <span className="mq-event-chip">
            <MapPin size={13} aria-hidden="true" />
            {event.venueLabel}
          </span>
          <span className="mq-event-chip">
            <Trophy size={13} aria-hidden="true" />
            {copy.prizeLabel}: {event.prizePool}
          </span>
          <Button variant="glass" size="sm" pill onClick={quota.resetDemo}>
            <RotateCcw size={13} aria-hidden="true" />
            {copy.resetDemoBtn}
          </Button>
        </div>

        <div className="mq-shell">
          <div className="glass-card mq-topbar">
            <div className="mq-topbar-left">
              <span className="mq-topbar-sub">
                {event.title} · {event.hostDomain}
              </span>
              <div className="mq-topbar-title-row">
                <h3>{copy.heading}</h3>
                <span className="mq-rule-chip">
                  <Lock size={12} aria-hidden="true" />
                  {copy.quotaRuleChip}
                </span>
              </div>
            </div>

            <div className="mq-meter-wrap">
              <div className="mq-meter-head">
                <span>
                  {copy.acceptedPrefix} {quotaSummary.acceptedCount} /{' '}
                  {quotaSummary.approvedMentorsCount}{' '}
                  {copy.approvedMentorsSuffix} ({quotaSummary.fillPercentage}%{' '}
                  {quotaSummary.isFull ? copy.fullLabel : ''})
                </span>
                <strong>{quotaSummary.fillPercentage}%</strong>
              </div>
              <div className="mq-meter-track" aria-hidden="true">
                <div
                  className={`mq-meter-fill ${
                    quotaSummary.isFull ? 'mq-meter-fill--full' : ''
                  }`}
                  style={{ width: `${quotaSummary.fillPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mq-main-grid">
            <MentorMatchingPanel
              copy={copy}
              snapshot={snapshot}
              activeNoteTeamId={quota.activeNoteTeamId}
              screeningNotice={quota.screeningNotice}
              onToggleNote={quota.toggleNoteEditor}
              onSaveNote={quota.saveCheckInNote}
              onAcceptOrWaitlist={quota.acceptOrWaitlist}
              onRejectTeam={quota.rejectTeam}
            />
            <QrAndCoiSidebar
              copy={copy}
              qrPasses={quota.qrPasses}
              activePassCode={quota.activePassCode}
              coiBlockedCount={snapshot.coiBlockedCount}
              onSelectPass={quota.setActivePassCode}
              onVerifyPass={quota.verifyPass}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
