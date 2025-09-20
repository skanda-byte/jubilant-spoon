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
import NodeGeocoder from 'node-geocoder';

const geocoder = NodeGeocoder({
  provider: 'openstreetmap',
});

const getCityFromCoordsTool = ai.defineTool(
  {
    name: 'getCityFromCoords',
    description:
      'Get the city and state/country from latitude and longitude coordinates.',
    inputSchema: z.object({
      latitude: z.number().describe('The latitude.'),
      longitude: z.number().describe('The longitude.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    try {
      const res = await geocoder.reverse({
        lat: input.latitude,
        lon: input.longitude,
      });
      if (res.length > 0) {
        const { city, state, country } = res[0];
        // Return a flexible string for better matching
        return `${city}, ${state}, ${country}`;
      }
      return 'Unknown Location';
    } catch (error) {
      console.error('Geocoding error:', error);
      return 'Unknown Location';
    }
  }
);

const findCollegesByLocationTool = ai.defineTool(
  {
    name: 'findCollegesByLocation',
    description: 'Get a list of colleges near a specific location.',
    inputSchema: z.object({
      location: z
        .string()
        .describe('The city, state, or country to search for colleges in.'),
    }),
    outputSchema: z.array(z.string()),
  },
  async (input) => {
    const searchTerms = input.location.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    if (searchTerms.length === 0) return [];
    
    return colleges
      .filter((college) => {
        const collegeLocation = college.location.toLowerCase();
        // Check if any of the search terms (city, state, country) are included in the college's location
        return searchTerms.some(term => collegeLocation.includes(term));
      })
      .map((college) => college.name);
  }
);

export async function findCollegesByLocation(
  input: FindCollegesByLocationInput
): Promise<FindCollegesByLocationOutput> {
  return findCollegesByLocationFlow(input);
}

const findCollegesByLocationFlow = ai.defineFlow(
  {
    name: 'findCollegesByLocationFlow',
    inputSchema: FindCollegesByLocationInputSchema,
    outputSchema: FindCollegesByLocationOutputSchema,
  },
  async (input) => {
    // Step 1: Convert coordinates to a location string.
    const [lat, lon] = input.userLocation.split(',').map(s => parseFloat(s.trim()));
    const city = await getCityFromCoordsTool({ latitude: lat, longitude: lon });

    if (!city || city === 'Unknown Location') {
      return { colleges: [], searchQuery: 'your current location' };
    }

    // Step 2: Use the determined location to find colleges.
    const collegeNames = await findCollegesByLocationTool({ location: city });

    return {
      colleges: collegeNames,
      searchQuery: city,
    };
  }
);
