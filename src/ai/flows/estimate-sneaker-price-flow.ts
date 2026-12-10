"use server";
/**
 * @fileOverview Provides an AI-powered sneaker price estimation service.
 *
 * - estimateSneakerPrice - A function that estimates the resale price of a sneaker.
 * - EstimateSneakerPriceInput - The input type for the estimateSneakerPrice function.
 * - EstimateSneakerPriceOutput - The return type for the estimateSneakerPrice function.
 */

import { Type } from "@google/genai";
import { z } from "zod";
import { GEMINI_MODEL, getGeminiClient } from "@/ai/gemini";

const EstimateSneakerPriceInputSchema = z.object({
  sneakerName: z.string().describe("The name of the sneaker."),
  brand: z
    .string()
    .describe("The brand of the sneaker (e.g., Nike, Adidas)."),
  model: z
    .string()
    .describe("The model of the sneaker (e.g., Air Jordan 1, Yeezy Boost 350)."),
  sneakerCondition: z
    .enum(["new", "used", "refurbished"])
    .describe("The condition of the sneaker."),
  description: z
    .string()
    .optional()
    .describe(
      "A brief description of the sneaker, including any notable features or flaws."
    ),
});
export type EstimateSneakerPriceInput = z.infer<
  typeof EstimateSneakerPriceInputSchema
>;

const EstimateSneakerPriceOutputSchema = z.object({
  estimatedMinPrice: z
    .number()
    .describe("The estimated minimum resale price in USD."),
  estimatedMaxPrice: z
    .number()
    .describe("The estimated maximum resale price in USD."),
  currency: z
    .string()
    .default("USD")
    .describe("The currency of the estimated price."),
  justification: z
    .string()
    .optional()
    .describe(
      "A brief justification for the estimated price range, considering market trends and sneaker condition."
    ),
});
export type EstimateSneakerPriceOutput = z.infer<
  typeof EstimateSneakerPriceOutputSchema
>;

export async function estimateSneakerPrice(
  input: EstimateSneakerPriceInput
): Promise<EstimateSneakerPriceOutput> {
  const parsedInput = EstimateSneakerPriceInputSchema.parse(input);
  const ai = getGeminiClient();

  const prompt = `You are an expert sneaker appraiser. Based on the following details, provide an estimated resale price range in USD.
Sneaker Name: ${parsedInput.sneakerName}
Brand: ${parsedInput.brand}
Model: ${parsedInput.model}
Condition: ${parsedInput.sneakerCondition}
${parsedInput.description ? `Description: ${parsedInput.description}` : ""}
Provide the estimated minimum price, maximum price, currency ("USD"), and a short justification.`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedMinPrice: {
              type: Type.NUMBER,
              description: "The estimated minimum resale price in USD.",
            },
            estimatedMaxPrice: {
              type: Type.NUMBER,
              description: "The estimated maximum resale price in USD.",
            },
            currency: {
              type: Type.STRING,
              description: "The currency of the estimated price (USD).",
            },
            justification: {
              type: Type.STRING,
              description:
                "A brief justification for the estimated price range.",
            },
          },
          required: ["estimatedMinPrice", "estimatedMaxPrice", "currency"],
        },
      },
    });

    const jsonStr = (response.text ?? "").trim();
    if (!jsonStr) {
      throw new Error(
        "Failed to get a response from the AI model for price estimation."
      );
    }

    const parsed = EstimateSneakerPriceOutputSchema.parse(JSON.parse(jsonStr));
    return {
      ...parsed,
      currency: parsed.currency || "USD",
    };
  } catch (error) {
    console.error("[Estimate Sneaker Price] Error estimating sneaker price:", error);
    throw error;
  }
}
