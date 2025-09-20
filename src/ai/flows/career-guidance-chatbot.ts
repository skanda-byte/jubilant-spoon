'use server';
/**
 * @fileOverview A career guidance chatbot that can answer education-related questions.
 *
 * - careerGuidanceChatbot - A function that handles the career guidance chatbot process.
 * - CareerGuidanceChatbotInput - The input type for the careerGuidanceChatbot function.
 * - CareerGuidanceChatbotOutput - The return type for the careerGuidanceChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerGuidanceChatbotInputSchema = z.object({
  query: z.string().describe('The user query about education or career guidance.'),
});
export type CareerGuidanceChatbotInput = z.infer<typeof CareerGuidanceChatbotInputSchema>;

const CareerGuidanceChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type CareerGuidanceChatbotOutput = z.infer<typeof CareerGuidanceChatbotOutputSchema>;

export async function careerGuidanceChatbot(input: CareerGuidanceChatbotInput): Promise<CareerGuidanceChatbotOutput> {
  return careerGuidanceChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerGuidanceChatbotPrompt',
  input: {schema: CareerGuidanceChatbotInputSchema},
  output: {schema: CareerGuidanceChatbotOutputSchema},
  prompt: `You are a helpful career guidance chatbot. Answer the user's question about education and career paths.

User Query: {{{query}}}`,
});

const careerGuidanceChatbotFlow = ai.defineFlow(
  {
    name: 'careerGuidanceChatbotFlow',
    inputSchema: CareerGuidanceChatbotInputSchema,
    outputSchema: CareerGuidanceChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
