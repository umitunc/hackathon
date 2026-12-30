import type { ConstitutionStudioData } from '@domain/entities/ConstitutionStudio';
import type { ConstitutionStudioRepository } from '@domain/ports/ConstitutionStudioRepository';
import { mockConstitutionStudioData } from '@infrastructure/repositories/constitutionStudioMockData';

export class MockConstitutionStudioRepository
  implements ConstitutionStudioRepository
{
  getStudioData(): ConstitutionStudioData {
    return mockConstitutionStudioData;
  }
}
