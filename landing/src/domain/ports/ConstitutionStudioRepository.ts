import type { ConstitutionStudioData } from '@domain/entities/ConstitutionStudio';

export interface ConstitutionStudioRepository {
  getStudioData(): ConstitutionStudioData;
}
