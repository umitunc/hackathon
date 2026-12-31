import type { MentorQuotaData } from '@domain/entities/MentorQuota';

export interface MentorQuotaRepository {
  getQuotaData(): MentorQuotaData;
}
