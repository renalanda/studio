"use client";

import Image from "next/image";
import { BarChart, ShieldCheck, Star, Users } from "lucide-react";
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TeamNameGenerator } from "@/components/team-name-generator";
import type { UserTeam, Player } from "@/lib/types";

interface MyTeamProps {
  team: UserTeam;
}

const positionOrder: Record<Player["position"], number> = {
  QB: 1,
  RB: 2,
  WR: 3,
  TE: 4,
  K: 5,
  DEF: 6,
};

export function MyTeam({ team }: MyTeamProps) {
  const optimalLineup = [...team.players]
    .sort((a, b) => b.stats.projected[0] - a.stats.projected[0])
    .slice(0, 6);

  const teamStrengthData = [
    { position: "QB", score: team.players.filter(p => p.position === 'QB').reduce((acc, p) => acc + p.stats.projected[0], 0) },
    { position: "RB", score: team.players.filter(p => p.position === 'RB').reduce((acc, p) => acc + p.stats.projected[0], 0) },
    { position: "WR", score: team.players.filter(p => p.position === 'WR').reduce((acc, p) => acc + p.stats.projected[0], 0) },
    { position: "TE", score: team.players.filter(p => p.position === 'TE').reduce((acc, p) => acc + p.stats.projected[0], 0) },
  ].map(d => ({...d, score: Math.round(d.score)}));

  const tradeCandidates = [...team.players]
    .sort((a, b) => a.stats.projected.reduce((x, y) => x + y) - b.stats.projected.reduce((x, y) => x + y))
    .slice(0, 2);

  return (
    <div className="grid auto-rows-max items-start gap-4 lg:grid-cols-3 lg:gap-8">
      <div className="grid auto-rows-max items-start gap-4 lg:col-span-2">
        <TeamNameGenerator initialTeamName={team.name} />
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Star className="h-6 w-6 text-accent"/>Optimal Lineup: Week 1</CardTitle>
            <CardDescription>
              Recommended starting lineup based on matchups and projections.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Player</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead className="text-right">Projected Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {optimalLineup.map((player) => (
                  <TableRow key={player.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage data-ai-hint="football player" src={`https://picsum.photos/seed/${player.id}/100/100`} />
                          <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="font-medium">{player.name}</div>
                      </div>
                    </TableCell>
                    <TableCell>{player.position}</TableCell>
                    <TableCell className="text-right font-semibold">{player.stats.projected[0].toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart className="h-6 w-6 text-primary"/>Team Analyzer</CardTitle>
            <CardDescription>Positional strengths and weaknesses.</CardDescription>
          </CardHeader>
          <CardContent>
             <ResponsiveContainer width="100%" height={200}>
              <RechartsBarChart data={teamStrengthData} layout="vertical" margin={{ left: -10 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="position" type="category" tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} background={{ fill: 'hsl(var(--secondary))', radius: 4 }} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-6 w-6 text-primary"/>Full Roster</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
             {team.players.sort((a, b) => positionOrder[a.position] - positionOrder[b.position]).map(player => (
                <div key={player.id} className="flex items-center gap-4">
                    <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage data-ai-hint="football player" src={`https://picsum.photos/seed/${player.id}/100/100`} />
                        <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{player.name}</p>
                        <p className="text-sm text-muted-foreground">{player.position} - {player.team}</p>
                    </div>
                    <div className="ml-auto font-medium">
                        {tradeCandidates.some(c => c.id === player.id) && <Badge variant="destructive">Drop Candidate</Badge>}
                    </div>
                </div>
             ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
