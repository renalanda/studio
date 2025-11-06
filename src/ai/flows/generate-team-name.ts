'use server';

/**
 * @fileOverview Generates a creative team name based on a favorite player or team.
 *
 * - generateTeamName - A function that generates a team name.
 * - GenerateTeamNameInput - The input type for the generateTeamName function.
 * - GenerateTeamNameOutput - The return type for the generateTeamName function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTeamNameInputSchema = z.object({
  favoritePlayerOrTeam: z
    .string()
    .describe('The user\u2019s favorite player or team.'),
});
export type GenerateTeamNameInput = z.infer<typeof GenerateTeamNameInputSchema>;

const GenerateTeamNameOutputSchema = z.object({
  teamName: z.string().describe('The generated team name.'),
});
export type GenerateTeamNameOutput = z.infer<typeof GenerateTeamNameOutputSchema>;

export async function generateTeamName(input: GenerateTeamNameInput): Promise<GenerateTeamNameOutput> {
  return generateTeamNameFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTeamNamePrompt',
  input: {schema: GenerateTeamNameInputSchema},
  output: {schema: GenerateTeamNameOutputSchema},
  prompt: `You are a creative team name generator for fantasy football teams.  Generate a team name based on the user's favorite player or team.

  Favorite player/team: {{{favoritePlayerOrTeam}}}`,
});

const generateTeamNameFlow = ai.defineFlow(
  {
    name: 'generateTeamNameFlow',
    inputSchema: GenerateTeamNameInputSchema,
    outputSchema: GenerateTeamNameOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
