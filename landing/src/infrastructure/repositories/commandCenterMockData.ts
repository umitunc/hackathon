import type { TeamPresence, DisconnectLogItem } from '../../domain/entities/CommandCenter';

export const mockTeams: TeamPresence[] = [
    {
    id: 'team-1',
    name: 'VeriBiliminin_Guruları',
    track: 'MachineLearning',
    mentorId: 1,
    mentorName:  'Mehmet Karabağlar',
    participants : [
        {
            id: '12',
            name: 'Hasan Kaya',
            role: 'Web Kazıyıcı',
            status: 'active',
            activeMinutes: 45,
            lastSeenIso: '2026-12-25T19:00:00Z'
        },

         {
            id: '13',
            name: 'Mert Öz',
            role: 'Data preprocessor',
            status: 'idle',
            activeMinutes: 55,
            lastSeenIso: '2026-12-25T18:54:02Z'
        },

         {
            id: '14',
            name: 'Kübra Yol',
            role: 'Veri Analisti',
            status: 'offline',
            activeMinutes: 70,
            lastSeenIso: '2026-12-25T18:49:15Z'
        },

         {
            id: '15',
            name: 'Ayşe Çırak',
            role: 'Documentor',
            status: 'online',
            activeMinutes: 80,
            lastSeenIso: '2026-12-25T19:03:48Z'
        },
    ]

},
{
    id: 'team-2',
    name: 'OlduBuis',
    track: 'FinTech',
    mentorId: 2,
    mentorName:  'Mustafa Keskin',
    participants : [
        {
            id: '16',
            name: 'Betül Tura',
            role: 'Web Kazıyıcı',
            status: 'active',
            activeMinutes: 42,
            lastSeenIso: '2026-12-25T19:02:15Z'
        },

         {
            id: '17',
            name: 'Mete Yıldırım',
            role: 'Data preprocessor',
            status: 'idle',
            activeMinutes: 88,
            lastSeenIso: '2026-12-25T18:57:34Z'
        },

         {
            id: '18',
            name: 'Duygu Yıldız',
            role: 'Veri Analisti',
            status: 'offline',
            activeMinutes: 94,
            lastSeenIso: '2026-12-25T18:48:15Z'
        },

         {
            id: '19',
            name: 'Ayşegül Çırakoğlu',
            role: 'Documentor',
            status: 'online',
            activeMinutes: 180,
            lastSeenIso: '2026-12-25T19:11:49Z'
        },
    ]
},
{
    id: 'team-3',
    name: 'EasyPeasy',
    track: 'HealthAI',
    mentorId: 3,
    mentorName:  'Gülnur Yurt',
    participants : [
        {
            id: '20',
            name: 'Barış Kara',
            role: 'Web Kazıyıcı',
            status: 'active',
            activeMinutes: 20,
            lastSeenIso: '2026-12-25T19:09:22Z'
        },

         {
            id: '21',
            name: 'Bahadır Saat',
            role: 'Data preprocessor',
            status: 'idle',
            activeMinutes: 72,
            lastSeenIso: '2026-12-25T18:57:02Z'
        },

         {
            id: '22',
            name: 'Yağmur Şafak',
            role: 'Veri Analisti',
            status: 'offline',
            activeMinutes: 110,
            lastSeenIso: '2026-12-25T18:10:15Z'
        },

         {
            id: '23',
            name: 'Zehra Oğuz',
            role: 'Documentor',
            status: 'online',
            activeMinutes: 84,
            lastSeenIso: '2026-12-25T19:05:59Z'
        },
    ]
},
];

export const mockDisconnectLogs : DisconnectLogItem[] = [
    {
        id:1,
        participantName:'Yağmur Şafak',
        teamName: 'EasyPeasy',
        timestamp : '2026-12-25T18:10:15Z',
        durationSeconds: 1200,
        reason: 'network_drop'
    },

    {
        id:2,
        participantName:'Mete Yıldırım',
        teamName: 'OlduBuis',
        timestamp : '2026-12-25T18:57:45Z',
        durationSeconds: 450,
        reason: 'tab_closed'
    },

    {
        id:3,
        participantName:'Hasan Kaya',
        teamName: 'VeriBiliminin_Guruları',
        timestamp : '2026-12-25T18:59:00Z',
        durationSeconds: 60,
        reason: 'reconnected'
    },
];
