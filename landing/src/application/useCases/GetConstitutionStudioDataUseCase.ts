import {
  calculateWeightedScore,
  calculateWeightSummary,
  computeCriterionDiff,
  getRemovedGlobalCriteria,
  type ConstitutionStudioData,
  type EvaluatedRubricCriterion,
  type RubricCriterion,
  type WeightSummary,
} from '@domain/entities/ConstitutionStudio';
import type { ConstitutionStudioRepository } from '@domain/ports/ConstitutionStudioRepository';

export interface RubricEvaluationResult {
  readonly evaluatedCriteria: readonly EvaluatedRubricCriterion[];
  readonly removedGlobalCriteria: readonly RubricCriterion[];
  readonly weightSummary: WeightSummary;
  readonly weightedScore: number | null;
  readonly hasOverrideDiff: boolean;
}

export function evaluateRubricDraft(
  draftCriteria: readonly RubricCriterion[],
  globalCriteria: readonly RubricCriterion[],
): RubricEvaluationResult {
  const evaluatedCriteria: EvaluatedRubricCriterion[] = draftCriteria.map(
    (criterion) => ({
      ...criterion,
      diffStatus: computeCriterionDiff(criterion, globalCriteria),
    }),
  );

  const removedGlobalCriteria = getRemovedGlobalCriteria(
    draftCriteria,
    globalCriteria,
  );
  const hasOverrideDiff =
    removedGlobalCriteria.length > 0 ||
    evaluatedCriteria.some((item) => item.diffStatus !== 'global');

  return {
    evaluatedCriteria,
    removedGlobalCriteria,
    weightSummary: calculateWeightSummary(draftCriteria),
    weightedScore: calculateWeightedScore(draftCriteria),
    hasOverrideDiff,
  };
}

export class GetConstitutionStudioDataUseCase {
  constructor(private readonly repository: ConstitutionStudioRepository) {}

  execute(): ConstitutionStudioData {
    return this.repository.getStudioData();
  }
}
