import { Calendar, GitBranch, Lock } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type {
  CutoffCommitFilter,
  CutoffMonitorSnapshot,
} from '@domain/entities/CutoffMonitor';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { CutoffCommitLedger } from '@presentation/components/sections/cutoff/CutoffCommitLedger';
import { CutoffContributorCard } from '@presentation/components/sections/cutoff/CutoffContributorCard';
import { CutoffTimeline } from '@presentation/components/sections/cutoff/CutoffTimeline';
import type { CutoffMonitorCopy } from '@presentation/utils/cutoffMonitorCopy';

interface CutoffMonitorSectionProps {
  readonly copy: CutoffMonitorCopy;
  readonly snapshot: CutoffMonitorSnapshot | null;
  readonly filter: CutoffCommitFilter;
  readonly onSelectRepo: (repoId: string) => void;
  readonly onChangeFilter: (filter: CutoffCommitFilter) => void;
}

export function CutoffMonitorSection({
  copy,
  snapshot,
  filter,
  onSelectRepo,
  onChangeFilter,
}: CutoffMonitorSectionProps) {
  if (!snapshot) return null;

  const { repository, lockedRelease } = snapshot;

  return (
    <section id="cutoff-monitor" className="section">
      <div className="container">
        <SectionHeader
          badge={copy.badge}
          tone="rose"
          title={copy.title}
          highlight={copy.highlight}
          subtitle={copy.subtitle}
        />

        <div className="co-repo-switcher" role="tablist" aria-label={copy.engineTitle}>
          {snapshot.repositories.map((item) => {
            const isActive = item.id === repository.id;
            return (
              <Button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                variant={isActive ? 'filled' : 'glass'}
                size="sm"
                pill
                onClick={() => onSelectRepo(item.id)}
              >
                {item.teamName}
              </Button>
            );
          })}
        </div>

        <div className="co-shell">
          <div className="glass-card co-header-bar">
            <div className="co-header-left">
              <span className="co-engine-icon" aria-hidden="true">
                <GitBranch size={18} />
              </span>
              <strong className="co-engine-title">{copy.engineTitle}</strong>
              <span className="co-pill-chip">
                <GitBranch size={13} aria-hidden="true" />
                {repository.repoUrl}
              </span>
            </div>

            <div className="co-header-right">
              {lockedRelease && (
                <Badge tone="amber">
                  <Lock size={13} aria-hidden="true" />
                  {copy.submissionLocked} · {lockedRelease.label} · sha:{' '}
                  {lockedRelease.shortSha}
                </Badge>
              )}
              <span className="co-pill-chip">
                <Calendar size={13} aria-hidden="true" />
                {repository.hackathonTitle}
              </span>
            </div>
          </div>

          <CutoffTimeline
            copy={copy}
            defaultBranch={repository.defaultBranch}
            windowStartIso={repository.windowStartIso}
            endsAtIso={repository.endsAtIso}
            windowEndIso={repository.windowEndIso}
            cutoffPositionPct={snapshot.cutoffPositionPct}
            lockedRelease={lockedRelease}
            commits={snapshot.timelineCommits}
          />

          <div className="co-lower-grid">
            <CutoffCommitLedger
              copy={copy}
              filter={filter}
              commits={snapshot.ledgerCommits}
              validCount={snapshot.validCount}
              invalidCount={snapshot.invalidCount}
              onChangeFilter={onChangeFilter}
            />
            <CutoffContributorCard
              copy={copy}
              webhookVerified={repository.webhookVerified}
              contributors={snapshot.contributors}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
