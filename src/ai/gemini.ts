import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = "gemini-4-hydrogen";

export function getGeminiClient(): GoogleGenAI {
  const apiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GENAI_API_KEY ||
    process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please check Settings > Secrets."
    );
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

export function parseDataUri(dataUri: string): { mimeType: string; data: string } {
  const commaIndex = dataUri.indexOf(",");
  if (!dataUri.startsWith("data:") || commaIndex === -1) {
    throw new Error("Invalid image data URI format.");
  }
  const header = dataUri.slice(5, commaIndex);
  const semicolonIndex = header.indexOf(";");
  const mimeType =
    semicolonIndex === -1 ? header : header.slice(0, semicolonIndex);
  const data = dataUri.slice(commaIndex + 1);
  if (!mimeType || !data) {
    throw new Error("Invalid image data URI format.");
  }
  return { mimeType, data };
}
