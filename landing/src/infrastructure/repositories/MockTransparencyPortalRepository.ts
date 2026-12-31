import type { TransparencyPortalData } from '@domain/entities/TransparencyPortal';
import type { TransparencyPortalRepository } from '@domain/ports/TransparencyPortalRepository';
import { mockTransparencyPortalData } from '@infrastructure/repositories/transparencyPortalMockData';

export class MockTransparencyPortalRepository
  implements TransparencyPortalRepository
{
  getPortalData(): TransparencyPortalData {
    return mockTransparencyPortalData;
  }
}
