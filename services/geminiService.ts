
import { GoogleGenAI } from "@google/genai";
import { Gesture } from "../types";
import { GEMINI_PROMPT, SUPPORTED_GESTURES } from "../constants";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const textPart = {
  text: GEMINI_PROMPT,
};

export const recognizeGesture = async (base64ImageData: string): Promise<Gesture> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64ImageData,
    },
  };
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
    });

    const jsonString = response.text.trim();
    
    // Clean the response to ensure it's valid JSON
    const cleanedJsonString = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();

    const result = JSON.parse(cleanedJsonString);

    if (result && result.gesture) {
      const gestureValue = result.gesture.toUpperCase();
      if (SUPPORTED_GESTURES.includes(gestureValue) || gestureValue === Gesture.NONE) {
        return gestureValue as Gesture;
      }
    }
    return Gesture.UNKNOWN;
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    return Gesture.UNKNOWN;
  }
};
