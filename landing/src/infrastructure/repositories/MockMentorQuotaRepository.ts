import type { MentorQuotaData } from '@domain/entities/MentorQuota';
import type { MentorQuotaRepository } from '@domain/ports/MentorQuotaRepository';
import { mockMentorQuotaData } from '@infrastructure/repositories/mentorQuotaMockData';

export class MockMentorQuotaRepository implements MentorQuotaRepository {
  getQuotaData(): MentorQuotaData {
    return mockMentorQuotaData;
  }
}
