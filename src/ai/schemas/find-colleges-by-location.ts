/**
 * @fileOverview Schemas and types for the findCollegesByLocation flow.
 */
import { z } from 'genkit';

export const FindCollegesByLocationInputSchema = z.object({
  userLocation: z.string().describe("The user's current location."),
});
export type FindCollegesByLocationInput = z.infer<typeof FindCollegesByLocationInputSchema>;

export const FindCollegesByLocationOutputSchema = z.object({
  colleges: z.array(z.string()).describe('A list of college names.'),
  searchQuery: z.string().describe('The location search query used.')
});
export type FindCollegesByLocationOutput = z.infer<typeof FindCollegesByLocationOutputSchema>;
