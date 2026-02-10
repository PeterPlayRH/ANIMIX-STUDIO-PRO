
import { GoogleGenAI, Type } from "@google/genai";
import { Scene, Attachment } from "../types";

// Removed global 'ai' instance to ensure we create it right before use with the most up-to-date API key

export const generateStoryScriptMultimodal = async (
  idea: string, 
  style: string, 
  attachments: Attachment[]
): Promise<{ title: string; scenes: Partial<Scene>[] }> => {
  // Create a new GoogleGenAI instance right before making an API call to ensure current API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const parts: any[] = [
    { text: `Você é o Core Neural do Animix Studio.
      ESTILO: ${style}
      IDEIA: ${idea}
      Crie um roteiro técnico em JSON com 'title' e 'scenes' (prompt em PT, visualPrompt em EN).` }
  ];

  attachments.forEach(att => {
    parts.push({
      inlineData: {
        data: att.data.split(',')[1],
        mimeType: att.mimeType
      }
    });
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    // Using object with parts for multimodal content as per guidelines
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          scenes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                prompt: { type: Type.STRING },
                visualPrompt: { type: Type.STRING }
              },
              required: ["prompt", "visualPrompt"]
            }
          }
        },
        required: ["title", "scenes"]
      }
    }
  });

  // Use response.text directly (it's a property, not a method) and trim
  return JSON.parse(response.text?.trim() || "{}");
};

export const generateVideoForScene = async (
  visualPrompt: string, 
  referenceImage?: string 
): Promise<string> => {
  // Create a new GoogleGenAI instance right before making an API call
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const videoConfig: any = {
    model: 'veo-3.1-fast-generate-preview',
    prompt: visualPrompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  };

  if (referenceImage) {
    videoConfig.image = {
      imageBytes: referenceImage.split(',')[1],
      mimeType: 'image/png'
    };
  }

  let operation = await ai.models.generateVideos(videoConfig);

  while (!operation.done) {
    // Polling interval updated to 10 seconds as recommended
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  // Append API key when fetching from the download link as required by the SDK
  const fetchResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await fetchResponse.blob();
  return URL.createObjectURL(blob);
};
