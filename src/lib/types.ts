export interface Player {
  id: number;
  name: string;
  position: 'QB' | 'RB' | 'WR' | 'TE' | 'K' | 'DEF';
  team: string;
  avatar: string;
  stats: {
    pastWeeks: number[];
    projected: number[];
    confidence: {
      low: number;
      high: number;
    };
    injuryRisk: 'Low' | 'Medium' | 'High';
  };
  matchup: {
    opponent: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
  };
  trends: {
    historical: number[];
  };
  insights: string;
}

export interface UserTeam {
  name: string;
  players: Player[];
}
