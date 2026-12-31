import { useMemo, useState } from 'react';
import {
  canJuryScore,
  clampScore,
  type AuditedSubmission,
  type RubricWeightColumn,
  type TransparencyPortalData,
} from '@domain/entities/TransparencyPortal';
import {
  buildTransparencySnapshot,
  type TransparencySnapshot,
} from '@application/useCases/GetTransparencyPortalDataUseCase';
import { container } from '@infrastructure/di/container';

export interface UseTransparencyPortalResult {
  readonly data: TransparencyPortalData;
  readonly rubricColumns: readonly RubricWeightColumn[];
  readonly snapshot: TransparencySnapshot;
  readonly verifyCode: string;
  readonly selectedSubmissionId: string;
  readonly setVerifyCode: (code: string) => void;
  readonly setSelectedSubmissionId: (id: string) => void;
  readonly updateSubmissionScore: (
    submissionId: string,
    columnId: string,
    score: number,
  ) => void;
  readonly updateSubmissionComment: (submissionId: string, comment: string) => void;
}

export function useTransparencyPortal(): UseTransparencyPortalResult {
  const initialData = useMemo(
    () => container.getTransparencyPortalData.execute(),
    [],
  );
  const [submissions, setSubmissions] = useState<readonly AuditedSubmission[]>(
    initialData.submissions,
  );
  const [verifyCode, setVerifyCode] = useState<string>(
    initialData.certificates[0]?.code ?? '',
  );
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string>(
    initialData.submissions[0]?.id ?? '',
  );

  const snapshot = useMemo(
    () => buildTransparencySnapshot({ ...initialData, submissions }, verifyCode),
    [initialData, submissions, verifyCode],
  );

  function updateSubmissionScore(
    submissionId: string,
    columnId: string,
    score: number,
  ) {
    setSubmissions((prev) =>
      prev.map((item) => {
        if (item.id !== submissionId || !canJuryScore(item)) return item;
        return {
          ...item,
          scores: { ...item.scores, [columnId]: clampScore(score) },
        };
      }),
    );
  }

  function updateSubmissionComment(submissionId: string, comment: string) {
    setSubmissions((prev) =>
      prev.map((item) => {
        if (item.id !== submissionId || !canJuryScore(item)) return item;
        return { ...item, juryComment: comment };
      }),
    );
  }

  return {
    data: initialData,
    rubricColumns: initialData.rubricColumns,
    snapshot,
    verifyCode,
    selectedSubmissionId,
    setVerifyCode,
    setSelectedSubmissionId,
    updateSubmissionScore,
    updateSubmissionComment,
  };
}
