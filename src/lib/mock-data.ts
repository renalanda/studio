import type { Player, UserTeam } from "./types";

export const players: Player[] = [
  {
    id: 1,
    name: "Patrick Mahomes",
    position: "QB",
    team: "KC",
    avatar: "player1",
    stats: {
      pastWeeks: [25.4, 22.1, 28.9],
      projected: [24.5, 26.1, 23.0],
      confidence: { low: 20, high: 30 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "LV", difficulty: "Easy" },
    trends: { historical: [20, 22, 25, 24, 28] },
    insights: "Mahomes has a history of high performance against the Raiders' defense, which has struggled against deep passes. Expect a high yardage game with multiple touchdown potential.",
  },
  {
    id: 2,
    name: "Christian McCaffrey",
    position: "RB",
    team: "SF",
    avatar: "player2",
    stats: {
      pastWeeks: [30.1, 28.5, 25.2],
      projected: [27.8, 25.5, 26.3],
      confidence: { low: 22, high: 32 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "LAR", difficulty: "Medium" },
    trends: { historical: [25, 28, 30, 27, 26] },
    insights: "McCaffrey is a dual-threat powerhouse. The Rams have a solid run defense, but his involvement in the passing game gives him a very high floor.",
  },
  {
    id: 3,
    name: "Justin Jefferson",
    position: "WR",
    team: "MIN",
    avatar: "player3",
    stats: {
      pastWeeks: [22.5, 18.9, 26.3],
      projected: [21.5, 23.8, 20.1],
      confidence: { low: 15, high: 28 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "GB", difficulty: "Hard" },
    trends: { historical: [18, 20, 22, 26, 21] },
    insights: "Facing a tough Packers secondary, but Jefferson's target share is elite. He remains a WR1, though his ceiling might be slightly lower this week.",
  },
  {
    id: 4,
    name: "Travis Kelce",
    position: "TE",
    team: "KC",
    avatar: "player4",
    stats: {
      pastWeeks: [15.8, 20.1, 17.4],
      projected: [18.2, 19.5, 17.9],
      confidence: { low: 12, high: 24 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "LV", difficulty: "Easy" },
    trends: { historical: [15, 17, 20, 18, 19] },
    insights: "Kelce is Mahomes' top target and a mismatch for most linebackers and safeties. The Raiders matchup is highly favorable.",
  },
  {
    id: 5,
    name: "Lamar Jackson",
    position: "QB",
    team: "BAL",
    avatar: "player5",
    stats: {
      pastWeeks: [28.2, 24.5, 26.7],
      projected: [25.1, 23.9, 27.2],
      confidence: { low: 18, high: 33 },
      injuryRisk: "Medium",
    },
    matchup: { opponent: "PIT", difficulty: "Hard" },
    trends: { historical: [22, 24, 28, 26, 25] },
    insights: "Jackson's rushing ability provides a high floor, but the Steelers' defense is notoriously tough. His passing game will be tested.",
  },
  {
    id: 6,
    name: "Saquon Barkley",
    position: "RB",
    team: "PHI",
    avatar: "player6",
    stats: {
      pastWeeks: [19.5, 21.3, 15.8],
      projected: [20.1, 18.7, 22.4],
      confidence: { low: 14, high: 26 },
      injuryRisk: "High",
    },
    matchup: { opponent: "DAL", difficulty: "Hard" },
    trends: { historical: [22, 21, 19, 15, 20] },
    insights: "A high-volume role in a potent offense, but faces a stout Cowboys run defense. His injury history adds a layer of risk.",
  },
  {
    id: 7,
    name: "CeeDee Lamb",
    position: "WR",
    team: "DAL",
    avatar: "player7",
    stats: {
      pastWeeks: [24.1, 20.2, 28.5],
      projected: [22.8, 24.1, 23.3],
      confidence: { low: 17, high: 30 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "PHI", difficulty: "Easy" },
    trends: { historical: [20, 24, 22, 28, 23] },
    insights: "Lamb thrives against the Eagles' secondary, which has been vulnerable to top receivers. Expect a high target volume and significant yardage.",
  },
  {
    id: 8,
    name: "Mark Andrews",
    position: "TE",
    team: "BAL",
    avatar: "player8",
    stats: {
      pastWeeks: [12.4, 16.9, 9.8],
      projected: [14.5, 15.1, 13.9],
      confidence: { low: 8, high: 20 },
      injuryRisk: "Medium",
    },
    matchup: { opponent: "PIT", difficulty: "Hard" },
    trends: { historical: [10, 12, 16, 14, 15] },
    insights: "Andrews is a red-zone threat, but the Steelers are effective at limiting tight end production. Touchdown dependency is high this week.",
  },
  {
    id: 9,
    name: "Justin Tucker",
    position: "K",
    team: "BAL",
    avatar: "player9",
    stats: {
      pastWeeks: [10, 12, 8],
      projected: [9.5, 10.1, 8.8],
      confidence: { low: 6, high: 14 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "PIT", difficulty: "Medium" },
    trends: { historical: [8, 10, 12, 9, 10] },
    insights: "The most reliable kicker in the league. A tough divisional matchup could lead to more field goal attempts if drives stall.",
  },
  {
    id: 10,
    name: "San Francisco 49ers",
    position: "DEF",
    team: "SF",
    avatar: "player10",
    stats: {
      pastWeeks: [14, 9, 11],
      projected: [10.2, 11.5, 9.9],
      confidence: { low: 7, high: 15 },
      injuryRisk: "Low",
    },
    matchup: { opponent: "LAR", difficulty: "Medium" },
    trends: { historical: [9, 11, 14, 10, 11] },
    insights: "An elite defensive line that can generate pressure consistently. They are a top-tier fantasy defense capable of creating turnovers.",
  },
];

export const myTeam: UserTeam = {
  name: "Gridiron Gurus",
  players: [
    players[0], // Mahomes
    players[1], // McCaffrey
    players[6], // Lamb
    players[7], // Andrews
    players[8], // Tucker
    players[9], // 49ers
    players[2], // Jefferson (on bench)
    players[5], // Barkley (on bench)
  ],
};

export const draftPicks: Player[] = [
    players[1],
    players[6],
]
