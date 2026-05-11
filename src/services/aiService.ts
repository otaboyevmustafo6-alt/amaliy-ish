import { GoogleGenAI, Type } from "@google/genai";
import { Attraction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const aiService = {
  getRecommendations: async (city: string): Promise<Attraction[]> => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `${city} shahri uchun eng yaxshi 5 ta diqqatga sazovor joylar ro'yxatini qaytaring. 
        Har bir joy uchun: nomi, qisqacha tavsifi (uzbek tilida) va toifasi (Masalan: Tarixiy, Tabiat, O'yin-kulgi).
        Ro'yxatni faqat JSON formatida qaytaring.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                category: { type: Type.STRING },
              },
              required: ["id", "name", "description", "category"],
            },
          },
        },
      });

      const text = response.text;
      if (!text) return [];
      return JSON.parse(text);
    } catch (error) {
      console.error('AI Recommendations error:', error);
      return [];
    }
  },

  getTravelTips: async (city: string): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `${city} shahriga sayohat qilayotgan sayyoh uchun 3 ta muhim maslahat bering (uzbek tilida). Qisqa va foydali bo'lsin.`,
      });
      return response.text || "";
    } catch (error) {
      console.error('AI Tips error:', error);
      return "Maslahatlar yuklanmadi.";
    }
  }
};
