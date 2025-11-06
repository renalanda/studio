"use client";

import { useState } from "react";
import { Bot, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { summarizeInsights } from "@/ai/flows/summarize-insights";
import { useToast } from "@/hooks/use-toast";
import type { Player } from "@/lib/types";

export function AiSummary({ player }: { player: Player }) {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary("");
    try {
      const result = await summarizeInsights({
        playerName: player.name,
        playerInsights: player.insights,
      });
      setSummary(result.summary);
    } catch (error) {
      console.error("Error generating summary:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate AI summary. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleGenerateSummary}
        >
          <Bot className="h-4 w-4 text-primary" />
          <span className="sr-only">Get AI Summary</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              AI Insight Summary for {player.name}
            </div>
          </DialogTitle>
          <DialogDescription>
            A quick summary of key insights for this player.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Generating summary...</span>
            </div>
          ) : (
            <p className="text-sm text-foreground">{summary}</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
