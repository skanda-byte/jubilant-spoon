'use server';
/**
 * @fileOverview A Genkit flow to suggest career paths based on self-assessment answers.
 *
 * - getCareerSuggestionsFromAssessment - A function that takes assessment answers and returns career suggestions.
 * - CareerSuggestionsFromAssessmentInput - The input type for the getCareerSuggestionsFromAssessment function.
 * - CareerSuggestionsFromAssessmentOutput - The return type for the getCareerSuggestionsFromAssessment function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CareerSuggestionsFromAssessmentInputSchema = z.object({
  assessmentAnswers: z.string().describe('A JSON string of assessment questions and answers.'),
});
export type CareerSuggestionsFromAssessmentInput = z.infer<typeof CareerSuggestionsFromAssessmentInputSchema>;

const CareerSuggestionSchema = z.object({
  career: z.string().describe('The suggested career path.'),
  reason: z.string().describe('The reason for suggesting this career path based on the assessment.'),
});

const CareerSuggestionsFromAssessmentOutputSchema = z.object({
  suggestions: z.array(CareerSuggestionSchema).describe('A list of career suggestions.'),
});
export type CareerSuggestionsFromAssessmentOutput = z.infer<typeof CareerSuggestionsFromAssessmentOutputSchema>;


export async function getCareerSuggestionsFromAssessment(input: CareerSuggestionsFromAssessmentInput): Promise<CareerSuggestionsFromAssessmentOutput> {
  return careerSuggestionsFromAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerSuggestionsFromAssessmentPrompt',
  input: { schema: CareerSuggestionsFromAssessmentInputSchema },
  output: { schema: CareerSuggestionsFromAssessmentOutputSchema },
  prompt: `You are a career counselor AI. Based on the following self-assessment answers, suggest 3-5 potential career paths. For each suggestion, provide a brief reason why it aligns with the user's answers.

Assessment Answers:
{{{assessmentAnswers}}}
`,
});

const careerSuggestionsFromAssessmentFlow = ai.defineFlow(
  {
    name: 'careerSuggestionsFromAssessmentFlow',
    inputSchema: CareerSuggestionsFromAssessmentInputSchema,
    outputSchema: CareerSuggestionsFromAssessmentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
