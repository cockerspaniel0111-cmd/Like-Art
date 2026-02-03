
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const transformToLineArt = async (base64Image: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const imageData = base64Image.split(',')[1];
  const mimeType = base64Image.split(';')[0].split(':')[1];

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: imageData,
            mimeType: mimeType,
          },
        },
        {
          text: `Transform this image into a professional, clean coloring-book style line art with BOLD lines.
          
          STYLE REQUIREMENTS:
          1. Use thick, bold, and solid black outlines. The lines should be prominent and very clear.
          2. The background must be pure, solid white (#FFFFFF).
          3. There should be absolutely NO shading, NO gray tones, and NO gradients.
          4. Every part of the subject must be pure white inside, defined only by the bold black boundary lines.
          5. Ensure the strokes are smooth and consistent in thickness, resembling a high-quality marker or felt-tip pen drawing.
          6. The final result must look like a clean, professional vector-style illustration with strong, thick black lines.`,
        },
      ],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to receive image output from Gemini.");
};
