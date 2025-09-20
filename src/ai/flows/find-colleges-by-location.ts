'use server';
/**
 * @fileOverview A Genkit flow to find colleges near a specific location.
 *
 * - findCollegesByLocation - Finds colleges near a given location string.
 * - FindCollegesByLocationInput - Input type for findCollegesByLocation.
 * - FindCollegesByLocationOutput - Output type for findCollegesByLocation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { colleges, College } from '@/lib/data';

const findCollegesByLocationTool = ai.defineTool(
  {
    name: 'findCollegesByLocation',
    description: 'Get a list of colleges near a specific location.',
    inputSchema: z.object({
      location: z
        .string()
        .describe('The city and state/country to search for colleges in.'),
    }),
    outputSchema: z.array(z.string()),
  },
  async (input) => {
    const lowerCaseLocation = input.location.toLowerCase();
    return colleges
      .filter((college) =>
        college.location.toLowerCase().includes(lowerCaseLocation)
      )
      .map((college) => college.name);
  }
);

export const FindCollegesByLocationInputSchema = z.object({
  userLocation: z.string().describe("The user's current location."),
});
export type FindCollegesByLocationInput = z.infer<typeof FindCollegesByLocationInputSchema>;

export const FindCollegesByLocationOutputSchema = z.object({
  colleges: z.array(z.string()).describe('A list of college names.'),
  searchQuery: z.string().describe('The location search query used.')
});
export type FindCollegesByLocationOutput = z.infer<typeof FindCollegesByLocationOutputSchema>;

export async function findCollegesByLocation(input: FindCollegesByLocationInput): Promise<FindCollegesByLocationOutput> {
    return findCollegesByLocationFlow(input);
}


const findCollegesByLocationFlow = ai.defineFlow(
  {
    name: 'findCollegesByLocationFlow',
    inputSchema: FindCollegesByLocationInputSchema,
    outputSchema: FindCollegesByLocationOutputSchema,
  },
  async (input) => {
    const llmResponse = await ai.generate({
      prompt: `A user is located at "${input.userLocation}". Identify the city and state or country from this location and find colleges there.`,
      tools: [findCollegesByLocationTool],
      model: 'googleai/gemini-2.5-flash',
    });

    const toolResponse = llmResponse.toolRequest?.outputFor(findCollegesByLocationTool.name);
    
    if (toolResponse) {
      return {
        colleges: toolResponse,
        searchQuery: llmResponse.toolRequest?.inputFor(findCollegesByLocationTool.name).location || ''
      };
    }
    
    return { colleges: [], searchQuery: '' };
  }
);
