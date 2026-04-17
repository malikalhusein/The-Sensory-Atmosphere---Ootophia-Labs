import { GoogleGenAI } from "@google/genai";
import { CoffeeEntry, GeneratedVisual } from "../types";

// Note: Using process.env.GEMINI_API_KEY as per instructions
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Step 1: Brainstorm a vivid artistic prompt based on coffee details.
 */
export async function brainstormPrompt(entry: CoffeeEntry): Promise<{ prompt: string; explanation: string }> {
  const result = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: `Translate this coffee lineup into a detailed artistic prompt for an image generator (Imagen).
    
**Codename Knowledge**:
- "Bloementuin" (flower garden) -> Floral characteristics.
- "Fruittuin" (fruit garden) -> Fruity, sweet-sour characteristics.
- "Bombarderen" (explosive) -> Unique characteristics.

Coffee Name: ${entry.name}
Origin: ${entry.origin}
Tasting Notes: ${entry.tastingNotes}

The goal is to create a unified, immersive visual "world" for this coffee where foreground and background are seamlessly integrated.

**Compositional Strategy**:
- Create a surreal still-life scene set in an open-air window or a rustic ledge.
- The landscape of ${entry.origin} should be visible through this opening, but the atmosphere (mist, golden light, clouds) should flow from the background into the foreground.
- The flavor elements (${entry.tastingNotes}) should be artfully arranged on the ledge, appearing as if they naturally belong to that environment.
- Use "transitional elements" like vines, leaves, or rising steam that physically connect the foreground objects to the distant background mountains or forests.
- Lighting must be consistent: the sun or moon from the ${entry.origin} sky should cast realistic shadows and highlights on the flavor elements in the foreground.

**Mandatory Requirements**:
- Style: Editorial surrealist illustration.
- Rich, cinematic textures.
- NO TEXT in the image.
- High quality, professional photography combined with fine art painting.
- The whole image should look like one coherent world, not a flat background with items placed on top.

Return your response in JSON format with two keys:
1. "prompt": The final detailed prompt for the image generator.
2. "explanation": A brief description in Indonesian explaining how this "unified world" represents the coffee's character.`,
    config: {
      responseMimeType: "application/json",
    },
  });

  try {
    const data = JSON.parse(result.text);
    return data;
  } catch (e) {
    return {
      prompt: `High-quality editorial illustration for specialty coffee from ${entry.origin}. Background: majestic mountains of ${entry.origin}. Foreground: vibrant ${entry.tastingNotes} artfully arranged. Cinematic lighting, rich colors, botanical style. No text.`,
      explanation: `Citra visual ini menggambarkan keindahan alam ${entry.origin} dipadukan dengan kesegaran rasa ${entry.tastingNotes}.`,
    };
  }
}

/**
 * Step 2: Generate the image.
 */
export async function generateCoffeeImage(prompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4",
      },
    },
  });

  const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
  if (part?.inlineData) {
    return `data:image/png;base64,${part.inlineData.data}`;
  }
  
  throw new Error("Failed to generate image");
}
