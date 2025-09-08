import { GoogleGenAI, Modality, Part } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash-image-preview';

interface EditImageResult {
  newImageBase64: string | null;
  text: string | null;
}

interface ImagePayload {
    base64Data: string;
    mimeType: string;
}

export const editImageWithPrompt = async (
  images: ImagePayload[],
  prompt: string
): Promise<EditImageResult> => {
  try {
    const imageParts: Part[] = images.map(image => ({
        inlineData: {
            data: image.base64Data,
            mimeType: image.mimeType,
        }
    }));

    const textPart: Part = { text: prompt };

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [...imageParts, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let newImageBase64: string | null = null;
    let text: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData) {
          newImageBase64 = part.inlineData.data;
        } else if (part.text) {
          text = part.text;
        }
      }
    }
    
    if (!newImageBase64 && !text) {
        throw new Error("API returned an empty response. The request may have been blocked due to safety settings or other reasons.");
    }

    return { newImageBase64, text };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to process the request with the Gemini API. Details: ${errorMessage}`);
  }
};