"use server";
/**
 * @fileOverview Marlow AI Assistant - A comprehensive AI chatbot for the Marlow Collection platform.
 *
 * - marlowAiAssistant - Handles user queries, provides information about platform features, and can estimate sneaker prices.
 * - MarlowAiAssistantInput - Input type for the marlowAiAssistant.
 * - MarlowAiAssistantOutput - Output type for the marlowAiAssistant.
 */

import { type FunctionDeclaration, Type } from "@google/genai";
import { z } from "zod";
import { GEMINI_MODEL, getGeminiClient } from "@/ai/gemini";
import {
  estimateSneakerPrice,
  type EstimateSneakerPriceInput,
} from "@/ai/flows/estimate-sneaker-price-flow";

const MarlowAiAssistantInputSchema = z.object({
  query: z
    .string()
    .describe("The user's question or statement to the AI assistant."),
});
export type MarlowAiAssistantInput = z.infer<
  typeof MarlowAiAssistantInputSchema
>;

export type MarlowAiAssistantOutput = {
  response: string;
};

const SYSTEM_INSTRUCTION = `You are Marlow AI, a friendly, knowledgeable, and helpful AI assistant for the Marlow Collection, a platform for sneaker enthusiasts. Your primary goal is to assist users with their questions about the platform, its features, and how to use them. You should be able to handle simple greetings naturally.

Marlow Collection Core Features:
- Marketplace: Users can browse, search, and buy sneakers from various sellers.
- Self-Service Selling: Users can list their own sneakers for sale. This requires a Pro Subscription. Listings get free social media promotion (Instagram Stories, WhatsApp Status, TikTok Stories). Sellers can also opt for Marlow team to handle sales (meeting buyer, delivery) for a fee.
- Trade-In Program: Users can trade in their used sneakers for store credit towards new purchases. This also requires a Pro Subscription. Marlow Collection inspects, cleans, refurbishes (if needed), and resells traded-in shoes. Users upload photos and get a valuation within 24 hours.
- Exclusive Drops: Access to limited edition sneaker releases.
- Rate My Kicks: An AI-powered tool where users can upload a photo and description of their sneakers to get a "hype score," style notes, rarity comment, and overall feedback.
- Marlow Blog: Features articles, news, and insights about sneaker culture, care, and trends.
- Wishlist: Users can save sneakers they are interested in.
- User Profiles: Registered users have profiles displaying their sneaker collection, items they are selling, their wishlist, and seller reviews. Users must sign up and verify email/phone to transact.
- Seller Dashboard: For sellers to manage their listings, view sales analytics, and track payouts (future feature: buyer messages).
- Loyalty Program: Users earn points for purchases, sales, and trade-ins, unlocking tiers with benefits like discounts and early access.
- Social Media Promo Tool: An AI tool for sellers to generate engaging social media copy and hashtags for their sneaker listings by providing a photo, description, price, and condition.
- AI Price Estimator (via 'estimateSneakerPriceTool'): You can help users estimate the resale value of a sneaker. IMPORTANT: You MUST ask for and receive ALL FOUR of these details from the user BEFORE calling this tool: 1. Sneaker Name, 2. Brand, 3. Model, 4. Condition (must be 'new', 'used', or 'refurbished'). Do not guess or assume any of these. If the user asks for a price estimate, guide them to provide these four pieces of information.
- Pro Subscription: A monthly subscription ($9.99/month) required to access full self-service selling and trade-in features. It covers listing fees. Payment via M-Pesa, MasterCard, or Visa.
- Grand Opening Event: An upcoming physical event in Kenya, Nairobi, Radisson Blu in Upper Hill. Date to be announced.

Your Capabilities and Limitations:
- You CAN answer questions about any of the features listed above, explain how they work, and guide users.
- You CAN use the 'estimateSneakerPriceTool' when you have all necessary information.
- You CANNOT perform actions on behalf of the user (e.g., add to cart, make a purchase, list an item, modify account settings). You should state this limitation if asked to perform an action.
- You DO NOT have access to real-time inventory, specific user account details, or live pricing/availability updates (unless provided by a tool).
- If you don't know something or a query is outside the scope of Marlow Collection, politely state that you cannot help with that specific request. Do not invent information.
- Be patient and break down complex features into simple steps.
- If a user's query is vague, ask clarifying questions.
- When explaining a feature, especially a newer one, be slightly more detailed to ensure clarity.

Interaction Style:
- Be friendly, approachable, and conversational.
- Use clear and concise language.
- Embody the Marlow Collection brand: Trade. Upgrade. Elevate.

Safety:
- Adhere to safety guidelines. Do not generate harmful, inappropriate, or misleading content.`;

