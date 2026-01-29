
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getSpiritualInsight = async (prompt: string): Promise<string> => {
  if (!API_KEY) return "Peace be with you. Please connect to the internet to receive AI-powered spiritual insights.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a spiritual guide for the Ganga Aarti Heritage website. Provide a concise, peaceful, and informative answer to the following question or prompt about Ganga Aarti, Hindu traditions, or travel to Haridwar, Varanasi, and Rishikesh: ${prompt}`,
      config: {
        temperature: 0.7,
        topP: 0.8,
        maxOutputTokens: 250,
      }
    });

    return response.text || "May your journey be filled with divine light.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The divine essence is within you. (Error connecting to spiritual insights).";
  }
};
