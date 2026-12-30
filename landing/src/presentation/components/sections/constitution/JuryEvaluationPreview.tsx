import { Lock, Send, ShieldCheck, Star } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type {
  EvaluatedRubricCriterion,
  SubmissionEvaluationPreview,
} from '@domain/entities/ConstitutionStudio';
import { Badge } from '@presentation/components/common/Badge';
import type { ConstitutionStudioCopy } from '@presentation/utils/constitutionStudioCopy';

interface JuryEvaluationPreviewProps {
  readonly copy: ConstitutionStudioCopy;
  readonly submission: SubmissionEvaluationPreview;
  readonly criteria: readonly EvaluatedRubricCriterion[];
  readonly weightedScore: number | null;
  readonly isWeightValid: boolean;
}

export function JuryEvaluationPreview({
  copy,
  submission,
  criteria,
  weightedScore,
  isWeightValid,
}: JuryEvaluationPreviewProps) {
  return (
    <div className="glass-card cs-panel cs-jury-card">
      <div className="cs-heading-block">
        <h3>{copy.juryTitle}</h3>
        <p>{copy.jurySubtitle}</p>
      </div>

      <div className="cs-submission-bar">
        <span className="cs-submission-info">
          <Lock size={14} aria-hidden="true" />
          <strong>{submission.teamName}</strong>
          <span>
            · {submission.releaseTag} (sha: {submission.shortSha})
          </span>
        </span>
        <span className="cs-locked-chip">{copy.lockedForReview}</span>
      </div>

      <ul className="cs-score-list">
        {criteria.map((item) => (
          <li key={item.id} className="cs-score-row">
            <span className="cs-score-label">{item.title}</span>
            <Badge tone={item.accent === 'amber' ? 'amber' : 'cyan'}>
              <Star size={12} aria-hidden="true" />
              {item.sampleScore.toFixed(1)} / 10
            </Badge>
          </li>
        ))}
      </ul>

      <div className="cs-total-box">
        <span>{copy.calculatedScoreLabel}</span>
        {weightedScore !== null ? (
          <strong>{weightedScore.toFixed(2)} / 10</strong>
        ) : (
          <span className="cs-score-paused">{copy.scorePausedNotice}</span>
        )}
      </div>

      <div className="cs-coi-box">
        <ShieldCheck size={20} aria-hidden="true" />
        <div>
          <strong>{copy.coiTitle}</strong>
          <span>
            {copy.coiSubtitle} · {submission.coiSignedAtUtc}
          </span>
        </div>
      </div>

      <Button
        variant="filled"
        size="md"
        pill
        disabled={!isWeightValid}
        className="cs-submit-btn"
      >
        <Send size={15} aria-hidden="true" />
        {copy.submitScorePreviewBtn}
      </Button>
    </div>
  );
}
