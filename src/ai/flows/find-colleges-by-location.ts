'use server';
/**
 * @fileOverview A Genkit flow to find colleges near a specific location.
 *
 * - findCollegesByLocation - Finds colleges near a given location string.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { colleges } from '@/lib/data';
import {
  FindCollegesByLocationInputSchema,
  type FindCollegesByLocationInput,
  FindCollegesByLocationOutputSchema,
  type FindCollegesByLocationOutput,
} from '@/ai/schemas/find-colleges-by-location';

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
