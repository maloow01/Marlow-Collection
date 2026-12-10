"use server";
/**
 * @fileOverview An AI agent that rates sneakers based on a photo and description.
 *
 * - rateMyKicks - A function that handles the sneaker rating process.
 * - RateMyKicksInput - The input type for the rateMyKicks function.
 * - RateMyKicksOutput - The return type for the rateMyKicks function.
 */

import { Type } from "@google/genai";
import { z } from "zod";
import { GEMINI_MODEL, getGeminiClient, parseDataUri } from "@/ai/gemini";

const RateMyKicksInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the sneaker, as a data URI that must include a MIME type and use Base64 encoding."
    ),
  description: z
    .string()
    .optional()
    .describe(
      "An optional description or notes about the sneaker (e.g., model, year, specific details)."
    ),
});
export type RateMyKicksInput = z.infer<typeof RateMyKicksInputSchema>;

const RateMyKicksOutputSchema = z.object({
  sneakerNameGuess: z
    .string()
    .describe(
      "The AI's best guess of the sneaker's name/model based on the image and description."
    ),
  hypeScore: z
    .number()
    .min(1)
    .max(10)
    .describe(
      "A score from 1 (Not Hype) to 10 (Super Hype) representing current market desirability and cultural relevance."
    ),
  styleNotes: z
    .string()
    .describe(
      "Brief notes on the sneaker's style, potential outfit pairings, or standout design features."
    ),
  rarityComment: z
    .string()
    .describe(
      'A comment on the perceived rarity or uniqueness of the sneaker (e.g., "Common release", "Limited edition", "Hard to find colorway").'
    ),
  overallFeedback: z
    .string()
    .describe(
      "A general encouraging or constructive feedback sentence about the sneaker."
    ),
});
export type RateMyKicksOutput = z.infer<typeof RateMyKicksOutputSchema>;

export async function rateMyKicks(
  input: RateMyKicksInput
): Promise<RateMyKicksOutput> {
  const parsedInput = RateMyKicksInputSchema.parse(input);
  const ai = getGeminiClient();
  const { mimeType, data } = parseDataUri(parsedInput.photoDataUri);

  const promptText = `You are a sneaker expert. A user has submitted a photo and optional description of their sneaker.
Provide a "Rate My Kicks" style evaluation including:
1. Sneaker Name Guess: Your best guess of the sneaker model.
2. Hype Score: An integer or number from 1 to 10 for current market desirability.
3. Style Notes: Comments on style and outfit pairings.
4. Rarity Comment: Perceived rarity.
5. Overall Feedback: A short, positive, or constructive statement.
${parsedInput.description ? `\nUser Description: ${parsedInput.description}` : ""}`;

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
            sneakerNameGuess: {
              type: Type.STRING,
              description: "Best guess of the sneaker's name/model.",
            },
            hypeScore: {
              type: Type.NUMBER,
              description: "Score from 1 to 10 for market desirability.",
            },
            styleNotes: {
              type: Type.STRING,
              description: "Notes on style, outfit pairings, or design.",
            },
            rarityComment: {
              type: Type.STRING,
              description: "Comment on perceived rarity.",
            },
            overallFeedback: {
              type: Type.STRING,
              description: "Short encouraging or constructive feedback.",
            },
          },
          required: [
            "sneakerNameGuess",
            "hypeScore",
            "styleNotes",
            "rarityComment",
            "overallFeedback",
          ],
        },
      },
    });

    const jsonStr = (response.text ?? "").trim();
    if (!jsonStr) {
      throw new Error("Failed to get a rating from the AI model.");
    }

    const parsed = RateMyKicksOutputSchema.parse(JSON.parse(jsonStr));
    return {
      ...parsed,
      hypeScore: Math.min(10, Math.max(1, Math.round(parsed.hypeScore))),
    };
  } catch (error) {
    console.error("[Rate My Kicks] Error rating kicks:", error);
    throw error;
  }
}
