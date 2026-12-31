import type { LocaleCode } from '@domain/entities/LandingContent';

export interface TransparencyPortalCopy {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly portalTitle: string;
  readonly auditedBadge: string;
  readonly leaderboardTitle: string;
  readonly leaderboardSubtitle: string;
  readonly colTeam: string;
  readonly colTotal: string;
  readonly colHash: string;
  readonly pointsUnit: string;
  readonly weightDistTitle: string;
  readonly certTitle: string;
  readonly certVerifiedBadge: string;
  readonly certNotFoundBadge: string;
  readonly certPresentedTo: string;
  readonly certFinalScore: string;
  readonly certCaption: string;
  readonly certCryptoPrefix: string;
  readonly certCommittee: string;
  readonly certProof: string;
  readonly certLookupPlaceholder: string;
  readonly certNotFoundText: string;
  readonly juryPanelTitle: string;
  readonly juryPanelSubtitle: string;
  readonly coiLockedBadge: string;
  readonly coiLockedMessage: string;
  readonly commentLabel: string;
  readonly commentPlaceholder: string;
  readonly lockedReleasePrefix: string;
}

const COPY_BY_LOCALE: Record<LocaleCode, TransparencyPortalCopy> = {
  tr: {
    badge: 'Şeffaflık, Jüri & Sertifika · FR-09–11',
    title: 'Şeffaflık Portalı &',
    highlight: 'Sertifika',
    subtitle:
      'Kriter bazlı denetlenmiş skor kırılımı, COI korumalı jüri değerlendirme alanı ve /verify/{code} sertifika doğrulaması.',
    portalTitle: 'Public Transparency Portal',
    auditedBadge: '%100 DENETLENMİŞ SONUÇLAR',
    leaderboardTitle: 'Şeffaf Jüri Puan Kırılımı',
    leaderboardSubtitle: 'Canlı denetlenmiş sıralama ve kriptografik hash doğrulaması',
    colTeam: 'Takım',
    colTotal: 'Toplam',
    colHash: 'Denetim Hash',
    pointsUnit: 'puan',
    weightDistTitle: 'Puan Ağırlık Dağılımı',
    certTitle: 'Doğrulanabilir Sertifika Önizleme',
    certVerifiedBadge: 'DOĞRULANMIŞ ORİJİNAL',
    certNotFoundBadge: 'BULUNAMADI',
    certPresentedTo: 'Takdim Edilen',
    certFinalScore: 'Final Skoru:',
    certCaption: 'Üstün inovasyon, mimari bütünlük ve UX tasarım mükemmelliği için.',
    certCryptoPrefix: 'Kriptografik Doğrulandı · /verify/',
    certCommittee: 'Jüri Komitesi',
    certProof: 'Kriptografik Kanıt',
    certLookupPlaceholder: 'Sertifika kodu (ör. TRG-2027-8F3C)',
    certNotFoundText: 'Bu doğrulama koduna ait onaylı sertifika kaydı bulunamadı.',
    juryPanelTitle: 'Jüri Değerlendirme Paneli (COI Korumalı)',
    juryPanelSubtitle: 'Kilitli teslimler üzerinde canlı rubrik puanlama simülasyonu',
    coiLockedBadge: 'COI KİLİTLİ',
    coiLockedMessage:
      'Bu takım aktif jürinin (Dr. Elena Vance) 1:1 mentörlüğünü yaptığı takım olduğu için puanlama otomatik olarak engellendi.',
    commentLabel: 'Jüri Yorumu',
    commentPlaceholder: 'Değerlendirme notu yazın...',
    lockedReleasePrefix: 'Kilitli teslim:',
  },
  en: {
    badge: 'Transparency, Jury & Certificate · FR-09–11',
    title: 'Transparency Portal &',
    highlight: 'Certificate',
    subtitle:
      'Audited per-criterion score breakdown, COI-protected jury evaluation workspace, and /verify/{code} certificate lookup.',
    portalTitle: 'Public Transparency Portal',
    auditedBadge: '100% AUDITED RESULTS',
    leaderboardTitle: 'Transparent Jury Score Breakdown',
    leaderboardSubtitle: 'Live audited leaderboard and cryptographic hash verification',
    colTeam: 'Team',
    colTotal: 'Total',
    colHash: 'Audit Hash',
    pointsUnit: 'pts',
    weightDistTitle: 'Score Weight Distribution',
    certTitle: 'Verifiable Certificate Preview',
    certVerifiedBadge: 'VERIFIED ORIGINAL',
    certNotFoundBadge: 'NOT FOUND',
    certPresentedTo: 'Presented to',
    certFinalScore: 'Final Score:',
    certCaption: 'For outstanding innovation, architectural integrity, and UX design excellence.',
    certCryptoPrefix: 'Cryptographically Verified · /verify/',
    certCommittee: 'Jury Committee',
    certProof: 'Cryptographic Proof',
    certLookupPlaceholder: 'Certificate code (e.g. TRG-2027-8F3C)',
    certNotFoundText: 'No verified certificate record was found for this code.',
    juryPanelTitle: 'Jury Evaluation Panel (COI-Protected)',
    juryPanelSubtitle: 'Live rubric scoring simulation on locked cutoff submissions',
    coiLockedBadge: 'COI LOCKED',
    coiLockedMessage:
      'Scoring is automatically blocked because the active jury member (Dr. Elena Vance) is the assigned 1:1 mentor for this team.',
    commentLabel: 'Jury Comment',
    commentPlaceholder: 'Write evaluation feedback...',
    lockedReleasePrefix: 'Locked release:',
  },
};

export function getTransparencyPortalCopy(
  locale: LocaleCode,
): TransparencyPortalCopy {
  return COPY_BY_LOCALE[locale];
}
