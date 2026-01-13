
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { UserData, PurposeAnalysis } from "./types";
import { SYSTEM_INSTRUCTION, RESPONSE_SCHEMA } from "./constants";

export const generatePurposeAnalysis = async (userData: UserData): Promise<PurposeAnalysis> => {
  // Fix: Initializing Gemini client using direct process.env.API_KEY as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the following user profile and architect their life purpose. 
    Use your full reasoning capabilities to find deep connections between their background, frustrations, and potential.
    
    User Inputs:
    - Background: ${userData.background || 'Not specified'}
    - Age: ${userData.age || 'Not specified'}
    - Experience: ${userData.experience || 'Not specified'}
    - Skills: ${userData.skills || 'Not specified'}
    - Interests/Curiosities: ${userData.interests || 'Not specified'}
    - Frustrations/Fears/Regrets: ${userData.frustrations || 'Not specified'}
    - Energy Patterns (Drains vs Excites): ${userData.energyPatterns || 'Not specified'}
    - Lifestyle Desires: ${userData.lifestyleDesires || 'Not specified'}
    - Constraints: ${userData.constraints || 'Not specified'}
    - Free Flow Thoughts: ${userData.freeFlowText || 'None'}
  `;

  // Fix: Using gemini-3-pro-preview for complex reasoning task with thinkingBudget
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA as any,
      thinkingConfig: { thinkingBudget: 32768 }
    },
  });

  // Fix: Accessing .text as a property, not a method
  if (!response.text) {
    throw new Error("No response generated from Purpose Finder AI.");
  }

  try {
    return JSON.parse(response.text) as PurposeAnalysis;
  } catch (err) {
    console.error("Failed to parse AI response", err);
    throw new Error("The Intelligence System returned a malformed diagnosis. Please try again.");
  }
};

export const generateSpeech = async (text: string): Promise<string> => {
  // Fix: Initializing Gemini client using direct process.env.API_KEY as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Read this life purpose statement with deep gravity and conviction: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Zephyr' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error("Failed to generate audio response.");
  }
  return base64Audio;
};

// Audio Utilities
export function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
