import { useMemo, useState } from 'react';
import {
  clampWeight,
  reorderItems,
  type AcceptanceCriterion,
  type ConstitutionTemplate,
  type CriterionAccent,
  type RubricCriterion,
} from '@domain/entities/ConstitutionStudio';
import {
  evaluateRubricDraft,
  type RubricEvaluationResult,
} from '@application/useCases/GetConstitutionStudioDataUseCase';
import { container } from '@infrastructure/di/container';

const ACCENT_CYCLE: readonly CriterionAccent[] = [
  'cyan',
  'amber',
  'cobalt',
  'emerald',
];

export interface UseConstitutionStudioResult {
  readonly globalTemplate: ConstitutionTemplate;
  readonly templates: readonly ConstitutionTemplate[];
  readonly activeTemplate: ConstitutionTemplate;
  readonly rubricCriteria: readonly RubricCriterion[];
  readonly acceptanceCriteria: readonly AcceptanceCriterion[];
  readonly evaluation: RubricEvaluationResult;
  readonly savedVersionLabel: string | null;
  readonly selectTemplate: (templateId: string) => void;
  readonly copyFromGlobal: () => void;
  readonly updateWeight: (id: string, weight: number) => void;
  readonly updateCriterionTitle: (id: string, title: string) => void;
  readonly addCriterion: (title: string, description: string, weight: number) => void;
  readonly deleteCriterion: (id: string) => void;
  readonly moveCriterion: (index: number, delta: -1 | 1) => void;
  readonly addAcceptance: (label: string, required: boolean) => void;
  readonly toggleAcceptanceRequired: (id: string) => void;
  readonly deleteAcceptance: (id: string) => void;
  readonly moveAcceptance: (index: number, delta: -1 | 1) => void;
  readonly saveDraft: () => void;
}

export function useConstitutionStudio(): UseConstitutionStudioResult {
  const studioData = useMemo(
    () => container.getConstitutionStudioData.execute(),
    [],
  );
  const templates = useMemo(
    () => [...studioData.overrideTemplates, studioData.globalTemplate],
    [studioData],
  );
  const [activeTemplateId, setActiveTemplateId] = useState<string>(
    templates[0].id,
  );
  const activeTemplate =
    templates.find((item) => item.id === activeTemplateId) ?? templates[0];

  const [rubricCriteria, setRubricCriteria] = useState<readonly RubricCriterion[]>(
    activeTemplate.rubricCriteria,
  );
  const [acceptanceCriteria, setAcceptanceCriteria] = useState<
    readonly AcceptanceCriterion[]
  >(activeTemplate.acceptanceCriteria);
  const [savedVersionLabel, setSavedVersionLabel] = useState<string | null>(null);
  const [seq, setSeq] = useState<number>(1);

  const evaluation = useMemo(
    () =>
      evaluateRubricDraft(
        rubricCriteria,
        studioData.globalTemplate.rubricCriteria,
      ),
    [rubricCriteria, studioData.globalTemplate.rubricCriteria],
  );

  function loadTemplate(template: ConstitutionTemplate) {
    setActiveTemplateId(template.id);
    setRubricCriteria(template.rubricCriteria);
    setAcceptanceCriteria(template.acceptanceCriteria);
    setSavedVersionLabel(null);
  }

  function selectTemplate(templateId: string) {
    const found = templates.find((item) => item.id === templateId);
    if (found) loadTemplate(found);
  }

  function copyFromGlobal() {
    setRubricCriteria(studioData.globalTemplate.rubricCriteria.map((c) => ({ ...c })));
    setAcceptanceCriteria(
      studioData.globalTemplate.acceptanceCriteria.map((a) => ({ ...a })),
    );
    setSavedVersionLabel(null);
  }

  function updateWeight(id: string, weight: number) {
    setRubricCriteria((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, weight: clampWeight(weight) } : item,
      ),
    );
    setSavedVersionLabel(null);
  }

  function updateCriterionTitle(id: string, title: string) {
    setRubricCriteria((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title } : item)),
    );
    setSavedVersionLabel(null);
  }

  function addCriterion(title: string, description: string, weight: number) {
    const trimmed = title.trim();
    if (!trimmed) return;
    setRubricCriteria((prev) => [
      ...prev,
      {
        id: `crit-custom-${seq}`,
        title: trimmed,
        description: description.trim() || trimmed,
        weight: clampWeight(weight),
        accent: ACCENT_CYCLE[prev.length % ACCENT_CYCLE.length],
        sampleScore: 9.0,
      },
    ]);
    setSeq((n) => n + 1);
    setSavedVersionLabel(null);
  }

  function deleteCriterion(id: string) {
    setRubricCriteria((prev) => prev.filter((item) => item.id !== id));
    setSavedVersionLabel(null);
  }

  function moveCriterion(index: number, delta: -1 | 1) {
    setRubricCriteria((prev) => reorderItems(prev, index, index + delta));
    setSavedVersionLabel(null);
  }

  function addAcceptance(label: string, required: boolean) {
    const trimmed = label.trim();
    if (!trimmed) return;
    setAcceptanceCriteria((prev) => [
      ...prev,
      { id: `acc-custom-${seq}`, label: trimmed, required },
    ]);
    setSeq((n) => n + 1);
    setSavedVersionLabel(null);
  }

  function toggleAcceptanceRequired(id: string) {
    setAcceptanceCriteria((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, required: !item.required } : item,
      ),
    );
    setSavedVersionLabel(null);
  }

  function deleteAcceptance(id: string) {
    setAcceptanceCriteria((prev) => prev.filter((item) => item.id !== id));
    setSavedVersionLabel(null);
  }

  function moveAcceptance(index: number, delta: -1 | 1) {
    setAcceptanceCriteria((prev) => reorderItems(prev, index, index + delta));
    setSavedVersionLabel(null);
  }

  function saveDraft() {
    if (!evaluation.weightSummary.isValid) return;
    setSavedVersionLabel(`${activeTemplate.version} · ${new Date().toISOString().slice(11, 16)} UTC`);
  }

  return {
    globalTemplate: studioData.globalTemplate,
    templates,
    activeTemplate,
    rubricCriteria,
    acceptanceCriteria,
    evaluation,
    savedVersionLabel,
    selectTemplate,
    copyFromGlobal,
    updateWeight,
    updateCriterionTitle,
    addCriterion,
    deleteCriterion,
    moveCriterion,
    addAcceptance,
    toggleAcceptanceRequired,
    deleteAcceptance,
    moveAcceptance,
    saveDraft,
  };
}
