import type { LocaleCode } from '@domain/entities/LandingContent';

export interface CutoffMonitorCopy {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly engineTitle: string;
  readonly submissionLocked: string;
  readonly timelineTitle: string;
  readonly timelineMetaPrefix: string;
  readonly timelineMetaSuffix: string;
  readonly hardCutoffLabel: string;
  readonly validReleaseSuffix: string;
  readonly invalidPostDeadlineShort: string;
  readonly ledgerTitle: string;
  readonly filterAll: string;
  readonly filterValid: string;
  readonly filterInvalid: string;
  readonly validBadge: string;
  readonly invalidBadge: string;
  readonly backdatedHint: string;
  readonly contributorsTitle: string;
  readonly webhookVerified: string;
  readonly emptyLedger: string;
}

const COPY_BY_LOCALE: Record<LocaleCode, CutoffMonitorCopy> = {
  tr: {
    badge: 'GitHub Hard Cutoff · FR-07 & FR-08',
    title: 'GitHub Cutoff',
    highlight: 'Motoru',
    subtitle:
      'ends_at anından sonraki tüm commit ve release kayıtları (backdated push dahil) otomatik olarak geçersiz işaretlenir.',
    engineTitle: 'GitHub Cutoff Engine',
    submissionLocked: 'TESLİM KİLİTLENDİ',
    timelineTitle: 'COMMIT & RELEASE ZAMAN ÇİZELGESİ',
    timelineMetaPrefix: 'Dal:',
    timelineMetaSuffix: 'cutoff kilidi aktif',
    hardCutoffLabel: 'ends_at KESİN CUTOFF',
    validReleaseSuffix: 'GEÇERLİ',
    invalidPostDeadlineShort: 'GEÇERSİZ · CUTOFF SONRASI',
    ledgerTitle: 'Commit Defteri',
    filterAll: 'Tümü',
    filterValid: 'Geçerli',
    filterInvalid: 'Geçersiz',
    validBadge: 'GEÇERLİ',
    invalidBadge: 'GEÇERSİZ (CUTOFF SONRASI)',
    backdatedHint: 'Geri tarihli commit — push cutoff sonrası yapıldı',
    contributorsTitle: 'Katkıcı Aktivitesi',
    webhookVerified: 'GitHub Webhook · Doğrulandı',
    emptyLedger: 'Seçilen filtrede commit kaydı bulunamadı.',
  },
  en: {
    badge: 'GitHub Hard Cutoff · FR-07 & FR-08',
    title: 'GitHub Cutoff',
    highlight: 'Engine',
    subtitle:
      'All commits and releases pushed after ends_at (including backdated commits) are automatically marked invalid.',
    engineTitle: 'GitHub Cutoff Engine',
    submissionLocked: 'SUBMISSION LOCKED',
    timelineTitle: 'COMMIT & RELEASE TIMELINE',
    timelineMetaPrefix: 'Track:',
    timelineMetaSuffix: 'cutoff enforcing active',
    hardCutoffLabel: 'ends_at HARD CUTOFF',
    validReleaseSuffix: 'VALID',
    invalidPostDeadlineShort: 'INVALID · POST-DEADLINE',
    ledgerTitle: 'Commit Ledger',
    filterAll: 'All',
    filterValid: 'Valid',
    filterInvalid: 'Invalid',
    validBadge: 'VALID',
    invalidBadge: 'INVALID (POST-DEADLINE)',
    backdatedHint: 'Backdated commit — pushed after cutoff',
    contributorsTitle: 'Contributor Activity',
    webhookVerified: 'GitHub Webhook · Verified',
    emptyLedger: 'No commits match the selected filter.',
  },
};

export function getCutoffMonitorCopy(locale: LocaleCode): CutoffMonitorCopy {
  return COPY_BY_LOCALE[locale];
}
