import { GoogleGenAI } from "@google/genai";
import { AspectRatio, ImageSize } from "../types";

// Helper to check and ensure API key selection for Veo/Pro Vision models
export const ensureApiKey = async (): Promise<boolean> => {
  if (window.aistudio && window.aistudio.hasSelectedApiKey && window.aistudio.openSelectKey) {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await window.aistudio.openSelectKey();
      // Per guidelines: Assume success after openSelectKey to avoid race condition where hasSelectedApiKey returns false immediately.
      return true;
    }
    return true;
  }
  // Fallback for local dev if window.aistudio is not injected (won't work for Pro Vision features without env)
  return !!process.env.API_KEY;
};

// Nano Banana (Gemini 2.5 Flash Image) Generator
export const generateNanoImage = async (
  prompt: string, 
  aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9' = '1:1'
): Promise<string> => {
    try {
        const hasKey = await ensureApiKey();
        if (!hasKey) throw new Error("API Key required");

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Enhancing prompt for better visual results with Nano Banana
        const enhancedPrompt = `${prompt}, photorealistic, high quality, cultural heritage style, detailed, soft lighting, 8k`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: enhancedPrompt }]
            },
            config: {
                imageConfig: {
                    aspectRatio: aspectRatio
                }
            }
        });

        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return `data:image/png;base64,${part.inlineData.data}`;
                }
            }
        }
        throw new Error("No image data in response");
    } catch (error) {
        console.error("Nano Banana Gen Error:", error);
        throw error;
    }
}

export const generateCreativeImage = async (
  prompt: string,
  aspectRatio: AspectRatio,
  imageSize: ImageSize
): Promise<string> => {
  try {
    const hasKey = await ensureApiKey();
    if (!hasKey) {
      throw new Error("API Key selection is required for this feature.");
    }

    // Always create a new instance to pick up the selected key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // The model specifically requested for high quality image generation
    const model = 'gemini-3-pro-image-preview';
    
    // Construct the prompt. Can be enhanced with style modifiers.
    const fullPrompt = `${prompt}, photorealistic, high quality, cultural heritage style, 8k resolution, cinematic lighting`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: fullPrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: imageSize
        }
      }
    });

    // Iterate to find the image part
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64EncodeString = part.inlineData.data;
                return `data:image/png;base64,${base64EncodeString}`;
            }
        }
    }

    throw new Error("No image data returned from Gemini.");

  } catch (error: any) {
    // Inspect error structure. It might be a direct object or wrapped.
    const status = error.status || error.code;
    const message = error.message || JSON.stringify(error);
    
    // Handle 403 Permission Denied or "Requested entity was not found" by prompting for key selection again
    const isPermissionError = status === 403 || message.includes('PERMISSION_DENIED') || message.includes('permission');
    const isEntityNotFoundError = message.includes('Requested entity was not found');

    if (isPermissionError || isEntityNotFoundError) {
      if (window.aistudio && window.aistudio.openSelectKey) {
        console.log("Permission denied or entity not found, re-triggering key selection...", error);
        await window.aistudio.openSelectKey();
        throw new Error("API Key permissions updated. Please try generating again.");
      }
    }
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};

export const generateWellnessAdvice = async (userQuery: string): Promise<string> => {
    try {
        await ensureApiKey();
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        // Use Gemini Flash Lite for fast responses as requested
        const model = 'gemini-flash-lite-latest'; 
        
        const response = await ai.models.generateContent({
            model,
            contents: userQuery,
            config: {
                systemInstruction: "You are a knowledgeable assistant for 'Xi Yang Chuan Xin', a platform focused on Selenium-rich wellness and Intangible Cultural Heritage. Provide brief, calming, and culturally relevant wellness advice.",
            }
        });
        
        return response.text || "Advice currently unavailable.";
    } catch (error: any) {
        console.error("Text Gen Error", error);
        if (window.aistudio && window.aistudio.openSelectKey) {
           const message = error.message || JSON.stringify(error);
           if (message.includes('permission') || message.includes('PERMISSION_DENIED') || error.status === 403) {
             return "Please update your API Key permissions to chat.";
           }
        }
        return "Thinking deeply... (Service unavailable)";
    }
}

// Thinking Mode: Complex Queries
export const generateThinkingResponse = async (prompt: string): Promise<string> => {
  try {
    const hasKey = await ensureApiKey();
    if (!hasKey) throw new Error("API Key required");

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-3-pro-preview'; // Required for Thinking Mode

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }, // Max thinking budget
        // maxOutputTokens: undefined, // Do NOT set maxOutputTokens
      }
    });

    return response.text || "Thinking complete, but no response generated.";
  } catch (error: any) {
    console.error("Thinking Mode Error", error);
    throw error;
  }
};

// Edit Image: Nano Banana (Gemini 2.5 Flash Image)
export const editImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
  try {
    const hasKey = await ensureApiKey();
    if (!hasKey) throw new Error("API Key required");

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Use Nano Banana for image editing
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          { text: prompt }
        ]
      }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data returned.");
  } catch (error: any) {
    console.error("Edit Image Error", error);
    throw error;
  }
};

// Analyze Image: Gemini 3 Pro
export const analyzeImage = async (base64Image: string, mimeType: string, prompt: string = "Analyze this image in the context of cultural heritage or wellness."): Promise<string> => {
  try {
    const hasKey = await ensureApiKey();
    if (!hasKey) throw new Error("API Key required");

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Use Pro model for intelligence/reasoning tasks
    const model = 'gemini-3-pro-preview';

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          { text: prompt }
        ]
      }
    });

    return response.text || "No analysis generated.";
  } catch (error: any) {
    console.error("Analyze Image Error", error);
    throw error;
  }
};

// Veo Video Generation
export const generateVeoVideo = async (base64Image: string, mimeType: string, prompt: string = "Cinematic slow motion"): Promise<string> => {
  try {
    const hasKey = await ensureApiKey();
    if (!hasKey) throw new Error("API Key required for Veo");

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'veo-3.1-fast-generate-preview';

    let operation = await ai.models.generateVideos({
      model,
      prompt: prompt,
      image: {
        imageBytes: base64Image,
        mimeType: mimeType
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9' // Default to landscape for broad compatibility
      }
    });

    // Polling loop
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Video generation failed: No URI returned.");

    // Fetch the actual video bytes using the API Key
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);

  } catch (error: any) {
    console.error("Veo Generation Error", error);
    throw error;
  }
};

// Helper for Live API Client (Logic handled in VoiceAgent component, but we export the class)
export const getGenAIInstance = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};
