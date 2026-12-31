import {
  rankSubmissions,
  verifyCertificateCode,
  type CertificateVerificationResult,
  type RankedSubmission,
  type TransparencyPortalData,
} from '@domain/entities/TransparencyPortal';
import type { TransparencyPortalRepository } from '@domain/ports/TransparencyPortalRepository';

export interface TransparencySnapshot {
  readonly rankedSubmissions: readonly RankedSubmission[];
  readonly verificationResult: CertificateVerificationResult;
}

export function buildTransparencySnapshot(
  data: TransparencyPortalData,
  verifyCode: string,
): TransparencySnapshot {
  return {
    rankedSubmissions: rankSubmissions(data.submissions, data.rubricColumns),
    verificationResult: verifyCertificateCode(verifyCode, data.certificates),
  };
}

export class GetTransparencyPortalDataUseCase {
  constructor(private readonly repository: TransparencyPortalRepository) {}

  execute(): TransparencyPortalData {
    return this.repository.getPortalData();
  }
}
