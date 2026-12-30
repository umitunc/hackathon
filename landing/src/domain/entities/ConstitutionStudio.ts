export type CriterionAccent = 'cyan' | 'amber' | 'cobalt' | 'emerald';

export type CriterionDiffStatus = 'global' | 'modified' | 'added';

export interface RubricCriterion {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly weight: number;
  readonly accent: CriterionAccent;
  readonly sampleScore: number;
}

export interface AcceptanceCriterion {
  readonly id: string;
  readonly label: string;
  readonly required: boolean;
}

export interface ConstitutionVersionRecord {
  readonly version: string;
  readonly label: string;
  readonly author: string;
  readonly updatedAtIso: string;
  readonly summary: string;
  readonly isGlobal: boolean;
}

export interface SubmissionEvaluationPreview {
  readonly teamName: string;
  readonly releaseTag: string;
  readonly shortSha: string;
  readonly coiSignedAtUtc: string;
}

export interface ConstitutionTemplate {
  readonly id: string;
  readonly scopeLabel: string;
  readonly inheritanceLabel: string;
  readonly version: string;
  readonly isOverride: boolean;
  readonly submissionPreview: SubmissionEvaluationPreview;
  readonly rubricCriteria: readonly RubricCriterion[];
  readonly acceptanceCriteria: readonly AcceptanceCriterion[];
  readonly versions: readonly ConstitutionVersionRecord[];
}

export interface WeightSummary {
  readonly total: number;
  readonly remaining: number;
  readonly excess: number;
  readonly isValid: boolean;
}

export interface EvaluatedRubricCriterion extends RubricCriterion {
  readonly diffStatus: CriterionDiffStatus;
}

export interface ConstitutionStudioData {
  readonly globalTemplate: ConstitutionTemplate;
  readonly overrideTemplates: readonly ConstitutionTemplate[];
}

export function clampWeight(rawValue: number): number {
  if (!Number.isFinite(rawValue)) return 0;
  return Math.max(0, Math.min(100, Math.round(rawValue)));
}

export function calculateWeightSummary(
  criteria: readonly RubricCriterion[],
): WeightSummary {
  const total = criteria.reduce(
    (sum, item) => sum + clampWeight(item.weight),
    0,
  );
  return {
    total,
    remaining: total < 100 ? 100 - total : 0,
    excess: total > 100 ? total - 100 : 0,
    isValid: criteria.length > 0 && total === 100,
  };
}

export function computeCriterionDiff(
  criterion: RubricCriterion,
  globalCriteria: readonly RubricCriterion[],
): CriterionDiffStatus {
  const baseline = globalCriteria.find((item) => item.id === criterion.id);
  if (!baseline) return 'added';

  const unchanged =
    baseline.title.trim() === criterion.title.trim() &&
    baseline.description.trim() === criterion.description.trim() &&
    clampWeight(baseline.weight) === clampWeight(criterion.weight);

  return unchanged ? 'global' : 'modified';
}

export function getRemovedGlobalCriteria(
  currentCriteria: readonly RubricCriterion[],
  globalCriteria: readonly RubricCriterion[],
): RubricCriterion[] {
  const activeIds = new Set(currentCriteria.map((item) => item.id));
  return globalCriteria.filter((item) => !activeIds.has(item.id));
}

export function calculateWeightedScore(
  criteria: readonly RubricCriterion[],
): number | null {
  const summary = calculateWeightSummary(criteria);
  if (!summary.isValid) return null;

  const score = criteria.reduce(
    (sum, item) => sum + item.sampleScore * (clampWeight(item.weight) / 100),
    0,
  );
  return Math.round(score * 100) / 100;
}

export function reorderItems<T>(
  items: readonly T[],
  fromIndex: number,
  toIndex: number,
): T[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) {
    return [...items];
  }

  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}
