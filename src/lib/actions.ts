"use server";

import { z } from "zod";
import { getPersonalizedCareerRecommendations } from "@/ai/flows/personalized-career-recommendations";
import { getAdmissionInsights } from "@/ai/flows/ai-driven-admission-insights";
import { careerGuidanceChatbot } from "@/ai/flows/career-guidance-chatbot";

const profileSchema = z.object({
  education: z.string().min(1, "Highest education is required."),
  skills: z.string().min(1, "Skills are required."),
  interests: z.string().min(1, "Interests are required."),
});

export async function getCareerRecommendationsAction(
  prevState: any,
  formData: FormData
) {
  const validatedFields = profileSchema.safeParse({
    education: formData.get("education"),
    skills: formData.get("skills"),
    interests: formData.get("interests"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await getPersonalizedCareerRecommendations(
      validatedFields.data
    );
    return {
      message: "success",
      recommendations: result.careerPaths.split(",").map((p) => p.trim()),
    };
  } catch (error) {
    console.error(error);
    return { message: "An error occurred while getting recommendations." };
  }
}

export async function getAdmissionInsightsAction(reviews: string) {
  if (!reviews) {
    return { error: "Reviews are not available for this college." };
  }
  try {
    const result = await getAdmissionInsights({ reviews });
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: "Failed to generate AI insights." };
  }
}

export async function getChatbotResponseAction(query: string) {
  if (!query) {
    return { error: "Query is empty." };
  }
  try {
    const result = await careerGuidanceChatbot({ query });
    return { response: result.answer };
  } catch (error) {
    console.error(error);
    return { error: "Failed to get response from chatbot." };
  }
}
