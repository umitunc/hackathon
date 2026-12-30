import type { CriterionDiffStatus } from '@domain/entities/ConstitutionStudio';
import type { LocaleCode } from '@domain/entities/LandingContent';

export interface ConstitutionStudioCopy {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly studioTitle: string;
  readonly overrideActive: string;
  readonly globalBaseline: string;
  readonly totalWeightValid: string;
  readonly totalWeightInvalidPrefix: string;
  readonly remainingLabel: string;
  readonly excessLabel: string;
  readonly inheritancePrefix: string;
  readonly rubricTitle: string;
  readonly rubricSubtitle: string;
  readonly copyGlobalBtn: string;
  readonly saveBtn: string;
  readonly saveLockedHint: string;
  readonly savedPrefix: string;
  readonly addCriterionBtn: string;
  readonly criterionTitlePlaceholder: string;
  readonly criterionDescPlaceholder: string;
  readonly removedFromGlobalLabel: string;
  readonly moveUpLabel: string;
  readonly moveDownLabel: string;
  readonly deleteLabel: string;
  readonly diffLabels: Record<CriterionDiffStatus, string>;
  readonly juryTitle: string;
  readonly jurySubtitle: string;
  readonly lockedForReview: string;
  readonly calculatedScoreLabel: string;
  readonly scorePausedNotice: string;
  readonly coiTitle: string;
  readonly coiSubtitle: string;
  readonly submitScorePreviewBtn: string;
  readonly acceptanceTitle: string;
  readonly acceptancePlaceholder: string;
  readonly requiredBadge: string;
  readonly optionalBadge: string;
  readonly addAcceptanceBtn: string;
  readonly versionsTitle: string;
}

const COPY_BY_LOCALE: Record<LocaleCode, ConstitutionStudioCopy> = {
  tr: {
    badge: 'Anayasa & Rubrik Stüdyosu · FR-03',
    title: 'Anayasa & Rubrik',
    highlight: 'Stüdyosu',
    subtitle:
      'Global şablondan miras alın, ağırlıkları canlı %100 doğrulamasıyla düzenleyin ve jüri skor etkisini anında görün.',
    studioTitle: 'Constitution & Rubric Studio',
    overrideActive: 'OVERRIDE AKTİF',
    globalBaseline: 'GLOBAL ŞABLON',
    totalWeightValid: 'TOPLAM AĞIRLIK: %100 GEÇERLİ',
    totalWeightInvalidPrefix: 'TOPLAM AĞIRLIK:',
    remainingLabel: 'eksik',
    excessLabel: 'fazla',
    inheritancePrefix: 'Anayasa Mirası:',
    rubricTitle: 'Ağırlıklı Jüri Rubriği',
    rubricSubtitle: 'Kriter ağırlıklarını düzenleyin · Toplam tam %100 olmalıdır',
    copyGlobalBtn: 'Global Anayasadan Kopyala',
    saveBtn: 'Taslağı Kaydet',
    saveLockedHint: 'Toplam %100 olmadığı için kaydetme kilitli',
    savedPrefix: 'Kaydedildi:',
    addCriterionBtn: 'Kriter Ekle',
    criterionTitlePlaceholder: 'Yeni kriter başlığı',
    criterionDescPlaceholder: 'Kısa açıklama',
    removedFromGlobalLabel: 'Global şablondan kaldırılanlar:',
    moveUpLabel: 'Yukarı taşı',
    moveDownLabel: 'Aşağı taşı',
    deleteLabel: 'Sil',
    diffLabels: {
      global: 'Global',
      modified: 'Değiştirildi',
      added: 'Yeni Eklendi',
    },
    juryTitle: 'Jüri Değerlendirme Kartı',
    jurySubtitle: 'Canlı ağırlık önizleme paneli',
    lockedForReview: 'İNCELEMEYE KİLİTLİ',
    calculatedScoreLabel: 'Hesaplanan Ağırlıklı Skor:',
    scorePausedNotice: 'Ağırlık toplamı %100 olunca hesaplanır',
    coiTitle: 'COI Beyanı İmzalandı',
    coiSubtitle: 'Çıkar çatışması tespit edilmedi',
    submitScorePreviewBtn: 'Doğrulanmış Skoru Gönder (Önizleme)',
    acceptanceTitle: 'Kabul Kriterleri',
    acceptancePlaceholder: 'Yeni kabul kriteri ekle',
    requiredBadge: 'Zorunlu',
    optionalBadge: 'Opsiyonel',
    addAcceptanceBtn: 'Ekle',
    versionsTitle: 'Versiyon Geçmişi',
  },
  en: {
    badge: 'Constitution & Rubric Studio · FR-03',
    title: 'Constitution & Rubric',
    highlight: 'Studio',
    subtitle:
      'Inherit from the global template, adjust criteria with live 100% validation, and preview jury score impact instantly.',
    studioTitle: 'Constitution & Rubric Studio',
    overrideActive: 'OVERRIDE ACTIVE',
    globalBaseline: 'GLOBAL BASELINE',
    totalWeightValid: 'TOTAL WEIGHT: 100% VALID',
    totalWeightInvalidPrefix: 'TOTAL WEIGHT:',
    remainingLabel: 'remaining',
    excessLabel: 'excess',
    inheritancePrefix: 'Constitution Inheritance:',
    rubricTitle: 'Weighted Jury Rubric',
    rubricSubtitle: 'Adjust weights across track criteria · Total must equal 100%',
    copyGlobalBtn: 'Copy from Global Constitution',
    saveBtn: 'Save Draft',
    saveLockedHint: 'Save is locked until total equals 100%',
    savedPrefix: 'Saved:',
    addCriterionBtn: 'Add Criterion',
    criterionTitlePlaceholder: 'New criterion title',
    criterionDescPlaceholder: 'Short description',
    removedFromGlobalLabel: 'Removed from global:',
    moveUpLabel: 'Move up',
    moveDownLabel: 'Move down',
    deleteLabel: 'Delete',
    diffLabels: {
      global: 'Global',
      modified: 'Modified',
      added: 'Added',
    },
    juryTitle: 'Jury Evaluation Card',
    jurySubtitle: 'Live weighted score preview panel',
    lockedForReview: 'LOCKED FOR REVIEW',
    calculatedScoreLabel: 'Calculated Weighted Score:',
    scorePausedNotice: 'Available once total equals 100%',
    coiTitle: 'COI Declaration Signed',
    coiSubtitle: 'Conflicts of interest verified none',
    submitScorePreviewBtn: 'Submit Verified Score (Preview)',
    acceptanceTitle: 'Acceptance Criteria',
    acceptancePlaceholder: 'Add new acceptance criterion',
    requiredBadge: 'Required',
    optionalBadge: 'Optional',
    addAcceptanceBtn: 'Add',
    versionsTitle: 'Version History',
  },
};

export function getConstitutionStudioCopy(
  locale: LocaleCode,
): ConstitutionStudioCopy {
  return COPY_BY_LOCALE[locale];
}
