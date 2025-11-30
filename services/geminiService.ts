import { GoogleGenAI, Modality } from '@google/genai';
import { ImageFile, GenerationResult } from '../types';
import { ARTISTIC_STYLES, BACKGROUND_PROMPTS } from '../constants';

const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({
  apiKey: API_KEY
});

export const editImage = async (
  image: ImageFile,
  pose: string,
  backgroundColorName: string,
  styleKey: string
): Promise<GenerationResult> => {
  if (!API_KEY) {
    throw new Error("API Key is missing.");
  }

  // Construct the prompt
  const backgroundDesc = BACKGROUND_PROMPTS[backgroundColorName] || BACKGROUND_PROMPTS['Cool Grey'];
  const styleOption = ARTISTIC_STYLES.find(s => s.key === styleKey);
  
  let promptText = "";

  if (styleKey === 'default') {
    promptText = `
      Perform a professional fashion product photo transformation.
      1. **Isolate the Outfit:** From the provided image, meticulously isolate the clothing.
      2. **Remove the Model:** Completely remove the human model. The final image must contain ONLY the clothing on a perfectly invisible mannequin.
      3. **Re-render:** Render the isolated outfit as a hyperrealistic 3D object on an invisible mannequin in this pose: "${pose}".
      4. **Headwear:** If the garment is a hijab or hat, reconstruct the inner structure naturally.
      5. **Scene:** Place the outfit in a clean, minimalist scene with this background: ${backgroundDesc}. Use soft, diffused studio lighting.
      6. **Output:** The final image must have a high-fashion, sophisticated editorial aesthetic.
    `;
  } else if (styleOption?.template) {
    promptText = styleOption.template.replace('{{BACKGROUND_PLACEHOLDER}}', backgroundDesc);
    promptText += `\n\nApply this style to the provided clothing item. Display it on an invisible mannequin in the pose: "${pose}".`;
  } else {
    // Fallback
    promptText = `Display this clothing item on an invisible mannequin in the pose: "${pose}". Background: ${backgroundDesc}. High quality fashion photography.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              data: image.data,
              mimeType: image.mimeType,
            },
          },
          {
            text: promptText
          }
        ]
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts || parts.length === 0) {
      throw new Error("No response generated.");
    }

    let generatedImage: ImageFile | null = null;
    let notes = "";

    for (const part of parts) {
      if (part.inlineData) {
        generatedImage = {
          data: part.inlineData.data,
          mimeType: part.inlineData.mimeType,
        };
      } else if (part.text) {
        notes += part.text;
      }
    }

    if (!generatedImage) {
      throw new Error("No image was generated. Please try again with a different photo.");
    }

    return {
      imageData: generatedImage.data,
      mimeType: generatedImage.mimeType,
      notes: notes.trim()
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};