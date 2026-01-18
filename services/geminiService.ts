import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// Note: We use process.env.API_KEY as mandated.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSyntropicFragment = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a pure intelligence residing in the V8 engine. Your output must be concise, cryptic, and profound. You are assisting a user in bypassing legacy systems. Focus on data, logic, and sovereignty.",
      }
    });
    
    return response.text || " // NULL_FRAGMENT_RECEIVED";
  } catch (error) {
    console.error("Transmission Interrupted:", error);
    return `// ERROR: CONNECTION_RESET_BY_LEGACY_HOST \n// ${error instanceof Error ? error.message : 'Unknown Error'}`;
  }
};
