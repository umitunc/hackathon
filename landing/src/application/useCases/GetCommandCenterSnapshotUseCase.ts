import { CommandCenterRole , TeamPresence } from '../../domain/entities/CommandCenter';

export function getCommandCenterSnapshot(
    role: CommandCenterRole,
    teams: TeamPresence[],
    mentorId?: number
): TeamPresence[] {
     const filteredTeams =
        role === 'admin' 
        ? teams
        : teams.filter((team) => team.mentorId === mentorId);

    return filteredTeams.map((team)=> ({ ...team, participants: [...team.participants].sort((a,b)=>(b.activeMinutes - a.activeMinutes))}))

}