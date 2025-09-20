'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing student reviews to provide insights into college admissions and campus culture.
 *
 * - getAdmissionInsights - A function that takes college reviews as input and returns a summary of admission challenges and campus culture.
 * - AdmissionInsightsInput - The input type for the getAdmissionInsights function.
 * - AdmissionInsightsOutput - The return type for the getAdmissionInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdmissionInsightsInputSchema = z.object({
  reviews: z
    .string()
    .describe('A compilation of student reviews for a specific college.'),
});
export type AdmissionInsightsInput = z.infer<typeof AdmissionInsightsInputSchema>;

const AdmissionInsightsOutputSchema = z.object({
  admissionChallenges: z
    .string()
    .describe(
      'A summary of common admission challenges identified in the reviews.'
    ),
  campusCulture: z
    .string()
    .describe('A summary of the campus culture as described in the reviews.'),
});
export type AdmissionInsightsOutput = z.infer<typeof AdmissionInsightsOutputSchema>;

export async function getAdmissionInsights(
  input: AdmissionInsightsInput
): Promise<AdmissionInsightsOutput> {
  return admissionInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'admissionInsightsPrompt',
  input: {schema: AdmissionInsightsInputSchema},
  output: {schema: AdmissionInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide insights into college admissions and campus culture based on student reviews.

  Summarize the following student reviews, focusing on:
  1.  Common admission challenges faced by students.
  2.  An overview of the campus culture and social life.

  Present only generally agreed-upon claims and avoid extreme or outlier opinions.

  Student Reviews: {{{reviews}}}`,
});

const admissionInsightsFlow = ai.defineFlow(
  {
    name: 'admissionInsightsFlow',
    inputSchema: AdmissionInsightsInputSchema,
    outputSchema: AdmissionInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
