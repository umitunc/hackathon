import { describe, expect, it } from 'vitest';
import {
  calculateWeightedScore,
  calculateWeightSummary,
  clampWeight,
  computeCriterionDiff,
  getRemovedGlobalCriteria,
  reorderItems,
  type RubricCriterion,
} from '@domain/entities/ConstitutionStudio';
import {
  evaluateRubricDraft,
  GetConstitutionStudioDataUseCase,
} from '@application/useCases/GetConstitutionStudioDataUseCase';
import { MockConstitutionStudioRepository } from '@infrastructure/repositories/MockConstitutionStudioRepository';

function makeCriterion(
  overrides: Partial<RubricCriterion> = {},
): RubricCriterion {
  return {
    id: 'c-1',
    title: 'Architecture',
    description: 'Clean Architecture & SOLID',
    weight: 25,
    accent: 'cyan',
    sampleScore: 9.0,
    ...overrides,
  };
}

describe('clampWeight & calculateWeightSummary', () => {
  it('clamps non-finite, negative, and >100 values to 0..100', () => {
    expect(clampWeight(Number.NaN)).toBe(0);
    expect(clampWeight(-15)).toBe(0);
    expect(clampWeight(130)).toBe(100);
    expect(clampWeight(33.6)).toBe(34);
  });

  it('rejects empty criteria list', () => {
    expect(calculateWeightSummary([])).toEqual({
      total: 0,
      remaining: 100,
      excess: 0,
      isValid: false,
    });
  });

  it('reports remaining points when total is below 100', () => {
    const criteria = [makeCriterion({ weight: 30 }), makeCriterion({ id: 'c-2', weight: 25 })];
    expect(calculateWeightSummary(criteria)).toEqual({
      total: 55,
      remaining: 45,
      excess: 0,
      isValid: false,
    });
  });

  it('accepts exact 100% total', () => {
    const criteria = [
      makeCriterion({ id: 'c-1', weight: 30 }),
      makeCriterion({ id: 'c-2', weight: 25 }),
      makeCriterion({ id: 'c-3', weight: 20 }),
      makeCriterion({ id: 'c-4', weight: 25 }),
    ];
    expect(calculateWeightSummary(criteria)).toEqual({
      total: 100,
      remaining: 0,
      excess: 0,
      isValid: true,
    });
  });

  it('reports excess points when total exceeds 100', () => {
    const criteria = [makeCriterion({ weight: 60 }), makeCriterion({ id: 'c-2', weight: 60 })];
    expect(calculateWeightSummary(criteria)).toEqual({
      total: 120,
      remaining: 0,
      excess: 20,
      isValid: false,
    });
  });
});

describe('computeCriterionDiff & getRemovedGlobalCriteria', () => {
  const globalBaseline: readonly RubricCriterion[] = [
    makeCriterion({ id: 'c-1', weight: 50 }),
    makeCriterion({ id: 'c-2', weight: 50, title: 'Innovation' }),
  ];

  it('classifies unchanged (trimmed), modified, and added criteria', () => {
    expect(
      computeCriterionDiff(
        makeCriterion({ id: 'c-1', title: ' Architecture ', weight: 50 }),
        globalBaseline,
      ),
    ).toBe('global');

    expect(
      computeCriterionDiff(
        makeCriterion({ id: 'c-1', weight: 40 }),
        globalBaseline,
      ),
    ).toBe('modified');

    expect(
      computeCriterionDiff(
        makeCriterion({ id: 'c-new', title: 'Security', weight: 10 }),
        globalBaseline,
      ),
    ).toBe('added');
  });

  it('detects removed global criteria', () => {
    const removed = getRemovedGlobalCriteria([globalBaseline[0]], globalBaseline);
    expect(removed.map((item) => item.id)).toEqual(['c-2']);
  });
});

describe('calculateWeightedScore', () => {
  it('returns null when total weight is not 100%', () => {
    const invalid = [makeCriterion({ weight: 40 }), makeCriterion({ id: 'c-2', weight: 40 })];
    expect(calculateWeightedScore(invalid)).toBeNull();
  });

  it('matches Mockup 04 weighted score (9.32 / 10)', () => {
    const mockup04: readonly RubricCriterion[] = [
      makeCriterion({ id: 'a', weight: 30, sampleScore: 9.4 }),
      makeCriterion({ id: 'b', weight: 25, sampleScore: 9.1 }),
      makeCriterion({ id: 'c', weight: 20, sampleScore: 9.6 }),
      makeCriterion({ id: 'd', weight: 25, sampleScore: 9.2 }),
    ];
    expect(calculateWeightedScore(mockup04)).toBe(9.32);
  });
});

describe('reorderItems', () => {
  it('reorders immutably and handles invalid indices safely', () => {
    const original = ['A', 'B', 'C', 'D'];
    expect(reorderItems(original, 2, 0)).toEqual(['C', 'A', 'B', 'D']);
    expect(original).toEqual(['A', 'B', 'C', 'D']);
    expect(reorderItems(original, 1, 1)).toEqual(original);
    expect(reorderItems(original, -1, 2)).toEqual(original);
    expect(reorderItems(original, 0, 99)).toEqual(original);
  });
});

describe('evaluateRubricDraft & GetConstitutionStudioDataUseCase', () => {
  it('flags no override diff when draft matches global baseline', () => {
    const data = new GetConstitutionStudioDataUseCase(
      new MockConstitutionStudioRepository(),
    ).execute();

    const globalResult = evaluateRubricDraft(
      data.globalTemplate.rubricCriteria,
      data.globalTemplate.rubricCriteria,
    );
    expect(globalResult.hasOverrideDiff).toBe(false);
    expect(globalResult.weightSummary.isValid).toBe(true);
    expect(
      globalResult.evaluatedCriteria.every((item) => item.diffStatus === 'global'),
    ).toBe(true);
  });

  it('flags modified criteria in HealthTech override and removed global items', () => {
    const data = new GetConstitutionStudioDataUseCase(
      new MockConstitutionStudioRepository(),
    ).execute();

    const overrideResult = evaluateRubricDraft(
      data.overrideTemplates[0].rubricCriteria,
      data.globalTemplate.rubricCriteria,
    );
    expect(overrideResult.hasOverrideDiff).toBe(true);
    expect(overrideResult.weightedScore).toBe(9.32);
    expect(
      overrideResult.evaluatedCriteria
        .filter((item) => item.diffStatus === 'modified')
        .map((item) => item.id),
    ).toEqual(['crit-arch', 'crit-uxigl']);

    const afterRemoval = evaluateRubricDraft(
      data.globalTemplate.rubricCriteria.slice(0, 3),
      data.globalTemplate.rubricCriteria,
    );
    expect(afterRemoval.hasOverrideDiff).toBe(true);
    expect(afterRemoval.removedGlobalCriteria).toHaveLength(1);
    expect(afterRemoval.weightedScore).toBeNull();
  });
});
