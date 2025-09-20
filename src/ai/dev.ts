'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/ai-driven-admission-insights.ts';
import '@/ai/flows/career-guidance-chatbot.ts';
import '@/ai/flows/personalized-career-recommendations.ts';
// import '@/ai/flows/find-colleges-by-location.ts';
import '@/ai/flows/career-suggestions-from-assessment.ts';
