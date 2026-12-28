import type {
  PresenceStatus,
  SessionEventType,
} from '@domain/entities/CommandCenter';
import type { LocaleCode } from '@domain/entities/LandingContent';

export interface CommandCenterCopy {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
  readonly allTeamsLabel: string;
  readonly mentorPrefix: string;
  readonly participantsUnit: string;
  readonly minutesUnit: string;
  readonly emptyMessage: string;
  readonly logsTitle: string;
  readonly logsEmptyMessage: string;
  readonly statusLabels: Record<PresenceStatus, string>;
  readonly eventLabels: Record<SessionEventType, string>;
}

const COPY_BY_LOCALE: Record<LocaleCode, CommandCenterCopy> = {
  tr: {
    badge: 'Canlı Oturum Önizleme',
    title: 'Komuta',
    highlight: 'Merkezi',
    subtitle:
      'Örnek WebSocket heartbeat verileriyle admin ve 1:1 mentör görünümleri arasında geçiş yapın.',
    allTeamsLabel: 'Tüm Takımlar (Admin)',
    mentorPrefix: 'Mentör:',
    participantsUnit: 'katılımcı',
    minutesUnit: 'dk',
    emptyMessage: 'Bu görünümde eşleşen takım bulunamadı.',
    logsTitle: 'Oturum Kesinti ve Yeniden Bağlanma Kayıtları',
    logsEmptyMessage: 'Bu görünüm için kayıtlı oturum olayı yok.',
    statusLabels: {
      online: 'Çevrimiçi',
      active: 'Aktif',
      idle: 'Boşta',
      offline: 'Çevrimdışı',
    },
    eventLabels: {
      network_drop: 'Bağlantı Koptu',
      tab_closed: 'Sekme Kapandı',
      reconnected: 'Yeniden Bağlandı',
    },
  },
  en: {
    badge: 'Live Session Preview',
    title: 'Command',
    highlight: 'Center',
    subtitle:
      'Switch between admin and 1:1 mentor views using sample WebSocket heartbeat data.',
    allTeamsLabel: 'All Teams (Admin)',
    mentorPrefix: 'Mentor:',
    participantsUnit: 'participants',
    minutesUnit: 'min',
    emptyMessage: 'No teams found in this view.',
    logsTitle: 'Session Disconnect & Reconnect Logs',
    logsEmptyMessage: 'No session events recorded for this view.',
    statusLabels: {
      online: 'Online',
      active: 'Active',
      idle: 'Idle',
      offline: 'Offline',
    },
    eventLabels: {
      network_drop: 'Network Drop',
      tab_closed: 'Tab Closed',
      reconnected: 'Reconnected',
    },
  },
};

export function getCommandCenterCopy(locale: LocaleCode): CommandCenterCopy {
  return COPY_BY_LOCALE[locale];
}
