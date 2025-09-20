'use server';

/**
 * @fileOverview A personalized career path recommendation AI agent.
 *
 * - getPersonalizedCareerRecommendations - A function that handles the career recommendation process.
 * - PersonalizedCareerRecommendationsInput - The input type for the getPersonalizedCareerRecommendations function.
 * - PersonalizedCareerRecommendationsOutput - The return type for the getPersonalizedCareerRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCareerRecommendationsInputSchema = z.object({
  education: z
    .string()
    .describe('The highest level of education completed by the user.'),
  skills: z
    .string()
    .describe('A comma-separated list of skills possessed by the user.'),
  interests: z
    .string()
    .describe('A comma-separated list of the user\'s interests.'),
});
export type PersonalizedCareerRecommendationsInput = z.infer<
  typeof PersonalizedCareerRecommendationsInputSchema
>;

const PersonalizedCareerRecommendationsOutputSchema = z.object({
  careerPaths: z
    .string()
    .describe(
      'A comma-separated list of personalized career path recommendations based on the user profile.'
    ),
});
export type PersonalizedCareerRecommendationsOutput = z.infer<
  typeof PersonalizedCareerRecommendationsOutputSchema
>;

export async function getPersonalizedCareerRecommendations(
  input: PersonalizedCareerRecommendationsInput
): Promise<PersonalizedCareerRecommendationsOutput> {
  return personalizedCareerRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCareerRecommendationsPrompt',
  input: {schema: PersonalizedCareerRecommendationsInputSchema},
  output: {schema: PersonalizedCareerRecommendationsOutputSchema},
  prompt: `You are a career counselor who provides personalized career path recommendations based on a user's profile.

  Based on the following information, provide a comma-separated list of career paths that align with their background and aspirations.

  Education: {{{education}}}
  Skills: {{{skills}}}
  Interests: {{{interests}}}`,
});

const personalizedCareerRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedCareerRecommendationsFlow',
    inputSchema: PersonalizedCareerRecommendationsInputSchema,
    outputSchema: PersonalizedCareerRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
