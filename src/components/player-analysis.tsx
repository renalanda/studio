"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Search, TrendingDown, TrendingUp } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AiSummary } from "@/components/ai-summary";
import type { Player } from "@/lib/types";

interface PlayerAnalysisProps {
  players: Player[];
}

const ChartTooltipContent = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-1 gap-1">
          <span className="text-[0.70rem] uppercase text-muted-foreground">
            Week {label}
          </span>
          <span className="font-bold text-muted-foreground">
            {payload[0].value.toFixed(2)} pts
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export function PlayerAnalysis({ players }: PlayerAnalysisProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [positionFilter, setPositionFilter] = useState("All");

  const filteredPlayers = useMemo(() => {
    return players.filter(
      (player) =>
        player.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (positionFilter === "All" || player.position === positionFilter)
    );
  }, [players, searchTerm, positionFilter]);

  const getInjuryRiskVariant = (risk: Player["stats"]["injuryRisk"]) => {
    if (risk === "High") return "destructive";
    if (risk === "Medium") return "secondary";
    return "default";
  };
  
  const getMatchupDifficultyColor = (difficulty: Player["matchup"]["difficulty"]) => {
    if (difficulty === 'Easy') return 'text-green-600';
    if (difficulty === 'Medium') return 'text-yellow-600';
    return 'text-red-600';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Player Analysis</CardTitle>
        <CardDescription>
          Comprehensive player statistics and performance trends.
        </CardDescription>
        <div className="flex flex-col sm:flex-row items-center gap-2 pt-4">
          <div className="relative w-full sm:w-auto flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search players..."
              className="pl-8 w-full sm:w-[300px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={positionFilter} onValueChange={setPositionFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by position" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Positions</SelectItem>
              <SelectItem value="QB">Quarterback</SelectItem>
              <SelectItem value="RB">Running Back</SelectItem>
              <SelectItem value="WR">Wide Receiver</SelectItem>
              <SelectItem value="TE">Tight End</SelectItem>
              <SelectItem value="K">Kicker</SelectItem>
              <SelectItem value="DEF">Defense</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Player</TableHead>
              <TableHead className="hidden md:table-cell">Projections (Wk 1-3)</TableHead>
              <TableHead className="hidden lg:table-cell w-[150px]">Trend</TableHead>
              <TableHead className="hidden sm:table-cell">Matchup</TableHead>
              <TableHead className="hidden sm:table-cell">Injury Risk</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPlayers.map((player) => (
              <TableRow key={player.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage data-ai-hint="football player" src={`https://picsum.photos/seed/${player.id}/100/100`} />
                      <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{player.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {player.position} - {player.team}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="flex gap-2">
                    {player.stats.projected.map((p, i) => (
                      <Badge key={i} variant="secondary">{p.toFixed(1)}</Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  <div className="flex items-center gap-1">
                    <ResponsiveContainer width="100%" height={24}>
                      <LineChart data={player.trends.historical.map((v, i) => ({name: i+1, value: v}))}>
                        <Tooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                    {player.trends.historical.slice(-1)[0] > player.trends.historical.slice(-2)[0] ? <TrendingUp className="h-4 w-4 text-green-500" /> : <TrendingDown className="h-4 w-4 text-red-500" />}
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <div className="flex flex-col">
                    <span className="font-medium">vs {player.matchup.opponent}</span>
                    <span className={`text-sm ${getMatchupDifficultyColor(player.matchup.difficulty)}`}>{player.matchup.difficulty}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant={getInjuryRiskVariant(player.stats.injuryRisk)}>
                    {player.stats.injuryRisk}
                  </Badge>
                </TableCell>
                <TableCell>
                  <AiSummary player={player} />
                </TableCell>
              </TableRow>
            ))}
             {filteredPlayers.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">No players found.</TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
