export type PresenceStatus = 'online' | 'active' | 'idle' | 'offline';

export type CommandCenterRole = 'admin' | 'mentor';

export type SessionEventType = 'network_drop' | 'tab_closed' | 'reconnected';

export type CommandCenterSnapshotScope =
  | { readonly role: 'admin' }
  | { readonly role: 'mentor'; readonly mentorId: string };

export interface ParticipantPresence {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly status: PresenceStatus;
  readonly activeMinutes: number;
  readonly lastSeenIso: string;
}

export interface TeamPresence {
  readonly id: string;
  readonly name: string;
  readonly track: string;
  readonly mentorId: string;
  readonly mentorName: string;
  readonly participants: readonly ParticipantPresence[];
}

export interface DisconnectLogItem {
  readonly id: string;
  readonly participantId: string;
  readonly participantName: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly timestampIso: string;
  readonly durationSeconds: number;
  readonly eventType: SessionEventType;
}

export interface MentorOption {
  readonly id: string;
  readonly name: string;
}

export interface CommandCenterSnapshot {
  readonly teams: readonly TeamPresence[];
  readonly disconnectLogs: readonly DisconnectLogItem[];
  readonly mentors: readonly MentorOption[];
}
