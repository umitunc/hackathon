import type { LocaleCode } from '@domain/entities/LandingContent';

export interface MentorQuotaCopy {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly heading: string;
  readonly quotaRuleChip: string;
  readonly acceptedPrefix: string;
  readonly approvedMentorsSuffix: string;
  readonly fullLabel: string;
  readonly prizeLabel: string;
  readonly eventDateLabel: string;
  readonly modeHybrid: string;
  readonly matchedBadge: string;
  readonly activeBadge: string;
  readonly checkInNoteBtn: string;
  readonly saveNoteBtn: string;
  readonly notePlaceholder: string;
  readonly releaseSlotBtn: string;
  readonly waitlistTitle: string;
  readonly waitlistBadge: string;
  readonly positionPrefix: string;
  readonly acceptBtn: string;
  readonly rejectBtn: string;
  readonly noticeWaitlistFull: string;
  readonly noticeAcceptedMatched: string;
  readonly noticeRejected: string;
  readonly resetDemoBtn: string;
  readonly qrTitle: string;
  readonly qrVerifiedBadge: string;
  readonly qrPendingBadge: string;
  readonly qrConfirmBtn: string;
  readonly coiTitle: string;
  readonly coiHeadline: string;
  readonly coiGuardBadge: string;
  readonly coiBodyPrefix: string;
  readonly coiBodySuffix: string;
  readonly coiTeamTag: string;
}

const COPY_BY_LOCALE: Record<LocaleCode, MentorQuotaCopy> = {
  tr: {
    badge: '1:1 Mentör Kontenjanı & QR · FR-04 & FR-05',
    title: 'Mentör Kontenjanı &',
    highlight: 'QR Check-in',
    subtitle:
      'Kabul edilen takım sayısı onaylı mentör sayısını aşamaz; kontenjan dolduğunda başvurular otomatik yedek listeye alınır.',
    heading: '1:1 Mentor Quota & Team Matching',
    quotaRuleChip: 'teams <= mentors',
    acceptedPrefix: 'KABUL EDİLEN TAKIM:',
    approvedMentorsSuffix: 'ONAYLI MENTÖR',
    fullLabel: 'DOLU',
    prizeLabel: 'Ödül Havuzu',
    eventDateLabel: '12–14 Şubat 2027',
    modeHybrid: 'HİBRİT',
    matchedBadge: '1:1 EŞLEŞTİ',
    activeBadge: 'AKTİF',
    checkInNoteBtn: 'Check-in Notu',
    saveNoteBtn: 'Notu Kaydet',
    notePlaceholder: 'Mentörlük check-in notu yazın...',
    releaseSlotBtn: 'Reddet / Kontenjan Aç',
    waitlistTitle: 'Otomatik Yedek Liste (Waitlist)',
    waitlistBadge: 'YEDEKTE',
    positionPrefix: 'Sıra #',
    acceptBtn: 'Kabul Dene',
    rejectBtn: 'Reddet',
    noticeWaitlistFull:
      'Kontenjan Dolu — Otomatik Yedek Liste (Waitlist): Yeni takım kabul etmek için önce mevcut bir kontenjanı açın.',
    noticeAcceptedMatched:
      'Takım kabul edildi ve boş olan onaylı mentörle 1:1 eşleştirildi.',
    noticeRejected:
      'Takım reddedildi; 1 mentör kontenjanı yeniden müsait duruma geçti.',
    resetDemoBtn: 'Örneği Sıfırla',
    qrTitle: 'Fiziksel Mekan QR Check-in',
    qrVerifiedBadge: 'DOĞRULANDI',
    qrPendingBadge: 'ONAY BEKLİYOR',
    qrConfirmBtn: 'QR Check-in Onayla',
    coiTitle: 'COI Auto-Guard',
    coiHeadline: 'Mentör = Jüri Çatışması Otomatik Engellendi',
    coiGuardBadge: 'KORUMA AKTİF',
    coiBodyPrefix: 'Aktif korunan 1:1 çift:',
    coiBodySuffix: '— tüm puanlama turlarında otomatik çıkar çatışması kilidi çalışır.',
    coiTeamTag: 'COI Korumalı',
  },
  en: {
    badge: '1:1 Mentor Quota & QR · FR-04 & FR-05',
    title: 'Mentor Quota &',
    highlight: 'QR Check-in',
    subtitle:
      'Accepted teams can never exceed approved mentors; once full, applicants automatically route to the waitlist.',
    heading: '1:1 Mentor Quota & Team Matching',
    quotaRuleChip: 'teams <= mentors',
    acceptedPrefix: 'ACCEPTED TEAMS:',
    approvedMentorsSuffix: 'APPROVED MENTORS',
    fullLabel: 'FULL',
    prizeLabel: 'Prize Pool',
    eventDateLabel: 'Feb 12–14, 2027',
    modeHybrid: 'HYBRID',
    matchedBadge: '1:1 MATCHED',
    activeBadge: 'ACTIVE',
    checkInNoteBtn: 'Check-in Note',
    saveNoteBtn: 'Save Note',
    notePlaceholder: 'Write a mentorship check-in note...',
    releaseSlotBtn: 'Reject / Free Slot',
    waitlistTitle: 'Auto-Waitlist Queue',
    waitlistBadge: 'WAITLISTED',
    positionPrefix: 'Position #',
    acceptBtn: 'Try Accept',
    rejectBtn: 'Reject',
    noticeWaitlistFull:
      'Quota Full — Auto-Waitlist Active: Free up a mentor slot before accepting another team.',
    noticeAcceptedMatched:
      'Team accepted and matched 1:1 with the available approved mentor.',
    noticeRejected:
      'Team rejected; 1 approved mentor slot is now available.',
    resetDemoBtn: 'Reset Demo',
    qrTitle: 'Physical Venue QR Check-in',
    qrVerifiedBadge: 'VERIFIED',
    qrPendingBadge: 'PENDING SCAN',
    qrConfirmBtn: 'Verify QR Check-in',
    coiTitle: 'COI Auto-Guard',
    coiHeadline: 'Mentor = Jury Conflict Blocked Automatically',
    coiGuardBadge: 'GUARD ACTIVE',
    coiBodyPrefix: 'Protected 1:1 pairs:',
    coiBodySuffix: '— automatic conflict of interest protection running across judging rounds.',
    coiTeamTag: 'COI Guarded',
  },
};

export function getMentorQuotaCopy(locale: LocaleCode): MentorQuotaCopy {
  return COPY_BY_LOCALE[locale];
}
