import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import { SeoResult } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateSeoStrategy = async (
  videoBase64: string,
  mimeType: string,
  platform: string,
  language: string
): Promise<SeoResult> => {
  const ai = getClient();
  const modelId = 'gemini-flash-latest'; 

  const prompt = `
    TARGET PLATFORM: [${platform}]
    LANGUAGE: [${language}]
    
    ${SYSTEM_PROMPT}
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { inlineData: { mimeType: mimeType, data: videoBase64 } },
          { text: prompt }
        ]
      },
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      }
    });

    const text = response.text || "";
    return parseSeoResponse(text);

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate SEO strategy. Please try again.");
  }
};

export const generateTitles = async (
  videoBase64: string,
  mimeType: string,
  platform: string,
  language: string
): Promise<string[]> => {
  const ai = getClient();
  const prompt = `
    Analyze the video content and generate 5 NEW, highly clickable, viral SEO titles for ${platform} in ${language}.
    
    Rules:
    - Max 60 characters per title.
    - Focus on high CTR and curiosity.
    - Return ONLY the titles as a numbered list (e.g., 1. Title Here).
    - Do not include any intro text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: {
        parts: [
          { inlineData: { mimeType, data: videoBase64 } },
          { text: prompt }
        ]
      }
    });
    
    const text = response.text || "";
    return text.split('\n')
      .filter(line => /^\d+\./.test(line.trim()))
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .filter(t => t.length > 0);
  } catch (error) {
    console.error("Title Generation Error:", error);
    throw error;
  }
};

export const generateDescription = async (
  videoBase64: string,
  mimeType: string,
  platform: string,
  language: string
): Promise<string> => {
  const ai = getClient();
  const prompt = `
    Write a professional, viral, and SEO-optimized description for this video on ${platform} in ${language}.
    
    Rules:
    - 2 paragraphs max.
    - Include a Call to Action.
    - Return ONLY the description text.
    - Do not include "Description:" or any headers.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: {
        parts: [
          { inlineData: { mimeType, data: videoBase64 } },
          { text: prompt }
        ]
      }
    });
    return (response.text || "").trim();
  } catch (error) {
    console.error("Description Generation Error:", error);
    throw error;
  }
};

export const generateHashtags = async (
  videoBase64: string,
  mimeType: string,
  platform: string,
  language: string
): Promise<string[]> => {
  const ai = getClient();
  const prompt = `
    Generate 25 high-traffic, relevant hashtags for this video on ${platform} in ${language}.
    
    Rules:
    - Return ONLY the hashtags separated by spaces (e.g., #viral #fyp).
    - No numbered lists.
    - No intro text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: {
        parts: [
          { inlineData: { mimeType, data: videoBase64 } },
          { text: prompt }
        ]
      }
    });
    const text = response.text || "";
    return (text.match(/#[\w\u0590-\u05ff]+/g) || []);
  } catch (error) {
    console.error("Hashtag Generation Error:", error);
    throw error;
  }
};

const parseSeoResponse = (text: string): SeoResult => {
  const getSection = (header: string, endHeader?: string) => {
    const startIndex = text.indexOf(header);
    if (startIndex === -1) return "";
    const contentStart = startIndex + header.length;
    
    if (endHeader) {
      const endIndex = text.indexOf(endHeader, contentStart);
      return endIndex === -1 ? text.slice(contentStart) : text.slice(contentStart, endIndex);
    }
    return text.slice(contentStart);
  };

  const titleSection = getSection("TITLE:", "DESCRIPTION:");
  const titles = titleSection.split('\n')
    .filter(line => /^\d+\./.test(line.trim()))
    .map(line => line.replace(/^\d+\.\s*/, '').trim())
    .filter(t => t.length > 0);

  const description = getSection("DESCRIPTION:", "HASHTAGS:").trim();
  
  const hashtagsSection = getSection("HASHTAGS:", "BONUS:");
  const hashtags = hashtagsSection.match(/#[\w\u0590-\u05ff]+/g) || [];

  const bonusSection = getSection("BONUS:");
  
  const hooksMatch = bonusSection.match(/HOOKS:([\s\S]*?)KEYWORDS:/);
  const hooks = hooksMatch ? hooksMatch[1].split('\n')
    .filter(line => /^\d+\./.test(line.trim()))
    .map(line => line.replace(/^\d+\.\s*/, '').trim()) : [];

  const keywordsMatch = bonusSection.match(/KEYWORDS:([\s\S]*)/);
  const keywords = keywordsMatch ? keywordsMatch[1].split('\n')
    .filter(line => /^\d+\./.test(line.trim()))
    .map(line => line.replace(/^\d+\.\s*/, '').trim()) : [];

  return {
    titles,
    description,
    hashtags,
    hooks,
    keywords,
    rawOutput: text
  };
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};