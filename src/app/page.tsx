import {
  CircleUser,
  Football,
  Menu,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { MyTeam } from '@/components/my-team';
import { DraftOptimizer } from '@/components/draft-optimizer';
import { PlayerAnalysis } from '@/components/player-analysis';
import { myTeam, players, draftPicks } from '@/lib/mock-data';

export default function Dashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <a
            href="#"
            className="flex items-center gap-2 text-lg font-semibold md:text-base"
          >
            <Football className="h-6 w-6 text-primary" />
            <span className="sr-only">Fantasy Insights</span>
          </a>
          <h1 className="text-lg font-bold text-foreground">Fantasy Insights</h1>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium">
              <a
                href="#"
                className="flex items-center gap-2 text-lg font-semibold"
              >
                <Football className="h-6 w-6 text-primary" />
                <span className="text-foreground">Fantasy Insights</span>
              </a>
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <div className="ml-auto flex-1 sm:flex-initial">
             {/* Future search bar can go here */}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="my-team" className="grid gap-4">
          <div className="flex justify-center">
            <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-3">
              <TabsTrigger value="my-team">My Team</TabsTrigger>
              <TabsTrigger value="draft-board">Draft Optimizer</TabsTrigger>
              <TabsTrigger value="player-analysis">Player Analysis</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="my-team">
            <MyTeam team={myTeam} />
          </TabsContent>
          <TabsContent value="draft-board">
            <DraftOptimizer allPlayers={players} userPicks={draftPicks} />
          </TabsContent>
          <TabsContent value="player-analysis">
            <PlayerAnalysis players={players} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
