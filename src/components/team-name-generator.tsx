"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Bot, Sparkles, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { generateTeamName } from "@/ai/flows/generate-team-name";

const formSchema = z.object({
  favorite: z.string().min(2, {
    message: "Please enter a player or team.",
  }),
});

export function TeamNameGenerator({ initialTeamName }: { initialTeamName: string }) {
  const [teamName, setTeamName] = useState(initialTeamName);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      favorite: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    try {
      const result = await generateTeamName({
        favoritePlayerOrTeam: values.favorite,
      });
      setTeamName(result.teamName);
      toast({
        title: "Success!",
        description: "A new team name has been generated.",
      });
    } catch (error) {
      console.error("Error generating team name:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate team name. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{teamName}</CardTitle>
        <CardDescription>
          Generate a creative team name with AI.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="favorite"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Favorite Player or Team</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Patrick Mahomes' or '49ers'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Name
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
