'use server';
/**
 * @fileOverview A Genkit flow to find colleges near a specific location.
 *
 * - findCollegesByLocation - Finds colleges near a given location string.
 */

import { colleges, type College } from '@/lib/data';
import { getDistance } from 'geolib';

// Search radius in meters (e.g., 150 miles)
const SEARCH_RADIUS = 150 * 1609.34; 

interface FindCollegesByLocationInput {
  userLocation: string; // "latitude,longitude"
}

interface FindCollegesByLocationOutput {
  colleges: College[];
  searchQuery: string;
}

export async function findCollegesByLocation(
  input: FindCollegesByLocationInput
): Promise<FindCollegesByLocationOutput> {
  const [latitude, longitude] = input.userLocation
    .split(',')
    .map(s => parseFloat(s.trim()));

  if (isNaN(latitude) || isNaN(longitude)) {
    throw new Error('Invalid user location format. Expected "latitude,longitude".');
  }

  const userCoords = { latitude, longitude };

  const nearbyColleges = colleges.filter((college) => {
    const collegeCoords = {
      latitude: college.latitude,
      longitude: college.longitude,
    };
    const distance = getDistance(userCoords, collegeCoords);
    return distance <= SEARCH_RADIUS;
  });

  return {
    colleges: nearbyColleges,
    searchQuery: 'your current location',
  };
}
