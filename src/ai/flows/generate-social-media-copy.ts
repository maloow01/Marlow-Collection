"use server";

/**
 * @fileOverview Generates social media copy with relevant hashtags to promote a sneaker listing.
 *
 * - generateSocialMediaCopy - A function that generates social media copy for a sneaker listing.
 * - GenerateSocialMediaCopyInput - The input type for the generateSocialMediaCopy function.
 * - GenerateSocialMediaCopyOutput - The return type for the generateSocialMediaCopy function.
 */

import { Type } from "@google/genai";
import { z } from "zod";
import { GEMINI_MODEL, getGeminiClient, parseDataUri } from "@/ai/gemini";

const GenerateSocialMediaCopyInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the sneakers, as a data URI that must include a MIME type and use Base64 encoding."
    ),
  sneakerDescription: z
    .string()
    .describe("A detailed description of the sneakers being listed."),
  listingPrice: z
    .number()
    .describe("The price the sneakers are listed for."),
  sneakerCondition: z
    .string()
    .describe("The condition of the sneakers (e.g., new, used, refurbished)."),
});
export type GenerateSocialMediaCopyInput = z.infer<
  typeof GenerateSocialMediaCopyInputSchema
>;

const GenerateSocialMediaCopyOutputSchema = z.object({
  socialMediaCopy: z
    .string()
    .describe("Suggested social media copy to promote the sneaker listing."),
  suggestedHashtags: z
    .array(z.string())
    .describe(
      "An array of relevant hashtags to include in the social media post."
    ),
});
export type GenerateSocialMediaCopyOutput = z.infer<
  typeof GenerateSocialMediaCopyOutputSchema
>;

export async function generateSocialMediaCopy(
  input: GenerateSocialMediaCopyInput
): Promise<GenerateSocialMediaCopyOutput> {
  const parsedInput = GenerateSocialMediaCopyInputSchema.parse(input);
  const ai = getGeminiClient();
  const { mimeType, data } = parseDataUri(parsedInput.photoDataUri);

  const promptText = `You are an expert social media manager specializing in promoting sneaker listings.

Given the following information and photo about a sneaker listing, generate engaging social media copy and suggest relevant hashtags (each starting with #) to maximize visibility and attract potential buyers.

Sneaker Description: ${parsedInput.sneakerDescription}
Listing Price: $${parsedInput.listingPrice}
Condition: ${parsedInput.sneakerCondition}`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data,
            },
          },
          { text: promptText },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            socialMediaCopy: {
              type: Type.STRING,
              description:
                "Suggested social media copy to promote the sneaker listing.",
            },
            suggestedHashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                "An array of relevant hashtags to include in the social media post.",
            },
          },
          required: ["socialMediaCopy", "suggestedHashtags"],
        },
      },
    });

    const jsonStr = (response.text ?? "").trim();
    if (!jsonStr) {
      throw new Error("AI failed to generate social media copy.");
    }

    return GenerateSocialMediaCopyOutputSchema.parse(JSON.parse(jsonStr));
  } catch (error) {
    console.error(
      "[Generate Social Media Copy] Error generating social media copy:",
      error
    );
    throw error;
  }
}
