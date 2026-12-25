export type PresenceStatus = 'online' | 'active' | 'idle' | 'offline'

export  type CommandCenterRole = 'admin' | 'mentor'

export type ParticipantPresence = {
    id:string,
    name:string,
    role: string,
    status: PresenceStatus,
    activeMinutes: number,
    lastSeenIso: string
}

export type TeamPresence = {
    id: string,
    name: string,
    track: number | string,
    mentorId: number,
    mentorName : string,
    participants : ParticipantPresence []
}
export type reason_status = 'network_drop' | 'tab_closed' |'reconnected'

export type DisconnectLogItem = {
    id: number,
    participantName: string,
    teamName: string,
    timestamp: string,
    durationSeconds : number,
    reason : reason_status
}

