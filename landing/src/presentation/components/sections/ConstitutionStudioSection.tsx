import { CheckCircle2, Hexagon, Scale } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { AcceptanceAndHistoryRow } from '@presentation/components/sections/constitution/AcceptanceAndHistoryRow';
import { JuryEvaluationPreview } from '@presentation/components/sections/constitution/JuryEvaluationPreview';
import { RubricEditorCard } from '@presentation/components/sections/constitution/RubricEditorCard';
import type { UseConstitutionStudioResult } from '@presentation/hooks/useConstitutionStudio';
import type { ConstitutionStudioCopy } from '@presentation/utils/constitutionStudioCopy';

interface ConstitutionStudioSectionProps {
  readonly copy: ConstitutionStudioCopy;
  readonly studio: UseConstitutionStudioResult;
}

export function ConstitutionStudioSection({
  copy,
  studio,
}: ConstitutionStudioSectionProps) {
  const { activeTemplate, evaluation } = studio;
  const { weightSummary } = evaluation;

  return (
    <section id="constitution-studio" className="section">
      <div className="container">
        <SectionHeader
          badge={copy.badge}
          tone="amber"
          title={copy.title}
          highlight={copy.highlight}
          subtitle={copy.subtitle}
        />

        <div className="cs-scope-tabs" role="tablist" aria-label={copy.studioTitle}>
          {studio.templates.map((tpl) => {
            const isSelected = tpl.id === activeTemplate.id;
            return (
              <Button
                key={tpl.id}
                role="tab"
                aria-selected={isSelected}
                variant={isSelected ? 'filled' : 'glass'}
                size="sm"
                pill
                onClick={() => studio.selectTemplate(tpl.id)}
              >
                <Scale size={13} aria-hidden="true" />
                {tpl.scopeLabel} ({tpl.version})
              </Button>
            );
          })}
        </div>

        <div className="cs-shell">
          <div className="glass-card cs-topbar">
            <div className="cs-topbar-left">
              <span className="cs-logo-box" aria-hidden="true">
                <Hexagon size={18} />
              </span>
              <div>
                <strong className="cs-topbar-title">{copy.studioTitle}</strong>
                <span className="cs-topbar-sub">{activeTemplate.inheritanceLabel}</span>
              </div>
            </div>
            <div className="cs-topbar-right">
              <Badge tone={evaluation.hasOverrideDiff ? 'amber' : 'cobalt'}>
                {activeTemplate.version} ·{' '}
                {evaluation.hasOverrideDiff
                  ? copy.overrideActive
                  : copy.globalBaseline}
              </Badge>
              <Badge tone={weightSummary.isValid ? 'emerald' : 'rose'}>
                {weightSummary.isValid ? (
                  <>
                    <CheckCircle2 size={13} aria-hidden="true" />
                    {copy.totalWeightValid}
                  </>
                ) : (
                  `${copy.totalWeightInvalidPrefix} ${weightSummary.total}%`
                )}
              </Badge>
            </div>
          </div>

          <div className="cs-main-grid">
            <RubricEditorCard
              copy={copy}
              inheritanceLabel={activeTemplate.inheritanceLabel}
              evaluation={evaluation}
              savedVersionLabel={studio.savedVersionLabel}
              onCopyGlobal={studio.copyFromGlobal}
              onUpdateWeight={studio.updateWeight}
              onUpdateTitle={studio.updateCriterionTitle}
              onAddCriterion={studio.addCriterion}
              onDeleteCriterion={studio.deleteCriterion}
              onMoveCriterion={studio.moveCriterion}
              onSaveDraft={studio.saveDraft}
            />
            <JuryEvaluationPreview
              copy={copy}
              submission={activeTemplate.submissionPreview}
              criteria={evaluation.evaluatedCriteria}
              weightedScore={evaluation.weightedScore}
              isWeightValid={weightSummary.isValid}
            />
          </div>

          <AcceptanceAndHistoryRow
            copy={copy}
            acceptanceCriteria={studio.acceptanceCriteria}
            versions={activeTemplate.versions}
            onAddAcceptance={studio.addAcceptance}
            onToggleRequired={studio.toggleAcceptanceRequired}
            onDeleteAcceptance={studio.deleteAcceptance}
            onMoveAcceptance={studio.moveAcceptance}
          />
        </div>
      </div>
    </section>
  );
}
