
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiHeadlineResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateHeadlines = async (topic: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Tạo 5 tiêu đề báo chí bất động sản cực kỳ hấp dẫn, chuyên nghiệp, gây sốc (nhưng đúng sự thật) dựa trên chủ đề: "${topic}". Các tiêu đề nên ngắn gọn, súc tích, phù hợp để đặt vào banner tin tức. Trả về định dạng JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlines: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["headlines"]
        }
      }
    });

    const data: GeminiHeadlineResponse = JSON.parse(response.text || '{"headlines": []}');
    return data.headlines;
  } catch (error) {
    console.error("Error generating headlines:", error);
    return [];
  }
};
