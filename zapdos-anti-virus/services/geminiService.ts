import { GoogleGenAI, Type } from "@google/genai";
import type { GeminiThreatAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const threatAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    isThreat: { type: Type.BOOLEAN, description: 'Is the file a potential security threat?' },
    threatName: { type: Type.STRING, description: 'A plausible name for the threat, e.g., "JS.Downloader.Adware". Null if not a threat.' },
    threatType: { type: Type.STRING, enum: ['Malware', 'Adware', 'Trojan', 'PUP', 'Spyware', 'Ransomware', 'Script'], description: 'The category of the threat. Null if not a threat.' },
    explanation: { type: Type.STRING, description: 'A brief, 1-2 sentence explanation for a non-technical user. Null if not a threat.' },
  },
  required: ['isThreat', 'threatName', 'threatType', 'explanation'],
};


export const scanFileContent = async (fileName: string, fileContent: string): Promise<GeminiThreatAnalysis> => {
  try {
    const prompt = `You are a virtual cybersecurity analysis engine. Analyze the content of the file named "${fileName}". Based on its content, determine if it poses a security threat (e.g., malware, spyware, trojan, malicious script).

File Content:
---
${fileContent}
---

Respond ONLY with a JSON object that adheres to the provided schema. If the file is not a threat, 'isThreat' should be false, and other properties should be null or empty strings.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: threatAnalysisSchema,
      }
    });
    
    const jsonString = response.text.trim();
    // Gemini can sometimes return the JSON wrapped in markdown, so we strip it.
    const cleanedJson = jsonString.replace(/^```json\n?/, '').replace(/```$/, '');
    const parsed = JSON.parse(cleanedJson);
    return parsed as GeminiThreatAnalysis;
  } catch (error) {
    console.error("Error analyzing threat with Gemini:", error);
    throw new Error("Could not analyze the file at this time. The AI model may be unavailable or there might be a connection issue.");
  }
};