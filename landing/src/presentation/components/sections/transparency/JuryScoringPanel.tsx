import { Lock, ShieldAlert } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import {
  canJuryScore,
  type RankedSubmission,
  type RubricWeightColumn,
} from '@domain/entities/TransparencyPortal';
import { Badge } from '@presentation/components/common/Badge';
import type { TransparencyPortalCopy } from '@presentation/utils/transparencyPortalCopy';

interface JuryScoringPanelProps {
  readonly copy: TransparencyPortalCopy;
  readonly activeJuryLabel: string;
  readonly columns: readonly RubricWeightColumn[];
  readonly submissions: readonly RankedSubmission[];
  readonly selectedSubmissionId: string;
  readonly onSelectSubmission: (id: string) => void;
  readonly onUpdateScore: (id: string, colId: string, score: number) => void;
  readonly onUpdateComment: (id: string, comment: string) => void;
}

export function JuryScoringPanel({
  copy,
  activeJuryLabel,
  columns,
  submissions,
  selectedSubmissionId,
  onSelectSubmission,
  onUpdateScore,
  onUpdateComment,
}: JuryScoringPanelProps) {
  const active =
    submissions.find((item) => item.id === selectedSubmissionId) ??
    submissions[0];
  if (!active) return null;

  const isAllowed = canJuryScore(active);

  return (
    <div className="glass-card tp-panel tp-jury-panel">
      <div className="tp-jury-head">
        <div>
          <h3>{copy.juryPanelTitle}</h3>
          <p>{copy.juryPanelSubtitle}</p>
        </div>
        <Badge tone="cyan">{activeJuryLabel}</Badge>
      </div>

      <div className="tp-jury-tabs" role="tablist" aria-label={copy.juryPanelTitle}>
        {submissions.map((sub) => (
          <Button
            key={sub.id}
            role="tab"
            aria-selected={sub.id === active.id}
            variant={sub.id === active.id ? 'filled' : 'glass'}
            size="sm"
            pill
            onClick={() => onSelectSubmission(sub.id)}
          >
            {!canJuryScore(sub) && <Lock size={12} aria-hidden="true" />}
            {sub.teamName}
          </Button>
        ))}
      </div>

      <div className="tp-jury-meta">
        <span>
          {copy.lockedReleasePrefix}{' '}
          <code>
            {active.releaseTag} · sha:{active.shortSha}
          </code>
        </span>
        <strong>
          {active.totalScore.toFixed(1)} {copy.pointsUnit}
        </strong>
      </div>

      {!isAllowed && (
        <div className="tp-coi-alert" role="alert">
          <ShieldAlert size={18} aria-hidden="true" />
          <div>
            <Badge tone="rose">{copy.coiLockedBadge}</Badge>
            <p>{copy.coiLockedMessage}</p>
          </div>
        </div>
      )}

      <div className="tp-slider-grid">
        {columns.map((col) => {
          const val = active.scores[col.id] ?? 0;
          return (
            <label key={col.id} className="tp-slider-card">
              <div className="tp-slider-head">
                <span>
                  {col.label} ({col.weight}%)
                </span>
                <strong>{val}</strong>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                disabled={!isAllowed}
                onChange={(e) =>
                  onUpdateScore(active.id, col.id, Number(e.target.value))
                }
                aria-label={`${active.teamName} ${col.label}`}
              />
            </label>
          );
        })}
      </div>

      <label className="tp-comment-wrap">
        <span>{copy.commentLabel}</span>
        <textarea
          className="tp-comment-input"
          rows={2}
          disabled={!isAllowed}
          value={active.juryComment}
          placeholder={copy.commentPlaceholder}
          onChange={(e) => onUpdateComment(active.id, e.target.value)}
        />
      </label>
    </div>
  );
}