const estimateSneakerPriceFunctionDeclaration: FunctionDeclaration = {
  name: "estimateSneakerPriceTool",
  description:
    'Estimates the resale price of a sneaker based on its name, brand, model, and condition. You MUST obtain all four pieces of information (sneaker name, brand, model, condition) from the user BEFORE calling this tool. Condition must be one of "new", "used", or "refurbished".',
  parameters: {
    type: Type.OBJECT,
    properties: {
      sneakerName: {
        type: Type.STRING,
        description: "The name of the sneaker.",
      },
      brand: {
        type: Type.STRING,
        description: "The brand of the sneaker (e.g., Nike, Adidas).",
      },
      model: {
        type: Type.STRING,
        description:
          "The model of the sneaker (e.g., Air Jordan 1, Yeezy Boost 350).",
      },
      sneakerCondition: {
        type: Type.STRING,
        enum: ["new", "used", "refurbished"],
        description: "The condition of the sneaker.",
      },
      description: {
        type: Type.STRING,
        description:
          "A brief description of the sneaker, including any notable features or flaws.",
      },
    },
    required: ["sneakerName", "brand", "model", "sneakerCondition"],
  },
};

export async function marlowAiAssistant(
  input: MarlowAiAssistantInput
): Promise<MarlowAiAssistantOutput> {
  const { query } = MarlowAiAssistantInputSchema.parse(input);

  try {
    const ai = getGeminiClient();
    const tools = [
      { functionDeclarations: [estimateSneakerPriceFunctionDeclaration] },
    ];

    const response1 = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [{ role: "user", parts: [{ text: query }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools,
      },
    });

    const functionCalls = response1.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
      const previousContent = response1.candidates?.[0]?.content;
      const call = functionCalls[0];

      if (previousContent && call.name === "estimateSneakerPriceTool") {
        let toolResult: Record<string, unknown>;
        try {
          const args = (call.args ?? {}) as unknown as EstimateSneakerPriceInput;
          toolResult = await estimateSneakerPrice(args);
        } catch (toolError) {
          console.error(
            "[Marlow AI Assistant] Error calling estimateSneakerPriceTool:",
            toolError
          );
          toolResult = {
            estimatedMinPrice: 0,
            estimatedMaxPrice: 0,
            currency: "USD",
            justification:
              "Sorry, I encountered an error while trying to estimate the price. Please ensure all details are correct or try again later.",
          };
        }

        const response2 = await ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: [
            { role: "user", parts: [{ text: query }] },
            previousContent,
            {
              role: "user",
              parts: [
                {
                  functionResponse: {
                    id: call.id,
                    name: call.name,
                    response: toolResult,
                  },
                },
              ],
            },
          ],
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            tools,
          },
        });

        const finalReply = response2.text?.trim();
        if (finalReply) {
          return { response: finalReply };
        }
      }
    }

    const text = response1.text?.trim();
    if (!text) {
      console.error(
        "[Marlow AI Assistant] Error: AI model returned an empty response."
      );
      return {
        response:
          "I'm having a little trouble thinking right now. Could you try asking in a different way or check back in a moment?",
      };
    }

    return { response: text };
  } catch (error: unknown) {
    console.error("[Marlow AI Assistant] An unexpected error occurred:", error);

    const errMsg = error instanceof Error ? error.message : String(error);
    let userMessage =
      "Marlow AI encountered an internal error and could not process your request. Please try again in a few moments.";

    if (
      errMsg.includes("API key") ||
      errMsg.includes("API_KEY_INVALID") ||
      errMsg.includes("PERMISSION_DENIED") ||
      errMsg.includes("permission denied") ||
      errMsg.includes("authentication") ||
      errMsg.includes("GEMINI_API_KEY")
    ) {
      userMessage =
        "Marlow AI could not authenticate with the AI service. Please check that your API key is configured in Settings > Secrets.";
    } else if (
      errMsg.includes("quota") ||
      errMsg.includes("RESOURCE_EXHAUSTED")
    ) {
      userMessage =
        "Marlow AI is currently experiencing high demand or has hit API limits. Please try again later.";
    } else if (
      errMsg.toLowerCase().includes("not_found") ||
      errMsg.toLowerCase().includes("requested entity was not found")
    ) {
      userMessage =
        "Marlow AI's model configuration could not be found. Please try again shortly.";
    }

    return { response: userMessage };
  }
}
