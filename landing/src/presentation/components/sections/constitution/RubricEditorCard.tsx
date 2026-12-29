import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Copy,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { CriterionDiffStatus } from '@domain/entities/ConstitutionStudio';
import type { BadgeTone } from '@domain/entities/LandingContent';
import type { RubricEvaluationResult } from '@application/useCases/GetConstitutionStudioDataUseCase';
import { Badge } from '@presentation/components/common/Badge';
import type { ConstitutionStudioCopy } from '@presentation/utils/constitutionStudioCopy';

interface RubricEditorCardProps {
  readonly copy: ConstitutionStudioCopy;
  readonly inheritanceLabel: string;
  readonly evaluation: RubricEvaluationResult;
  readonly savedVersionLabel: string | null;
  readonly onCopyGlobal: () => void;
  readonly onUpdateWeight: (id: string, weight: number) => void;
  readonly onUpdateTitle: (id: string, title: string) => void;
  readonly onAddCriterion: (title: string, description: string, weight: number) => void;
  readonly onDeleteCriterion: (id: string) => void;
  readonly onMoveCriterion: (index: number, delta: -1 | 1) => void;
  readonly onSaveDraft: () => void;
}

const DIFF_TONE: Record<CriterionDiffStatus, BadgeTone> = {
  global: 'cobalt',
  modified: 'amber',
  added: 'emerald',
};

export function RubricEditorCard({
  copy,
  inheritanceLabel,
  evaluation,
  savedVersionLabel,
  onCopyGlobal,
  onUpdateWeight,
  onUpdateTitle,
  onAddCriterion,
  onDeleteCriterion,
  onMoveCriterion,
  onSaveDraft,
}: RubricEditorCardProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newWeight, setNewWeight] = useState(10);

  const { weightSummary, evaluatedCriteria, removedGlobalCriteria } = evaluation;
  const meterPct = Math.min(100, weightSummary.total);

  function handleAdd() {
    if (!newTitle.trim()) return;
    onAddCriterion(newTitle, newDesc, newWeight);
    setNewTitle('');
    setNewDesc('');
    setNewWeight(10);
  }

  return (
    <div className="glass-card cs-panel">
      <div className="cs-panel-top">
        <span className="cs-inherit-chip">
          {copy.inheritancePrefix} <strong>{inheritanceLabel}</strong>
        </span>
        <Button variant="glass" size="sm" pill onClick={onCopyGlobal}>
          <Copy size={13} aria-hidden="true" />
          {copy.copyGlobalBtn}
        </Button>
      </div>

      <div className="cs-heading-block">
        <h3>{copy.rubricTitle}</h3>
        <p>{copy.rubricSubtitle}</p>
      </div>

      <div className="cs-criteria-list">
        {evaluatedCriteria.map((item, index) => (
          <div key={item.id} className="cs-criterion-card">
            <div className="cs-criterion-head">
              <div className="cs-criterion-title-wrap">
                <input
                  type="text"
                  className="cs-inline-title"
                  value={item.title}
                  onChange={(e) => onUpdateTitle(item.id, e.target.value)}
                  aria-label={item.title}
                />
                <Badge tone={DIFF_TONE[item.diffStatus]}>
                  {copy.diffLabels[item.diffStatus]}
                </Badge>
              </div>
              <span className="cs-weight-value">{item.weight}%</span>
            </div>

            <p className="cs-criterion-desc">{item.description}</p>

            <div className="cs-slider-row">
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={item.weight}
                onChange={(e) => onUpdateWeight(item.id, Number(e.target.value))}
                className={`cs-slider cs-slider--${item.accent}`}
                aria-label={`${item.title} weight`}
              />
              <div className="cs-row-actions">
                <button
                  type="button"
                  className="cs-icon-btn"
                  disabled={index === 0}
                  onClick={() => onMoveCriterion(index, -1)}
                  aria-label={copy.moveUpLabel}
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="cs-icon-btn"
                  disabled={index === evaluatedCriteria.length - 1}
                  onClick={() => onMoveCriterion(index, 1)}
                  aria-label={copy.moveDownLabel}
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="cs-icon-btn cs-icon-btn--danger"
                  onClick={() => onDeleteCriterion(item.id)}
                  aria-label={copy.deleteLabel}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {removedGlobalCriteria.length > 0 && (
        <div className="cs-removed-box">
          <span>{copy.removedFromGlobalLabel}</span>
          {removedGlobalCriteria.map((item) => (
            <Badge key={item.id} tone="rose">
              − {item.title} ({item.weight}%)
            </Badge>
          ))}
        </div>
      )}

      <div className="cs-add-row">
        <input
          type="text"
          className="cs-input"
          placeholder={copy.criterionTitlePlaceholder}
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          type="text"
          className="cs-input"
          placeholder={copy.criterionDescPlaceholder}
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
        <input
          type="number"
          min={0}
          max={100}
          className="cs-input cs-input--num"
          value={newWeight}
          onChange={(e) => setNewWeight(Number(e.target.value))}
          aria-label="Weight"
        />
        <Button variant="glass" size="sm" pill onClick={handleAdd}>
          <Plus size={14} aria-hidden="true" />
          {copy.addCriterionBtn}
        </Button>
      </div>

      <div className="cs-meter-block">
        <div className="cs-meter-track" aria-hidden="true">
          <div
            className={`cs-meter-fill ${
              weightSummary.isValid
                ? 'cs-meter-fill--valid'
                : weightSummary.excess > 0
                  ? 'cs-meter-fill--excess'
                  : 'cs-meter-fill--remaining'
            }`}
            style={{ width: `${meterPct}%` }}
          />
        </div>
        <div className="cs-meter-footer">
          <span
            className={`cs-meter-status ${
              weightSummary.isValid ? 'cs-meter-status--valid' : 'cs-meter-status--invalid'
            }`}
          >
            {weightSummary.isValid ? (
              <>
                <CheckCircle2 size={14} aria-hidden="true" />
                {copy.totalWeightValid}
              </>
            ) : weightSummary.remaining > 0 ? (
              `${copy.totalWeightInvalidPrefix} ${weightSummary.total}% (${weightSummary.remaining}% ${copy.remainingLabel})`
            ) : (
              `${copy.totalWeightInvalidPrefix} ${weightSummary.total}% (+${weightSummary.excess}% ${copy.excessLabel})`
            )}
          </span>
          <Button
            variant="filled"
            size="sm"
            pill
            disabled={!weightSummary.isValid}
            onClick={onSaveDraft}
            title={weightSummary.isValid ? copy.saveBtn : copy.saveLockedHint}
          >
            <Save size={14} aria-hidden="true" />
            {copy.saveBtn}
          </Button>
        </div>
        {savedVersionLabel && (
          <p className="cs-saved-note">
            {copy.savedPrefix} {savedVersionLabel}
          </p>
        )}
      </div>
    </div>
  );
}
