"use client";

import Image from "next/image";
import { BarChart, Trophy, Users } from "lucide-react";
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
import type { Player } from "@/lib/types";

interface DraftOptimizerProps {
  allPlayers: Player[];
  userPicks: Player[];
}

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
};

export function DraftOptimizer({ allPlayers, userPicks }: DraftOptimizerProps) {
  const currentPickNumber = userPicks.length + 1;
  const recommendations = allPlayers
    .filter((p) => !userPicks.some((up) => up.id === p.id))
    .sort((a, b) => b.stats.projected.reduce((x, y) => x + y, 0) - a.stats.projected.reduce((x, y) => x + y, 0))
    .slice(0, 3);
  
  const teamStrengthData = [
    { position: 'QB', score: 78 },
    { position: 'RB', score: 92 },
    { position: 'WR', score: 85 },
    { position: 'TE', score: 70 },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <div className="lg:col-span-5 grid auto-rows-max items-start gap-4">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-accent" />
              Draft Optimizer
            </CardTitle>
            <CardDescription>
              Your are on the clock! It's pick #{currentPickNumber}. Here are your top 3 recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              {recommendations.map((player) => (
                <div key={player.id} className="flex items-center justify-between space-x-4 p-2 rounded-lg hover:bg-secondary">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage data-ai-hint="football player" src={`https://picsum.photos/seed/${player.id}/100/100`} />
                      <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium leading-none">{player.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {player.position} - {player.team}
                      </p>
                    </div>
                  </div>
                  <div>
                    <Badge variant="outline">{player.matchup.difficulty} Matchup</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-6 w-6 text-primary" />
              Projected Team Strength
            </CardTitle>
             <CardDescription>Based on your current picks.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart data={teamStrengthData}>
                <XAxis dataKey="position" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2 grid auto-rows-max items-start gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              Your Picks
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {userPicks.map((player, index) => (
              <div key={player.id} className="flex items-center gap-4">
                <div className="font-semibold">{index + 1}.</div>
                <Avatar className="hidden h-9 w-9 sm:flex">
                   <AvatarImage data-ai-hint="football player" src={`https://picsum.photos/seed/${player.id}/100/100`} />
                   <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">{player.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {player.position} - {player.team}
                  </p>
                </div>
              </div>
            ))}
            {userPicks.length === 0 && <p className="text-sm text-muted-foreground">No players drafted yet.</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
