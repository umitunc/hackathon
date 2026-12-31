import type { TransparencyPortalData } from '@domain/entities/TransparencyPortal';

export interface TransparencyPortalRepository {
  getPortalData(): TransparencyPortalData;
}
